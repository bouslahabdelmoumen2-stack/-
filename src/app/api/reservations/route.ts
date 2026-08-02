import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { reservations } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const session = req.cookies.get("admin_session");
  if (!session?.value?.startsWith("authenticated_")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await db
      .select()
      .from(reservations)
      .orderBy(desc(reservations.createdAt));
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Failed to fetch reservations" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, date, time, guests, notes } = body;

    if (!name || !phone || !date || !time || !guests) {
      return NextResponse.json(
        { success: false, error: "Please fill all required fields" },
        { status: 400 }
      );
    }

    const [reservation] = await db
      .insert(reservations)
      .values({ name, phone, email, date, time, guests: parseInt(guests), notes })
      .returning();

    return NextResponse.json({ success: true, data: reservation }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Failed to create reservation" }, { status: 500 });
  }
}
