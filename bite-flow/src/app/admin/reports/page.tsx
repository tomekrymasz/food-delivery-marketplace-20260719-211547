import { db } from "@/lib/db";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function AdminReportsPage() {
  const users = await db.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  return (
    <div className="container py-8 max-w-5xl space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight">System Auditing Logs</h1>
          <p className="text-muted-foreground">Track user registration timelines and platform activity records</p>
        </div>
        <Button className="font-bold flex items-center space-x-1">
          <Download className="h-4 w-4" />
          <span>Export raw telemetry</span>
        </Button>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email Address</TableHead>
              <TableHead>Security Role</TableHead>
              <TableHead>Registered At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((usr) => (
              <TableRow key={usr.id}>
                <TableCell className="font-mono text-xs">{usr.id}</TableCell>
                <TableCell className="font-bold">{usr.name}</TableCell>
                <TableCell>{usr.email}</TableCell>
                <TableCell>
                  <span className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded border">
                    {usr.role}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {new Date(usr.createdAt).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
