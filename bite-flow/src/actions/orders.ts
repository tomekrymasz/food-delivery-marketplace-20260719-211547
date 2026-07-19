"use server";

import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";
import { OrderStatus } from "@prisma/client";

const createOrderSchema = z.object({
  restaurantId: z.string().uuid(),
  address: z.string().min(5, "Delivery address is too short"),
  notes: z.string().optional(),
  totalAmount: z.number().positive(),
  items: z.array(
    z.object({
      menuItemId: z.string().uuid(),
      quantity: z.number().int().positive(),
      price: z.number().positive(),
    })
  ).min(1, "Order must contain at least one item"),
});

export async function createOrderAction(data: z.infer<typeof createOrderSchema>) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    throw new Error("Unauthorized user request rejected");
  }

  const result = createOrderSchema.safeParse(data);
  if (!result.success) {
    throw new Error(result.error.errors[0].message);
  }

  const { restaurantId, address, notes, totalAmount, items } = result.data;
  const customerId = (session.user as any).id;

  // Insert transaction
  const order = await db.order.create({
    data: {
      customerId,
      restaurantId,
      address,
      notes,
      totalAmount,
      status: OrderStatus.PENDING,
      items: {
        create: items.map((i) => ({
          menuItemId: i.menuItemId,
          quantity: i.quantity,
          price: i.price,
        })),
      },
    },
  });

  return order;
}
