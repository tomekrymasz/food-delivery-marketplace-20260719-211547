import { db } from "@/lib/db";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Calendar, MapPin, BadgeDollarSign, Compass } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function CustomerOrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;
  const orders = await db.order.findMany({
    where: { customerId: userId },
    include: {
      restaurant: true,
      items: {
        include: { menuItem: true }
      }
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="container py-8 max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Your Orders History</h1>
        <p className="text-muted-foreground">Keep track of active deliveries and check historical invoices</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white border rounded-xl shadow-sm space-y-4">
          <Compass className="h-12 w-12 text-slate-300 mx-auto" />
          <h2 className="text-xl font-bold">No food orders recorded yet</h2>
          <Link href="/restaurants">
            <Button size="sm">Explore Culinary Spots</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white border rounded-xl overflow-hidden p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition-shadow">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="font-black text-lg text-slate-800">{order.restaurant.name}</span>
                  <Badge variant={order.status === "DELIVERED" ? "secondary" : "default"}>
                    {order.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="line-clamp-1">{order.address}</span>
                  </div>
                  <div className="flex items-center space-x-1 col-span-2">
                    <BadgeDollarSign className="h-3.5 w-3.5" />
                    <span className="font-bold text-slate-800">${order.totalAmount.toFixed(2)} total</span>
                  </div>
                </div>

                <div className="text-xs text-slate-400">
                  {order.items.map((i) => `${i.quantity}x ${i.menuItem.name}`).join(", ")}
                </div>
              </div>

              <div className="flex space-x-2 w-full md:w-auto">
                <Link href={`/orders/${order.id}`} className="flex-1 md:flex-initial">
                  <Button variant="outline" size="sm" className="w-full font-bold">Track Order</Button>
                </Link>
                <Link href={`/restaurants/${order.restaurantId}`} className="flex-1 md:flex-initial">
                  <Button size="sm" className="w-full font-bold">Order Again</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
