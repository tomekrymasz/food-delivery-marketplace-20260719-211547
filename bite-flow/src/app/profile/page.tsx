import { db } from "@/lib/db";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function UserProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;
  const user = await db.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="container py-8 max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Your Account Profile</h1>
        <p className="text-muted-foreground">Manage password options, contact numbers, and security credentials</p>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Personal Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground uppercase font-semibold">Full Name</span>
              <Input type="text" defaultValue={user.name || ""} disabled />
            </div>
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground uppercase font-semibold">Email Contact</span>
              <Input type="email" defaultValue={user.email} disabled />
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-muted-foreground uppercase font-semibold">Registered Role</span>
            <Input type="text" defaultValue={user.role} disabled className="font-mono" />
          </div>

          <div className="space-y-1">
            <span className="text-xs text-muted-foreground uppercase font-semibold">Phone Contact</span>
            <Input type="text" defaultValue={user.phoneNumber || "No telephone provided"} disabled />
          </div>

          <div className="pt-4 border-t flex justify-end">
            <Button size="sm" className="font-bold">Edit Profile Details</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
