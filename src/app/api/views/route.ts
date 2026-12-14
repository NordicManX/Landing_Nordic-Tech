import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { headers: { "Cache-Control": "no-store" } };

/** Lê o total de visualizações. */
export async function GET() {
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ ok: false, views: null }, noStore);

  const { data, error } = await supabase.rpc("get_views");
  if (error) {
    console.error("[views] get error:", error.message);
    return NextResponse.json({ ok: false, views: null }, noStore);
  }
  return NextResponse.json({ ok: true, views: Number(data) }, noStore);
}

/** Registra uma visualização e devolve o novo total. */
export async function POST() {
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ ok: false, views: null }, noStore);

  const { data, error } = await supabase.rpc("increment_views");
  if (error) {
    console.error("[views] increment error:", error.message);
    return NextResponse.json({ ok: false, views: null }, noStore);
  }
  return NextResponse.json({ ok: true, views: Number(data) }, noStore);
}
