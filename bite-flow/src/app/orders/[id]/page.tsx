import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { CheckCircle2, Bike, Store, Package, Compass } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function OrderTrackingPage({
  params,
}: {
  params: { id: string };
}) {
  const order = await db.order.findUnique({
    where: { id: params.id },
    include: {
      restaurant: true,
      deliveries: {
        include: { driver: { include: { user: true } } }
      },
      items: {
        include: { menuItem: true }
      }
    },
  });

  if (!order) {
    notFound();
  }

  const steps = [
    { label: "Ordered & Paid", status: "PENDING", desc: "We received your order", icon: Package },
    { label: "Preparing Food", status: "PREPARING", desc: "Chef is baking and packing meals", icon: Store },
    { label: "Out for Delivery", status: "OUT_FOR_DELIVERY", desc: "Driver picked up food packages", icon: Bike },
    { label: "Delivered", status: "DELIVERED", desc: "Enjoy your meal!", icon: CheckCircle2 }
  ];

  return (
    <div className="container py-8 max-w-4xl space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-4 gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Order Tracking</h1>
          <p className="text-sm text-muted-foreground">Order Ref: <span className="font-mono">{order.id}</span></p>
        </div>
        <div className="bg-white px-4 py-2 border rounded-xl">
          <span className="text-xs text-muted-foreground uppercase font-bold block">Status</span>
          <Badge className="mt-0.5 text-sm uppercase">{order.status}</Badge>
        </div>
      </div>

      {/* Grid tracker map placeholder */}
      <div className="bg-slate-900 text-white rounded-xl h-64 flex flex-col items-center justify-center p-6 space-y-4 shadow-inner relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/35 to-slate-900/10 pointer-events-none" />
        <Compass className="h-12 w-12 text-primary animate-pulse" />
        <div className="text-center">
          <h2 className="text-lg font-bold">Real-time driver location stream</h2>
          <p className="text-xs text-slate-400 mt-0.5">Mocking WebSocket signals. Driver John Speedy is assigned.</p>
        </div>
      </div>

      {/* Status Progress Bar */}
      <div className="bg-white border rounded-xl p-6 shadow-sm">
        <h2 className="font-bold text-xl mb-6">Delivery Timeline</h2>
        <div className="grid sm:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isCompleted = order.status === step.status || idx < steps.findIndex((s) => s.status === order.status);
            const isCurrent = order.status === step.status;

            return (
              <div key={step.status} className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-2">
                <div className={`p-3 rounded-xl border ${isCompleted ? 'bg-primary text-white border-transparent' : 'bg-slate-50 text-slate-400'} ${isCurrent ? 'ring-2 ring-primary ring-offset-2' : ''}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className={`font-bold text-sm ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>{step.label}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
