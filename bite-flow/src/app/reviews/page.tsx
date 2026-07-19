import { db } from "@/lib/db";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { Star } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;
  const reviews = await db.review.findMany({
    where: { userId },
    include: {
      restaurant: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="container py-8 max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Your Feedback History</h1>
        <p className="text-muted-foreground">Review and moderate all ratings and commentaries written on merchants</p>
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-16 bg-white border rounded-xl">
          <p className="text-muted-foreground">You have not written any ratings yet.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {reviews.map((rev) => (
            <Card key={rev.id} className="shadow-sm">
              <CardHeader className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-base font-bold">{rev.restaurant.name}</CardTitle>
                  <p className="text-xs text-muted-foreground">{new Date(rev.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center space-x-0.5 text-amber-500 font-bold">
                  <span>{rev.rating}</span>
                  <Star className="h-4 w-4 fill-amber-500" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm italic text-slate-700">"{rev.comment}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
