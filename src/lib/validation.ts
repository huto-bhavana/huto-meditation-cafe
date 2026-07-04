import { z } from "zod";

export const MAX_SLIP_SIZE = 5 * 1024 * 1024;
export const ACCEPTED_SLIP_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "application/pdf"
];

export const assessmentSchema = z.object({
  q1: z.array(z.string()).min(1, "กรุณาเลือกอย่างน้อย 1 ข้อ"),
  q2: z.string().min(1, "กรุณาเลือกคำตอบ"),
  q3: z.array(z.string()).min(1, "กรุณาเลือกอย่างน้อย 1 ข้อ"),
  q4: z.string().min(1, "กรุณาเลือกคำตอบ"),
  q5: z.array(z.string()).min(1, "กรุณาเลือกอย่างน้อย 1 ข้อ")
});

export const applicationSchema = z
  .object({
    name: z.string().trim().min(1, "กรุณากรอกชื่อ"),
    phone: z.string().trim().optional(),
    lineId: z.string().trim().optional(),
    email: z.string().trim().email("รูปแบบอีเมลไม่ถูกต้อง").optional().or(z.literal("")),
    selectedCourse: z.string().min(1, "กรุณาเลือกคอร์ส"),
    selectedPackage: z.string().min(1, "กรุณาเลือกแพ็กเกจ"),
    coursePrice: z.string().min(1, "กรุณาตรวจสอบราคา"),
    preferredDatetime: z.string().optional(),
    participants: z.coerce.number().int().positive().optional().or(z.literal("")),
    customerNote: z.string().optional(),
    consent: z.literal(true, {
      errorMap: () => ({ message: "กรุณายินยอมให้ทีมงานติดต่อกลับ" })
    })
  })
  .refine((data) => Boolean(data.phone || data.lineId), {
    message: "กรุณากรอกเบอร์โทรหรือ LINE ID อย่างน้อยหนึ่งอย่าง",
    path: ["phone"]
  });

export function validateSlipFile(file: File | null | undefined): string | null {
  if (!file || file.size === 0) {
    return "กรุณาอัปโหลดสลิปการโอนเงินเพื่อยืนยันการจอง";
  }

  if (file.size > MAX_SLIP_SIZE) {
    return "ไฟล์สลิปต้องมีขนาดไม่เกิน 5MB";
  }

  if (!ACCEPTED_SLIP_TYPES.includes(file.type)) {
    return "รองรับเฉพาะไฟล์ JPG, JPEG, PNG หรือ PDF เท่านั้น";
  }

  return null;
}
