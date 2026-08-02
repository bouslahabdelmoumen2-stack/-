import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { menuItems } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");

    let query = db.select().from(menuItems).orderBy(asc(menuItems.sortOrder));

    let items;
    if (category && category !== "all") {
      items = await db
        .select()
        .from(menuItems)
        .where(eq(menuItems.category, category as "grills" | "soups" | "rice" | "appetizers" | "beverages" | "desserts" | "specials"))
        .orderBy(asc(menuItems.sortOrder));
    } else if (featured === "true") {
      items = await db
        .select()
        .from(menuItems)
        .where(eq(menuItems.isFeatured, true))
        .orderBy(asc(menuItems.sortOrder));
    } else {
      items = await query;
    }

    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Failed to fetch menu" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = req.cookies.get("admin_session");
  if (!session?.value?.startsWith("authenticated_")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const [item] = await db.insert(menuItems).values(body).returning();
    return NextResponse.json({ success: true, data: item }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Failed to create item" }, { status: 500 });
  }
}
