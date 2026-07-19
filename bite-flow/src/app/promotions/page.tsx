import { db } from "@/lib/db";
import { Tag, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function PromotionsPage() {
  const promos = await db.promotion.findMany({
    include: {
      restaurant: true,
    },
    where: {
      validTo: { gte: new Date() },
    },
  });

  return (
    <div className="container py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Current Promotions & Discount Deals</h1>
        <p className="text-muted-foreground">Grab discount coupons and coupon promotions from culinary partners</p>
      </div>

      {promos.length === 0 ? (
        <div className="text-center py-20 bg-white border rounded-xl">
          <p className="text-muted-foreground">No coupon vouchers active this month. Keep tuned!</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {promos.map((promo) => (
            <div key={promo.id} className="bg-white border rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-2 bg-orange-100 text-primary rounded-lg">
                    <Tag className="h-5 w-5" />
                  </div>
                  <span className="text-xl font-black text-emerald-600">{promo.discountPct}% OFF</span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-bold text-lg">{promo.restaurant.name}</h3>
                  <p className="text-xs text-muted-foreground">Valid only on signature menus and orders over $20.</p>
                </div>

                <div className="flex items-center space-x-1 text-xs text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Ends on {new Date(promo.validTo).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t flex justify-between items-center gap-2">
                <span className="font-mono font-bold bg-white border border-dashed border-primary px-3 py-1 rounded text-primary text-sm uppercase">
                  {promo.code}
                </span>
                <Link href={`/restaurants/${promo.restaurantId}`}>
                  <Button size="sm" className="font-bold">Use Now</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
