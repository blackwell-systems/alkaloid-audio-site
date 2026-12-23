/* Vekt launch config: the ONE place Vekt's go-live state and checkout live. Read by BuyKey (every "Buy Vekt" key:
   the home page, the /vekt/ hero and the How buying works plate) and Base.astro (the Vekt product bar's Buy item).
   Mirrors src/lib/pro-launch.ts. Prices stay in src/lib/pricing.ts.

   GOING LIVE is one line: set VEKT_RELEASED = true (with the store's checkout URL in `checkoutUrl`).
     VEKT_RELEASED false        : "Coming soon" where each Buy key sits, and in the product bar. No checkout link.
     VEKT_RELEASED true, no URL : still "Coming soon" (Buy never renders without a checkout URL).
     VEKT_RELEASED true + URL   : Buy Vekt keys go to the checkout; the product bar's Buy goes to /vekt/#buy.
   The price and the 30-day guarantee line show in every state (owner decision 2026-12-23: Coming soon until the
   checkout exists, exactly like Vekt Pro). */

export const VEKT_RELEASED = false;

export const vekt = {
  /** the store checkout for Vekt. Empty = no Buy anywhere, whatever VEKT_RELEASED says. */
  checkoutUrl: '',
};

export const vektBuyable = () => VEKT_RELEASED && vekt.checkoutUrl.trim() !== '';
