import { NextResponse } from "next/server";

import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

type SupabaseHealth = {
  configured: boolean;
  reachable: boolean;
  /** Project host only — never the keys. */
  host: string | null;
  detail: string;
};

const PROBE_TIMEOUT_MS = 5000;

/**
 * Lightweight Supabase reachability probe.
 * Hits the REST root with the anon key; any HTTP response means the project is
 * alive, so we don't depend on a specific table existing.
 */
async function probeSupabase(): Promise<SupabaseHealth> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!isSupabaseConfigured() || !url || !key) {
    return {
      configured: false,
      reachable: false,
      host: null,
      detail: "Supabase env vars are missing or still placeholders.",
    };
  }

  const host = (() => {
    try {
      return new URL(url).host;
    } catch {
      return null;
    }
  })();

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/`, {
      headers: { apikey: key },
      signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
      cache: "no-store",
    });
    return {
      configured: true,
      reachable: true,
      host,
      detail: `Project responded with HTTP ${res.status}.`,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      configured: true,
      reachable: false,
      host,
      detail: `Could not reach project: ${message}. The project may be deleted, paused, or the URL may be wrong.`,
    };
  }
}

export async function GET() {
  const supabase = await probeSupabase();

  return NextResponse.json(
    {
      status: supabase.configured && supabase.reachable ? "ok" : "degraded",
      checkedAt: new Date().toISOString(),
      supabase,
      notes:
        supabase.configured && supabase.reachable
          ? "Live data is available."
          : "ProFeed and ProInsights are serving labelled sample data.",
    },
    { status: 200 },
  );
}
