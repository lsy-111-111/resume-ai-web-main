import { analyticsEvents } from "@/lib/analytics/events";
import type { AnalyticsEventName, AnalyticsPayload } from "@/types/analytics";

function deviceType() {
  if (typeof window === "undefined") {
    return "server";
  }

  return window.innerWidth < 768 ? "mobile" : "desktop";
}

function basePayload(): AnalyticsPayload {
  if (typeof window === "undefined") {
    return {};
  }

  return {
    source: document.referrer ? "referral" : "direct",
    device: deviceType(),
    path: window.location.pathname
  };
}

export function textLengthBucket(length: number) {
  if (length < 300) {
    return "short";
  }

  if (length < 1500) {
    return "medium";
  }

  return "long";
}

export function scoreBucket(score: number) {
  if (score >= 85) {
    return "85-100";
  }

  if (score >= 70) {
    return "70-84";
  }

  if (score >= 50) {
    return "50-69";
  }

  return "0-49";
}

export function trackEvent(eventName: AnalyticsEventName, payload: AnalyticsPayload = {}) {
  if (typeof window === "undefined" || !(eventName in analyticsEvents)) {
    return;
  }

  const body = JSON.stringify({
    eventName,
    payload: {
      ...basePayload(),
      ...payload
    }
  });

  if ("sendBeacon" in navigator) {
    const blob = new Blob([body], { type: "application/json" });
    navigator.sendBeacon("/api/track", blob);
    return;
  }

  void fetch("/api/track", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body,
    keepalive: true
  });
}
