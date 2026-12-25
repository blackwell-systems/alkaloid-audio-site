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
    proCertificate: true,    // Pro FACTS: Vekt Pro's own certificate (build 1.0.0, 125 rows, 120 pass, 0 fail, 5 deferred)
    /** TRIM automatable from the host and saved with the project */
    trimAutomation: true,    // Pro FACTS 2026-12-23 (owner-approved)
    /** latency, channel layouts, closed-window recording, remembered settings (Pro manual §13) */
    sessionBehaviour: true,  // as trimmed to Pro FACTS 2026-12-23 (no general 'settings remembered')
    /** "Display only: no appearance setting can move a measurement" added to Pro FACTS */
    displayOnly: true,       // Pro FACTS 2026-12-23
    /** the live in-browser demo (VektProLive): Vekt Pro's measurement path in WebAssembly, on its real face */
    liveDemo: true,    // Pro FACTS "Live demo" (owner-approved 2026-12-24)
  },

  /** e.g. ['VST3', 'AU', 'Standalone'] once confirmed for Pro */
  formats: ['VST3', 'AU', 'Standalone'] as string[] | null,
  /** e.g. 'macOS 11 or later, on Apple silicon.' once confirmed for Pro */
  compat: 'macOS 11 or later, on Apple silicon. Tested in REAPER (VST3); testing in other hosts is in progress.' as string | null,   // Pro FACTS Platform: tested in REAPER (VST3), other hosts in progress (owner, 2026-12-24); same wording as Vekt
  /** where Vekt owners redeem the upgrade, if the store has a page for it */
  upgradeHref: null as string | null,
  /** the public Vekt Pro manual and certificate pages, once they exist (they also join the product bar) */
  manualHref: '/vekt-pro/manual/' as string | null,   // the Pro manual page (pro-manual's site patch)
  certificateHref: '/vekt-pro/accuracy/' as string | null,   // the Pro certificate page (data/accuracy-certificate-pro.md)
  /** Real stills of the Pro face (tools/gen/vekt-pro-shots.sh: the real face fed programme audio, never a mock-up).
      `{slug}` is the theme slug: the hero follows the site's finish picker. Files: <base>-1x/-2x .avif/.webp.
      null = no image slot. */
  heroImage: {
    base: '/img/pro/vektpro-{slug}-loudness', width: 1272, height: 1150,
    alt: "Vekt Pro's real interface with the analysis pane open on the loudness view: Dynamics Fit and integrated loudness against the Streaming target, the TRIM fader, the left and right level ladders around the dynamic range meter, the momentary, short-term, loudness range, true peak, PLR and PSR readouts, and the loudness history graph against the target line.",
  } as { base: string; width: number; height: number; alt: string } | null,
  /** The hero's motion: a muted loop of the same real face metering the same moment (tools/gen/vekt-pro-motion.sh),
      cropped to the region that moves (x/y/w/h in the 2x still's pixels). Finishes not listed show the still only.
      Files: <base>.mp4 (2x), <base>-1x.mp4, <base>-1x.webp (fallback). null = no motion. */
  heroMotion: {
    base: '/img/pro/vektpro-{slug}-meters', themes: ['deep-ocean'],
    x: 116, y: 192, w: 2332, h: 2028, faceW: 2544, faceH: 2300,
  } as { base: string; themes: string[]; x: number; y: number; w: number; h: number; faceW: number; faceH: number } | null,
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
