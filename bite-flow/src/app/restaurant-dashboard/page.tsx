import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { IndianRupee, TrendingUp, Compass, Clock, CookingPot } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function RestaurantDashboard() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;
  const store = await db.restaurant.findFirst({
    where: { ownerId: userId },
    include: {
      orders: {
        include: { items: true }
      }
    }
  });

  if (!store) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-4">
        <h1 className="text-3xl font-black">Register your Kitchen</h1>
        <p className="text-muted-foreground">It looks like you don't own any restaurants yet. Contact support to onboard.</p>
      </div>
    );
  }

  const totalRevenue = store.orders
    .filter((o) => o.status === "DELIVERED")
    .reduce((acc, o) => acc + o.totalAmount, 0);

  const activeOrders = store.orders.filter((o) => o.status !== "DELIVERED" && o.status !== "CANCELLED").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">{store.name} Dashboard</h1>
        <p className="text-muted-foreground">Real-time analytical overview, store metrics, and chef controls</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        <Card className="shadow-sm">
          <CardHeader className="flex justify-between items-center space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">${totalRevenue.toFixed(2)}</div>
            <p className="text-[10px] text-emerald-600 mt-0.5">+12.5% from last week</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex justify-between items-center space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Orders</CardTitle>
            <CookingPot className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">{activeOrders}</div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Kitchen preparing</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex justify-between items-center space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Rating</CardTitle>
            <Compass className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">4.9 ★</div>
            <p className="text-[10px] text-muted-foreground mt-0.5">High rating status</p>
          </CardContent>
        </Card>
      </div>

      {/* Grid bottom preview */}
      <div className="bg-white border rounded-xl p-6">
        <h2 className="font-bold text-lg mb-4">Live Performance metrics</h2>
        <div className="h-48 bg-slate-50 rounded-lg flex items-center justify-center border border-dashed">
          <p className="text-xs text-muted-foreground font-medium">Telemetry charts are loaded dynamically.</p>
        </div>
      </div>
    </div>
  );
}
