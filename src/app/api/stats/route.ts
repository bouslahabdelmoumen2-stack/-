import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { menuItems, reservations, reviews, contactMessages } from "@/db/schema";
import { count, eq } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const session = req.cookies.get("admin_session");
  if (!session?.value?.startsWith("authenticated_")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [menuCount] = await db.select({ count: count() }).from(menuItems);
    const [reservationCount] = await db.select({ count: count() }).from(reservations);
    const [pendingReservations] = await db
      .select({ count: count() })
      .from(reservations)
      .where(eq(reservations.status, "pending"));
    const [reviewCount] = await db.select({ count: count() }).from(reviews);
    const [pendingReviews] = await db
      .select({ count: count() })
      .from(reviews)
      .where(eq(reviews.isApproved, false));
    const [messageCount] = await db.select({ count: count() }).from(contactMessages);
    const [unreadMessages] = await db
      .select({ count: count() })
      .from(contactMessages)
      .where(eq(contactMessages.isRead, false));

    return NextResponse.json({
      success: true,
      data: {
        menuItems: menuCount.count,
        reservations: reservationCount.count,
        pendingReservations: pendingReservations.count,
        reviews: reviewCount.count,
        pendingReviews: pendingReviews.count,
        messages: messageCount.count,
        unreadMessages: unreadMessages.count,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Failed to fetch stats" }, { status: 500 });
  }
}
