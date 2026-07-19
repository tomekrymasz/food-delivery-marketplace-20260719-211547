import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, Shield, Store, ShoppingBag } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const usersCount = await db.user.count();
  const storesCount = await db.restaurant.count();
  const ordersCount = await db.order.count();

  return (
    <div className="container py-8 max-w-5xl space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Admin Moderation Console</h1>
          <p className="text-muted-foreground">Control global variables, regulate culinary accounts, and inspect payments</p>
        </div>
        <span className="bg-red-100 text-red-800 text-xs px-2.5 py-1 rounded-full font-bold flex items-center space-x-1">
          <Shield className="h-3.5 w-3.5" />
          <span>System Master Mode</span>
        </span>
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        <Card className="shadow-sm">
          <CardHeader className="flex justify-between items-center space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Global User Accounts</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">{usersCount}</div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Active customer & merchant sessions</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex justify-between items-center space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Onboarded Kitchens</CardTitle>
            <Store className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">{storesCount}</div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Licensed restaurant entities</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex justify-between items-center space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Platform Orders</CardTitle>
            <ShoppingBag className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">{ordersCount}</div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Dispatched checkouts</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
