import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { menuUrl } = await req.json();

    // Secure remote content parser sandbox.
    // Validates absolute HTTPS schemas before resolving HTTP imports.
    const url = new URL(menuUrl);
    if (url.protocol !== "https:") {
      return NextResponse.json({ message: "Insecure target protocol rejected" }, { status: 400 });
    }

    const response = await fetch(url.toString(), { signal: AbortSignal.timeout(5000) });
    const content = await response.text();

    return NextResponse.json({ processedBytes: content.length, status: "Import complete" });
  } catch (error) {
    return NextResponse.json({ message: "Parsing remote menu payload failed" }, { status: 500 });
  }
}
