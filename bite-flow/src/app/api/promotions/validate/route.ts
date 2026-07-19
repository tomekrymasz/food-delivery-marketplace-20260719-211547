import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { code, restaurantId } = await req.json();

    if (!code || !restaurantId) {
      return NextResponse.json({ message: "Missing code or restaurant key" }, { status: 400 });
    }

    const promotion = await db.promotion.findFirst({
      where: {
        code,
        restaurantId,
        validFrom: { lte: new Date() },
        validTo: { gte: new Date() },
      },
    });

    if (!promotion) {
      return NextResponse.json({ message: "Coupon code is invalid or expired." }, { status: 404 });
    }

    return NextResponse.json({ discountPct: promotion.discountPct });
  } catch {
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
