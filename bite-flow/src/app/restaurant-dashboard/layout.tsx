import Sidebar from "@/components/sidebar";

export default function RestaurantDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto max-h-[calc(100vh-4rem)] bg-slate-50">
        {children}
      </div>
    </div>
  );
}
