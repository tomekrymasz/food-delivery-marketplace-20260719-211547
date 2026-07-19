import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { Star, MapPin, Phone, MessageSquarePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function RestaurantDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const restaurant = await db.restaurant.findUnique({
    where: { id: params.id },
    include: {
      menus: {
        include: {
          items: true,
        },
      },
      reviews: {
        include: {
          user: true,
        },
        orderBy: {
          createdAt: "desc"
        }
      },
    },
  });

  if (!restaurant) {
    notFound();
  }

  const avgRating = restaurant.reviews.length
    ? (restaurant.reviews.reduce((acc, r) => acc + r.rating, 0) / restaurant.reviews.length).toFixed(1)
    : "N/A";

  return (
    <div className="container py-8 space-y-8">
      {/* Cover Header */}
      <div className="relative rounded-2xl overflow-hidden h-72 bg-slate-900 text-white shadow-lg">
        <img
          src={restaurant.imageUrl || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"}
          alt={restaurant.name}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
        
        <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="space-y-2">
            <span className="bg-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">{restaurant.cuisine}</span>
            <h1 className="text-3xl md:text-5xl font-black">{restaurant.name}</h1>
            <p className="text-sm text-slate-200 max-w-xl">{restaurant.description}</p>
          </div>
          
          <div className="flex space-x-4 bg-slate-950/80 backdrop-blur-md p-3.5 rounded-xl border border-white/10">
            <div className="text-center">
              <span className="block text-xl font-bold text-amber-400">{avgRating} ★</span>
              <span className="text-[10px] uppercase font-semibold text-slate-400">{restaurant.reviews.length} Reviews</span>
            </div>
            <div className="border-l border-white/20 w-px" />
            <div className="text-center">
              <span className="block text-xl font-bold text-emerald-400">15-30</span>
              <span className="text-[10px] uppercase font-semibold text-slate-400">Mins delivery</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Menu Listings */}
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-2xl font-black tracking-tight">Our Restaurant Menu</h2>
          {restaurant.menus.length === 0 ? (
            <div className="text-center py-12 border bg-white rounded-xl">
              <p className="text-muted-foreground font-semibold">No menus available at the moment.</p>
            </div>
          ) : (
            restaurant.menus.map((menu) => (
              <div key={menu.id} className="bg-white rounded-xl border p-6 shadow-sm space-y-4">
                <h3 className="text-xl font-bold border-b pb-2 text-secondary">{menu.name}</h3>
                <div className="divide-y">
                  {menu.items.map((item) => (
                    <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex justify-between gap-4">
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-900">{item.name}</h4>
                        <p className="text-xs text-muted-foreground max-w-lg">{item.description}</p>
                        <span className="block font-bold text-primary">${item.price.toFixed(2)}</span>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        {item.imageUrl && (
                          <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-md object-cover border" />
                        )}
                        <Link href={`/cart?add=${item.id}&restaurant=${restaurant.id}&name=${encodeURIComponent(restaurant.name)}`}>
                          <Button size="sm" className="font-bold">Add to Order</Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Customer Feedback Sidebar */}
        <div className="space-y-6">
          <div className="bg-white border rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-xl">Order Information</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2 text-slate-600">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>{restaurant.address}</span>
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-xl">Recent Reviews</h3>
              <Link href="/reviews">
                <Button variant="ghost" size="sm" className="text-primary font-bold">
                  <MessageSquarePlus className="h-4 w-4 mr-1" /> Write
                </Button>
              </Link>
            </div>

            {restaurant.reviews.length === 0 ? (
              <p className="text-sm text-muted-foreground">Be the first to review this spot!</p>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                {restaurant.reviews.map((rev) => (
                  <div key={rev.id} className="border-b last:border-0 pb-3 last:pb-0 space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold">{rev.user.name || "Customer"}</span>
                      <span className="text-amber-500 font-bold">{rev.rating} ★</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
