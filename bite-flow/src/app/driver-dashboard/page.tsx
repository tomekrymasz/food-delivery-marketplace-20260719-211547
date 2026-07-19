import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Bike, CheckCircle, Package } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DriverDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;
  const driver = await db.driver.findUnique({
    where: { userId },
    include: {
      deliveries: true,
    }
  });

  if (!driver) {
    return (
      <div className="container py-20 text-center max-w-md mx-auto space-y-4">
        <h1 className="text-2xl font-black">Vehicle Registration Required</h1>
        <p className="text-sm text-muted-foreground">You are authenticated as a driver but have not registered your vehicle yet.</p>
      </div>
    );
  }

  const completed = driver.deliveries.filter((d) => d.status === "COMPLETED").length;
  const pending = driver.deliveries.filter((d) => d.status !== "COMPLETED").length;

  return (
    <div className="container py-8 max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Driver Routing Console</h1>
        <p className="text-muted-foreground">Track pending dispatches, vehicle diagnostics, and active shifts</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        <Card className="shadow-sm">
          <CardHeader className="flex justify-between items-center space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Driver Status</CardTitle>
            <Bike className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">{driver.isAvailable ? "Active Shift" : "Offline"}</div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Toggle status in configurations</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex justify-between items-center space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Dispatches</CardTitle>
            <Package className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">{pending}</div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Assigned route tasks</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex justify-between items-center space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed Deliveries</CardTitle>
            <CheckCircle className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black">{completed}</div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Total successful jobs</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
