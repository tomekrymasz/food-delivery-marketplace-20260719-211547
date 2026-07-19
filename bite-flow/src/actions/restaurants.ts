"use server";

import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Role } from "@prisma/client";
import { z } from "zod";

const restaurantSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().optional(),
  cuisine: z.string().min(2, "Cuisine format incorrect"),
  address: z.string().min(5, "Store address required"),
  imageUrl: z.string().url("Invalid cover image url").optional(),
});

export async function registerRestaurant(data: z.infer<typeof restaurantSchema>) {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user as any).role !== Role.RESTAURANT_OWNER) {
    throw new Error("Access denied. Owner permissions needed.");
  }

  const validated = restaurantSchema.parse(data);
  const ownerId = (session.user as any).id;

  const restaurant = await db.restaurant.create({
    data: {
      ...validated,
      ownerId,
    },
  });

  return restaurant;
}
