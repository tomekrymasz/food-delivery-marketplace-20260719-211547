import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const orders = await db.order.findMany({
      include: { restaurant: true, customer: true },
    });

    // Generate CSV raw lines securely escaping commas
    let csv = "OrderID,Restaurant,ClientEmail,TotalAmount,Status\n";
    orders.forEach((o) => {
      csv += `"${o.id}","${o.restaurant.name.replace(/"/g, '""')}","${o.customer.email}",${o.totalAmount},"${o.status}"\n`;
    });

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": 'attachment; filename="orders-report-export.csv"',
      },
    });
  } catch {
    return NextResponse.json({ message: "Exporting processing error" }, { status: 500 });
  }
}
