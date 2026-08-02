import { NextRequest, NextResponse } from "next/server";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "AfriQ@2024#Admin";

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();

    if (password === ADMIN_PASSWORD) {
      const response = NextResponse.json({ success: true, message: "Login successful" });
      response.cookies.set("admin_session", "authenticated_" + Date.now(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 8, // 8 hours
        path: "/",
        sameSite: "lax",
      });
      return response;
    }

    return NextResponse.json(
      { success: false, message: "كلمة المرور غير صحيحة" },
      { status: 401 }
    );
  } catch {
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
