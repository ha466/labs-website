type ErrorContext = Record<string, unknown>;

/**
 * Single place where a boundary-caught error is reported before the fallback UI
 * shows. React production builds do not forward boundary errors to
 * `window.onerror`, so log explicitly and keep the context attached.
 *
 * Wire a real error service here (Sentry, GlitchTip, ...) if one is ever added;
 * until then this stays local to the browser console.
 */
export function reportError(error: unknown, context: ErrorContext = {}) {
  if (typeof window === "undefined") return;

  console.error("[Mukkonam Labs] render error", {
    ...context,
    route: window.location.pathname,
    error,
  });
}
