// Analytics helper for CTA tracking and funnel diagnostics
export type AnalyticsEvent =
  | "hero_cta_click"
  | "navbar_cta_click"
  | "starter_kit_cta_click"
  | "skilqu_pass_click"
  | "form_start"
  | "form_submit"
  | "form_success"
  | "form_error";

export interface EventPayload {
  source?: string;
  campaign?: string;
  timestamp?: string;
  [key: string]: any;
}

export function trackEvent(eventName: AnalyticsEvent, payload: EventPayload = {}) {
  const eventData = {
    event: eventName,
    ...payload,
    timestamp: new Date().toISOString(),
    url: typeof window !== "undefined" ? window.location.href : "",
    referrer: typeof document !== "undefined" ? document.referrer : "",
  };

  // Log in console for development & audit
  console.log(`[Skilqu Analytics] ${eventName}:`, eventData);

  // Store in localStorage for audit demonstration & usability test tracking
  if (typeof window !== "undefined") {
    try {
      const logs = JSON.parse(localStorage.getItem("skilqu_analytics_logs") || "[]");
      logs.push(eventData);
      localStorage.setItem("skilqu_analytics_logs", JSON.stringify(logs.slice(-100)));
    } catch (e) {
      // Ignore storage errors
    }
  }

  // Trigger custom window event for integrations
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("skilqu_track", { detail: eventData }));
  }
}
