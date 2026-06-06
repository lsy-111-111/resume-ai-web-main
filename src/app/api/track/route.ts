import { NextResponse } from "next/server";
import { isAnalyticsEventName, sanitizeAnalyticsPayload } from "@/lib/analytics/events";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { eventName?: unknown; payload?: unknown } | null;

  if (!body || !isAnalyticsEventName(body.eventName)) {
    return NextResponse.json({ ok: false, reason: "invalid_event" }, { status: 400 });
  }

  const payload = sanitizeAnalyticsPayload(body.eventName, body.payload);
  if (!payload) {
    return NextResponse.json({ ok: false, reason: "sensitive_payload_rejected" }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user }
    } = await supabase.auth.getUser();

    const { error } = await supabase.from("events").insert({
      user_id: user?.id ?? null,
      event_name: body.eventName,
      payload
    });

    return NextResponse.json({ ok: true, stored: !error });
  } catch {
    return NextResponse.json({ ok: true, stored: false });
  }
}
