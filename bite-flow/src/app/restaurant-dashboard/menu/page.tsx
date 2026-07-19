import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Tag, Edit, Plus } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function MenuEditorPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;
  const store = await db.restaurant.findFirst({
    where: { ownerId: userId },
    include: {
      menus: {
        include: { items: true }
      }
    }
  });

  if (!store) {
    redirect("/");
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Menu Editor</h1>
          <p className="text-muted-foreground">Adjust categories, prices, and update available cuisines</p>
        </div>
        <Button className="font-bold">
          <Plus className="h-4 w-4 mr-1.5" /> Add New Item
        </Button>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Menu Item Name</TableHead>
              <TableHead>Category / Menu</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Availability</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {store.menus.map((menu) => 
              menu.items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-bold">{item.name}</TableCell>
                  <TableCell>{menu.name}</TableCell>
                  <TableCell className="font-semibold text-primary">${item.price.toFixed(2)}</TableCell>
                  <TableCell>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded-full font-bold">
                      {item.isAvailable ? "In Stock" : "Sold Out"}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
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
