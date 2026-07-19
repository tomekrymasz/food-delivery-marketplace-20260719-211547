import { Bell, CheckCheck, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NotificationsPage() {
  const notifications = [
    { id: 1, title: "Order Assigned to Driver", message: "John Speedy is currently picking up your Diavola Pizza order.", time: "10 mins ago" },
    { id: 2, title: "Promotions Live!", message: "Enjoy 15% discounts this week with coupon code PIZZA2026.", time: "2 hours ago" },
    { id: 3, title: "Successful Register", message: "Welcome onboard the BiteFlow automated food routing monorepo.", time: "1 day ago" }
  ];

  return (
    <div className="container py-8 max-w-2xl space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight">System Alerts</h1>
          <p className="text-muted-foreground">Stay updated on your live food deliveries</p>
        </div>
        <Button variant="outline" size="sm" className="font-semibold text-xs">
          <CheckCheck className="h-4 w-4 mr-1" /> Mark All Read
        </Button>
      </div>

      <div className="space-y-3">
        {notifications.map((notif) => (
          <Card key={notif.id} className="shadow-sm">
            <CardHeader className="p-4 flex items-start space-x-3 flex-row space-y-0">
              <div className="p-2 bg-orange-100 text-primary rounded-lg">
                <Bell className="h-4 w-4" />
              </div>
              <div className="space-y-1 flex-grow">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-sm font-bold text-slate-800">{notif.title}</CardTitle>
                  <span className="text-[10px] text-slate-400 flex items-center">
                    <Clock className="h-3 w-3 mr-0.5" /> {notif.time}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{notif.message}</p>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
