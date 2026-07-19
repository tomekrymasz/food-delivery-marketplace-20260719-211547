import { db } from "@/lib/db";
import Link from "next/link";
import { Star, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function RestaurantsPage({
  searchParams,
}: {
  searchParams: { search?: string; cuisine?: string };
}) {
  const search = searchParams.search || "";
  const cuisine = searchParams.cuisine || "";

  // Dynamic filter query
  const query: any = {};
  if (search) {
    query.name = { contains: search, mode: "insensitive" };
  }
  if (cuisine) {
    query.cuisine = { equals: cuisine, mode: "insensitive" };
  }

  const restaurants = await db.restaurant.findMany({
    where: query,
    include: {
      reviews: true,
    },
  });

  return (
    <div className="container py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Discover Delicious Options</h1>
          <p className="text-muted-foreground">Order delicious foods from local checked gourmet restaurants</p>
        </div>

        {/* Query Panel */}
        <form className="flex w-full md:w-auto items-center space-x-2" method="GET" action="/restaurants">
          <input
            name="search"
            type="text"
            placeholder="Search pizza, sushi..."
            defaultValue={search}
            className="flex h-9 w-64 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
          <Button type="submit" size="sm" className="font-bold">Search</Button>
        </form>
      </div>

      {restaurants.length === 0 ? (
        <div className="text-center py-20 bg-white border rounded-xl shadow-sm">
          <h2 className="text-xl font-bold text-muted-foreground">No matches found for search query.</h2>
          <p className="text-sm text-slate-400 mt-1">Try testing a different cuisine or check alternative keywords.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((restaurant) => {
            const avgRating = restaurant.reviews.length
              ? (restaurant.reviews.reduce((acc, r) => acc + r.rating, 0) / restaurant.reviews.length).toFixed(1)
              : "N/A";

            return (
              <div key={restaurant.id} className="bg-white rounded-xl overflow-hidden border shadow-sm flex flex-col hover:shadow-md transition-shadow">
                <div className="h-48 overflow-hidden bg-slate-100 relative">
                  <img
                    src={restaurant.imageUrl || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80"}
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-sm">
                    <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                    <span>{avgRating} ({restaurant.reviews.length})</span>
                  </div>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase text-primary tracking-widest">{restaurant.cuisine}</span>
                    </div>
                    <h3 className="font-bold text-xl leading-snug">{restaurant.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{restaurant.description}</p>
                  </div>

                  <div className="pt-4 border-t mt-4 flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span className="line-clamp-1">{restaurant.address}</span>
                    </div>
                    <Link href={`/restaurants/${restaurant.id}`}>
                      <Button size="sm" className="font-bold">Explore Menu</Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
