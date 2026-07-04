import { createClient } from "@supabase/supabase-js";
import type { ApplicationPayload } from "@/types";

type StorageResult = {
  slipUrl: string;
  storageMode: "supabase" | "placeholder";
};

function hasSupabaseStorageConfig() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
      process.env.SUPABASE_PAYMENT_SLIP_BUCKET
  );
}

function hasSupabaseDatabaseConfig() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function getSupabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        persistSession: false
      }
    }
  );
}

export async function uploadPaymentSlip(file: File, customerName: string): Promise<StorageResult> {
  if (!hasSupabaseStorageConfig()) {
    // TODO: Enable Supabase protected storage before production. The placeholder keeps the MVP buildable without keys.
    return {
      slipUrl: `pending-storage://${encodeURIComponent(customerName || "customer")}/${encodeURIComponent(file.name)}`,
      storageMode: "placeholder"
    };
  }

  const supabase = getSupabaseAdmin();

  const bucket = process.env.SUPABASE_PAYMENT_SLIP_BUCKET!;
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const objectPath = `${Date.now()}-${crypto.randomUUID()}-${safeName}`;
  const upload = await supabase.storage.from(bucket).upload(objectPath, file, {
    contentType: file.type,
    upsert: false
  });

  if (upload.error) {
    throw upload.error;
  }

  const signed = await supabase.storage.from(bucket).createSignedUrl(objectPath, 60 * 60 * 24 * 7);
  if (signed.error) {
    throw signed.error;
  }

  return {
    slipUrl: signed.data.signedUrl,
    storageMode: "supabase"
  };
}

export async function saveAssessmentSubmission(payload: ApplicationPayload) {
  if (!hasSupabaseDatabaseConfig()) {
    console.warn("Supabase database is not configured. Submission was not persisted.", {
      customer: payload.name,
      selectedCourse: payload.selectedCourse
    });
    return { saved: false, skippedReason: "Supabase database is not configured" };
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("assessment_submissions").insert({
    name: payload.name,
    phone: payload.phone,
    line_id: payload.lineId,
    email: payload.email,
    selected_course: payload.selectedCourse,
    selected_package: payload.selectedPackage,
    course_price: payload.coursePrice,
    preferred_datetime: payload.preferredDatetime,
    participants: payload.participants,
    answers: payload.answers,
    quiz_near_suffering_result: payload.quizNearSuffering,
    quiz_awake_aware_result: payload.quizAwakeAware,
    ai_recommendation: payload.aiRecommendation,
    recommended_course: payload.recommendedCourse,
    secondary_course: payload.secondaryCourse,
    customer_note: payload.customerNote,
    payment_status: payload.paymentStatus,
    payment_slip_url: payload.paymentSlipUrl,
    consent: payload.consent
  });

  if (error) {
    throw error;
  }

  return { saved: true };
}
