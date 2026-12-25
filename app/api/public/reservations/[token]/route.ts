import { NextRequest, NextResponse } from "next/server";
import { getReservationStatus } from "@/lib/hp";

export async function GET(_req: NextRequest, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  if (!token || token.length < 10 || token.length > 200) {
    return NextResponse.json({ message: "Invalid reservation reference." }, { status: 400 });
  }
  try {
    const result = await getReservationStatus(token);
    return NextResponse.json(result);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unable to retrieve reservation status.";
    const status = message.toLowerCase().includes("not found") ? 404 : 502;
    return NextResponse.json({ message }, { status });
  }
}
