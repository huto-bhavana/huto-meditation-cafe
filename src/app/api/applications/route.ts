import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST() {
  return NextResponse.json(
    {
      error: "online_booking_disabled",
      message:
        "เว็บไซต์นี้ยกเลิกการ Booking ออนไลน์แล้ว กรุณาแอด LINE @huto.bhavana เพื่อติดต่อทีมงานโดยตรง"
    },
    { status: 410 }
  );
}
