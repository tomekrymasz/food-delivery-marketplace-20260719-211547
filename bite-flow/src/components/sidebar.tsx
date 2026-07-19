"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Store, UtensilsCrossed, ClipboardList, TrendingUp, Settings } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/restaurant-dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/restaurant-dashboard/menu", label: "Menu Editor", icon: UtensilsCrossed },
    { href: "/restaurant-dashboard/orders", label: "Incoming Orders", icon: ClipboardList },
  ];

  return (
    <aside className="w-64 border-r bg-slate-50 hidden md:block h-[calc(100vh-4rem)] sticky top-16">
      <div className="p-6">
        <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Store Console</h2>
        <div className="mt-4 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-slate-100"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
