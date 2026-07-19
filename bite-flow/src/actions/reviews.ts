"use server";

import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const reviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().min(5, "Commentary must be detailed").max(500),
  restaurantId: z.string().uuid(),
  orderId: z.string().uuid(),
});

export async function postReviewAction(data: z.infer<typeof reviewSchema>) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  const { rating, comment, restaurantId, orderId } = reviewSchema.parse(data);
  const userId = (session.user as any).id;

  const review = await db.review.create({
    data: {
      rating,
      comment,
      userId,
      restaurantId,
      orderId,
    },
  });

  return review;
}
