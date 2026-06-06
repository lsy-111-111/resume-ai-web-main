import { isAnalyticsEventName, sanitizeAnalyticsPayload } from "@/lib/analytics/events";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { AnalyticsEventName, AnalyticsPayload } from "@/types/analytics";

export async function recordServerEvent(eventName: AnalyticsEventName, payload: AnalyticsPayload = {}, userId?: string | null) {
  if (!isAnalyticsEventName(eventName) || !isSupabaseConfigured()) {
    return;
  }

  const sanitizedPayload = sanitizeAnalyticsPayload(eventName, payload);
  if (!sanitizedPayload) {
    return;
  }

  try {
    const supabase = createServerSupabaseClient();
    const resolvedUserId =
      userId ??
      (
        await supabase.auth.getUser()
      ).data.user?.id ??
      null;

    await supabase.from("events").insert({
      user_id: resolvedUserId,
      event_name: eventName,
      payload: sanitizedPayload
    });
  } catch {
    // Analytics must never block the user flow.
  }
}
