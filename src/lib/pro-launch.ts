/* Vekt Pro launch config: the ONE place Pro's go-live state, prices and checkout live. Read by the Pro page,
   ProBuyKey and Base.astro (masthead + product bar).

   GOING LIVE is one line: set PRO_RELEASED = true (and put the checkout URL in `checkoutUrl`).
     PRO_RELEASED false        : "Coming soon" in the hero, the pricing area and the product bar. No checkout link.
     PRO_RELEASED true, no URL : still "Coming soon" (Buy never renders without a checkout URL).
     PRO_RELEASED true + URL   : Buy keys in the hero and the pricing area, and Buy in the product bar.

   PRO_LINKED: true lists Vekt Pro in the masthead. false = the page is published but nothing links to it, and the
   page is noindex (for a quiet review URL). Owner decision 2026-12-23: linked, Coming soon.

   gates: content Pro FACTS does not allow yet. Flip one only after the Pro ship audit has verified it AND the line is
   in products/vekt/marketing/pro/FACTS.md. A closed gate renders nothing.
   specs/links: null = not confirmed, and the line is left off the page (no bracketed placeholders ship). */

export const PRO_RELEASED = false;
export const PRO_LINKED = true;

export const pro = {
  /** the store checkout for Vekt Pro. Empty = no Buy anywhere, whatever PRO_RELEASED says. */
  checkoutUrl: '',

  /** prices (owner decision 2026-12-21). launchActive shows the launch price with the list price struck through. */
  price: { currency: '$', list: 79, launch: 59, launchActive: true },

  gates: {
    /** a Pro-stamped accuracy certificate generated from the Pro build (enables the Accuracy section + hero line) */
    proCertificate: false,
    /** TRIM automatable from the host and saved with the project */
    trimAutomation: false,
    /** latency, channel layouts, closed-window recording, remembered settings (Pro manual §13) */
    sessionBehaviour: false,
    /** "Display only: no appearance setting can move a measurement" added to Pro FACTS */
    displayOnly: false,
  },

  /** e.g. ['VST3', 'AU', 'Standalone'] once confirmed for Pro */
  formats: null as string[] | null,
  /** e.g. 'macOS 11 or later, on Apple silicon.' once confirmed for Pro */
  compat: null as string | null,
  /** where Vekt owners redeem the upgrade, if the store has a page for it */
  upgradeHref: null as string | null,
  /** the public Vekt Pro manual and certificate pages, once they exist (they also join the product bar) */
  manualHref: '/vekt-pro/manual/' as string | null,
  certificateHref: null as string | null,
  /** Real stills of the Pro face (tools/gen/vekt-pro-shots.sh: the real face fed programme audio, never a mock-up).
      `{slug}` is the theme slug: the hero follows the site's finish picker. Files: <base>-1x/-2x .avif/.webp.
      null = no image slot. */
  heroImage: {
    base: '/img/pro/vektpro-{slug}-loudness', width: 1272, height: 1150,
    alt: "Vekt Pro's real interface with the analysis pane open on the loudness view: Dynamics Fit and integrated loudness against the Generic Streaming target, the TRIM fader, the left and right level ladders around the dynamic range meter, the momentary, short-term, loudness range, true peak, PLR and PSR readouts, and the loudness history graph against the target line.",
  } as { base: string; width: number; height: number; alt: string } | null,
  /** the analysis pane of each view (default theme), cropped from the same real stills; each opens the full window
      for that view in a lightbox. null = no figures */
  viewImages: {
    pane: '/img/pro/vektpro-deep-ocean-{view}-pane', paneWidth: 777, paneHeight: 1150,
    full: '/img/pro/vektpro-deep-ocean-{view}', fullWidth: 1272, fullHeight: 1150,
  } as { pane: string; paneWidth: number; paneHeight: number; full: string; fullWidth: number; fullHeight: number } | null,
  /** the 1200 x 630 share image (the default-theme hero still on the site ground) */
  ogImage: '/og-vekt-pro.jpg',
};

/** Review aid only: render closed-gate content inside amber "Pending" frames. Must be false in anything deployed. */
export const SHOW_PENDING = false;

export const proLinked = () => PRO_LINKED;
export const proNoindex = () => !PRO_LINKED;
export const proBuyable = () => PRO_RELEASED && pro.checkoutUrl.trim() !== '';
