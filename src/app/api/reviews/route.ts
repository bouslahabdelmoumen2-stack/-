import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { reviews } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const all = searchParams.get("all");
    const session = req.cookies.get("admin_session");
    const isAdmin = session?.value?.startsWith("authenticated_");

    let items;
    if (all === "true" && isAdmin) {
      items = await db.select().from(reviews).orderBy(desc(reviews.createdAt));
    } else {
      items = await db
        .select()
        .from(reviews)
        .where(eq(reviews.isApproved, true))
        .orderBy(desc(reviews.createdAt));
    }

    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, rating, comment } = body;

    if (!name || !rating || !comment) {
      return NextResponse.json(
        { success: false, error: "All fields required" },
        { status: 400 }
      );
    }

    const [review] = await db
      .insert(reviews)
      .values({ name, rating: parseInt(rating), comment, isApproved: false })
      .returning();

    return NextResponse.json({ success: true, data: review }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Failed to create review" }, { status: 500 });
  }
}
