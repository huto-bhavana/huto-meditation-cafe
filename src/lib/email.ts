import type { ApplicationPayload } from "@/types";

type EmailResult = {
  sent: boolean;
  skippedReason?: string;
};

type EmailAttachment = {
  filename: string;
  content: string;
  contentType?: string;
};

function line(label: string, value: unknown) {
  return `- ${label}: ${value || "-"}`;
}

export function buildAdminEmailBody(payload: ApplicationPayload) {
  return `มีลูกค้าสมัครคอร์สใหม่ผ่านเว็บไซต์ HUTO

ข้อมูลลูกค้า:
${line("ชื่อ", payload.name)}
${line("โทร", payload.phone)}
${line("LINE", payload.lineId)}
${line("Email", payload.email)}

คอร์สที่เลือก:
${line("คอร์ส", payload.selectedCourse)}
${line("แพ็กเกจ", payload.selectedPackage)}
${line("ราคา", payload.coursePrice)}
${line("วันเวลาที่ต้องการ", payload.preferredDatetime)}
${line("จำนวนผู้เรียน", payload.participants)}

ผลการประเมิน:
${line("คอร์สที่ระบบแนะนำ", payload.recommendedCourse)}
${line("คอร์สรอง", payload.secondaryCourse)}
${line("AI recommendation", payload.aiRecommendation.customerFriendlyMessageThai)}
${line("AI admin note", payload.aiRecommendation.adminNoteThai)}
${line("Caution flags", payload.aiRecommendation.cautionFlags.join(", ") || "-")}
${line("คำตอบแบบประเมิน 5 ข้อ", JSON.stringify(payload.answers, null, 2))}
${line("ผล Quiz 1", payload.quizNearSuffering ? JSON.stringify(payload.quizNearSuffering, null, 2) : "-")}
${line("ผล Quiz 2", payload.quizAwakeAware ? JSON.stringify(payload.quizAwakeAware, null, 2) : "-")}

หมายเหตุจากลูกค้า:
${payload.customerNote || "-"}

ข้อมูลการชำระเงิน:
- ธนาคาร: ธนาคารไทยพาณิชย์
- เลขบัญชี: 175-247705-4
- ชื่อบัญชี: ณัฐรัตน์ แซ่ลิ้ม
- สถานะ: รอตรวจสอบสลิป

สลิปการโอน:
${line("Slip URL", payload.paymentSlipUrl)}

เวลาที่ส่งข้อมูล:
${new Date().toISOString()}
`;
}

async function buildPaymentSlipAttachment(paymentSlip?: File): Promise<EmailAttachment[]> {
  if (!paymentSlip) return [];

  return [
    {
      filename: paymentSlip.name || "payment-slip",
      content: Buffer.from(await paymentSlip.arrayBuffer()).toString("base64"),
      contentType: paymentSlip.type || undefined
    }
  ];
}

export async function sendAdminNotification(
  payload: ApplicationPayload,
  paymentSlip?: File
): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_NOTIFICATION_EMAIL || "huto.bhavana@gmail.com";
  const from = process.env.FROM_EMAIL;

  if (!apiKey || !from) {
    console.warn("Email provider is not configured. Application notification skipped.", {
      to,
      selectedCourse: payload.selectedCourse,
      customer: payload.name
    });
    return {
      sent: false,
      skippedReason: "Email provider is not configured"
    };
  }

  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);
  const subject = `New HUTO Course Application - ${payload.name} - ${payload.selectedCourse}`;
  const attachments = await buildPaymentSlipAttachment(paymentSlip);

  await resend.emails.send({
    from,
    to,
    subject,
    text: buildAdminEmailBody(payload),
    attachments
  });

  return { sent: true };
}
