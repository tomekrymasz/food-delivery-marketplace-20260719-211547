import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function RestaurantOrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;
  const store = await db.restaurant.findFirst({
    where: { ownerId: userId },
    include: {
      orders: {
        include: { items: { include: { menuItem: true } } },
        orderBy: { createdAt: "desc" },
      }
    }
  });

  if (!store) {
    redirect("/");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Orders Management</h1>
        <p className="text-muted-foreground">Moderate active chef orders, delivery status, and package dispatches</p>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer address</TableHead>
              <TableHead>Ordered Dishes</TableHead>
              <TableHead>Total price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {store.orders.map((o) => (
              <TableRow key={o.id}>
                <TableCell className="font-mono text-xs">{o.id.slice(0, 8)}...</TableCell>
                <TableCell className="text-xs">{o.address}</TableCell>
                <TableCell className="text-xs">
                  {o.items.map((i) => `${i.quantity}x ${i.menuItem.name}`).join(", ")}
                </TableCell>
                <TableCell className="font-bold">${o.totalAmount.toFixed(2)}</TableCell>
                <TableCell>
                  <Badge variant={o.status === "DELIVERED" ? "secondary" : "default"}>
                    {o.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="outline" className="font-bold">Update State</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
