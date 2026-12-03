export const CONSENT_KEY = 'cookie-consent';
/** Fired (on window) to show the banner again, e.g. from the footer link. */
export const CONSENT_OPEN = 'cookie-consent:open';

/** Fired once the intro is over and the hero name has drawn itself. */
export const HERO_DONE = 'pigiazza:hero-done';

/** Fired once the hero stats (stars, coin, clock) have finished their intro animation. */
export const INTRO_DONE = 'pigiazza:intro-done';

export type Consent = 'granted' | 'denied';

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {}
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.('consent', 'update', { analytics_storage: value });
}
