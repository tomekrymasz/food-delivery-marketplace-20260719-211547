import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function DriverAssignmentsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;
  const driver = await db.driver.findUnique({
    where: { userId },
    include: {
      deliveries: {
        include: {
          order: { include: { restaurant: true } }
        }
      }
    }
  });

  if (!driver) redirect("/");

  return (
    <div className="container py-8 max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Active Assignments</h1>
        <p className="text-muted-foreground">Review route maps, collect client orders, and dispatch packages</p>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Delivery Ref</TableHead>
              <TableHead>Pickup from</TableHead>
              <TableHead>Client destination</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Navigation / Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {driver.deliveries.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No active assignments allocated to this driver vehicle.
                </TableCell>
              </TableRow>
            ) : (
              driver.deliveries.map((del) => (
                <TableRow key={del.id}>
                  <TableCell className="font-mono text-xs">{del.id.slice(0, 8)}...</TableCell>
                  <TableCell className="font-bold">{del.order.restaurant.name}</TableCell>
                  <TableCell>{del.order.address}</TableCell>
                  <TableCell>
                    <span className="bg-blue-100 text-blue-800 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                      {del.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" className="font-bold">Mark Picked-Up</Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
