# Vekt: User Manual

A precision level and dynamics meter for mixing and mastering, from Alkaloid Audio.

---

## 1. What Vekt is

A meter is the one plugin you look at constantly: every session, all session. Vekt is built to be a great
meter that you also enjoy looking at, and that looks the way you want it to. It is a tactile, hardware-feeling
meter bridge you drop onto any bus or master to read level, peak, dynamic range, and stereo correlation at a
glance, with a real **TRIM** gain stage built in, so it is a gain-staging channel strip as well as a meter.

It is built to be trusted: every number on the face is a real, standards-based measurement computed from your
audio, not a decorative animation (see §9, Accuracy). Where a busy analysis dashboard shows you everything at
once, Vekt shows you the handful of readings you actually ride while you mix, laid out like a piece of studio
gear: twin L/R ladders with peak-hold, a latched peak readout for each channel, a dedicated dynamic-range meter
in the center, a real output trim fader, and a stereo correlation strip.

It is also built to be looked at. Six curated themes each dress the instrument in their own finish, and every
part of the look can be tuned to taste (§7). The chassis finishes, the TRIM fader and the VEKT wordmark are
rendered in 3D with physically based (PBR) materials, for real texture and light, so the meter looks as good in
a studio photo, tutorial or stream as it does on your screen.

Vekt is a general-purpose mixing and mastering meter. Put it wherever you want an honest, premium level read.
It runs as a VST3 or AU plugin, or standalone. It works on stereo or mono channels (a mono signal is metered as
identical left and right).

This manual is also written to teach. If you are still building a feel for loudness, peak, dynamics, and
phase (what the numbers mean, why they exist, and how to act on them), read **§6, Understanding level,
loudness and dynamics**. It is a self-contained primer that stands on its own, whether or not you own the
plugin. Almost every concept in it is one you can read directly off the Vekt face; the one exception is LUFS,
which Vekt does not display but which PLR and PSR are built on, so it is explained there too.

---

## 2. Quick start

Installing and activating Vekt are covered in §14.

1. **Insert it on a bus or the master.** Vekt reads the signal passing through and displays it. With TRIM at
   0 dB (the default) it does not change your audio at all.
2. **Read the face.** The two tall ladders are your left and right channels. They ride up into amber and
   red as level approaches full scale, and each holds a small marker at its recent peak. Above each ladder
   sits that channel's highest peak so far (the **L PEAK** / **R PEAK** windows). Under each ladder you get
   **RMS** (how loud it feels) and **TP** (true peak). The center meter is **DYNAMIC RANGE**, with **PLR**
   and **PSR** beneath it. The strip along the bottom of the meter enclosure is stereo **correlation**.
3. **Set your level with TRIM.** The fader on the left is a real output gain. Drag it to trim the signal up
   or down, or click its track to jump there; double-click to return it to 0 dB. (By default the meters read the trimmed signal; see §4 if
   you'd rather meter the incoming level.)
4. **Clear the meter with RESET.** The peak windows and clip lamps latch so you never miss an overshoot, and
   they stay latched even if you close and reopen the Vekt window. Press **RESET** to start a fresh reading. (Clicking a clip lamp clears just the clip lamps.)
5. **Make it yours.** Click the Alkaloid emblem at the top-right of the face to open the settings menu: themes,
   finishes, and the meter's behavior (§7).

That is the whole workflow. Everything else on this page is detail you can reach for when you want it.

---

## 3. Reading the meters

![The Vekt face with numbered callouts](manual-figures/vekt-face-annotated.png)

*The Vekt face (Steel Industrial theme), numbered. Callout positions come from the face's own layout,
not from a mock-up.*

1. Alkaloid emblem: opens the settings menu. See §7.
2. TRIM fader (real output gain). See §4.
3. TRIM value lens (fine-adjust handle). See §4.
4. L PEAK / R PEAK readouts (highest sample peak since reset). See §3.
5. DYNAMIC RANGE headline (average of the two channels). See §3.
6. CLIP lamps (latching). See §3.
7. L/R level ladders. See §3.
8. Peak-hold marker. See §3.
9. True-peak line (highest true peak since reset). See §3.
10. DYNAMIC RANGE meter: twin L/R rails on a 0 to 24 dB scale. See §3.
11. Preferred DR zone (default 8 to 14 dB). See §7.
12. RMS readouts. See §3.
13. TP (true peak) readouts. See §3.
14. PLR and PSR readouts. See §3.
15. Correlation strip (−1 to +1). See §5.
16. Correlation value lens. See §5.
17. RESET. See §8.
18. SCALE (click to cycle, chevron for the menu). See §8.

Hover over a reading (RMS, TP, DYNAMIC RANGE, PLR, PSR, CLIP, or the correlation strip) for about a second and
a short explanation of what it measures appears.

### The L/R level ladders (with peak-hold and clip lamp)

The two ladders are your left and right channel levels, drawn as a segmented column that fills from the
bottom. The color ramp is deliberate, not decorative: on the Classic palette, **green** is safe headroom
(up to about −18 dBFS), **yellow** is caution (around −9), **amber** is getting close (around −3), and **red**
is at full scale (0 dBFS). The other meter palettes (§7) change the hues but keep those same stops, so the
meaning never moves. The ladder follows the sample peak like a real peak-program meter: it rises instantly,
so a transient snaps it up into the amber and red the way studio hardware does, and then falls back at a
steady rate (about 86 dB per second on the default Fast ballistics) rather than sitting low on a sluggish
average.

- **Peak-hold marker.** A small marker rides the edge of each ladder at the highest level it has recently
  seen, holds there for a moment, then falls away. It lets you catch a peak your eye would otherwise miss.
  Its glyph is a taste choice: a **Line** across the ladder, a classic edge **Wedge**, or a micro
  **Diamond**, all sitting at the identical level. How long it holds before it falls, and how fast the
  ladder itself falls, are both adjustable (see Settings, §7).
- **True-peak line.** A thin hairline across each ladder marks that channel's highest true peak since the
  last reset (the same figure as the TP readout below the ladder). It is drawn in a quiet neutral tone and
  turns red once the true peak passes −1 dBTP, so an inter-sample over shows on the ladder itself.
- **Clip lamp.** At the top of each ladder, under its **CLIP** caption, is a warning lamp that lights the
  instant a sample reaches the clip threshold (0 dBFS by default). It **latches**: it stays lit until you
  clear it, so a single overshoot never slips past you, and the CLIP caption brightens too. The latch is held
  by the plugin itself, so closing and reopening the Vekt window does not clear it. Click either clip lamp (or
  either CLIP caption) to clear both channels, or press **RESET**. The clip threshold, the
  latch behavior, and the lamp's look are all adjustable (§7).

### L PEAK / R PEAK

The large window above each ladder shows that channel's **highest sample peak since the last reset**, in
dBFS (decibels relative to full scale, where 0 is the digital ceiling). Unlike the moving ladder, this
number only ever climbs: it is the honest "how hot did this channel actually get" figure. It is held by the
plugin itself, so closing and reopening the Vekt window keeps it; clear it with **RESET**. These readouts sit behind tinted mineral-glass lenses; once a peak passes −1 dBFS the window glows
brighter so it still reads at a glance. At silence it reads −∞.

### RMS

Under each ladder, **RMS** (root-mean-square) is an energy average of the signal over a short window. Where
peak tells you the loudest instant, RMS tells you how loud the material *feels* moment to moment: the body
under the peaks. It is the reading to watch when you're balancing perceived loudness between elements. How
"fast" or "smooth" the RMS reads is adjustable (§7). Vekt reads mathematical (sine-referenced) RMS, so a
full-scale sine reads −3.01 dBFS (see "RMS" in the Glossary, §10). The RMS readout shows a number down to
−72 dBFS (the bottom of the LOW scale, §8): anything quieter, including silence, shows −∞.

### True Peak (dBTP)

Also under each ladder, **TP** is the channel's **highest true peak since the last reset**, in dBTP (decibels
true peak). This is the number that matters for delivery, and it is not the same as sample peak.

A digital sample meter only sees the samples themselves. But when a converter reconstructs the smooth
analog waveform between those samples, the real signal can rise *higher* than any single sample: an
**inter-sample peak**. That means a track that never quite touches 0 dBFS on the sample meter can still
overshoot and distort on playback or after encoding. True peak reconstructs the waveform to catch those
inter-sample overs, so **TP is the figure you keep under your delivery ceiling** (commonly −1 dBTP). The TP
value is printed in the normal readout color, turns amber from −3 to −1 dBTP as it nears that common
ceiling, and red once it crosses −1 dBTP, so you can see at a glance when you're close and when you're over. You can trade a little CPU for more precision with the
True-peak quality setting (§7).

### Dynamic Range (DR)

The center meter is **DYNAMIC RANGE**, shown as a headline number (for example `10.4`) over twin
per-channel rails on a dedicated 0 to 24 dB scale: the left rail is your left channel's DR, the right rail
your right, and the big number is their average. It reads on its own dynamics scale rather than being
borrowed onto a level ladder, so the position is honest.

DR is the well-known **TT / Pleasurize** crest measurement: the "DR8", "DR14" figure the loudness-war
community uses. It is a robust read of how much dynamic contrast your material actually has: a high DR
means lots of light-and-shade, a low DR means the material is squashed and dense. It is deliberately built
to be stable: it measures in 3-second blocks and looks at the loudest portion of the program rather than
one stray transient. It needs about 6 seconds of audio before it reads (until then the number shows `--`),
and then it settles as the music plays. DR is cumulative: it describes everything Vekt has heard since the
last reset, quiet stretches included, so for a clean figure on one song or section, press **RESET** and then
play just that material (with the default **Clears everything** reset scope, RESET returns the number to `--`
at once, even with playback stopped). DR pauses
while the input is exact digital silence on both channels, which is what a stopped DAW sends, so stopping
playback leaves DR where it was; any real audio, however quiet (a fading tail, dither, hiss), still counts,
just as it does in offline DR tools. On the DR meter you can show a **Preferred DR** reference zone (§7) marking the
dynamic window you like to work in; it is shown by default at 8 to 14 dB.

### PLR and PSR

Under the DR meter sit two crest readings that answer different questions:

- **PLR: Peak-to-Loudness Ratio.** The whole program's dynamic headroom: its highest true peak minus its
  integrated loudness since the last reset. A high PLR means the material is punchy and dynamic across the
  whole piece; a low PLR means it's dense and loud throughout. Read PLR to judge the *macro* dynamics of the
  finished thing.
- **PSR: Peak-to-Short-term Ratio.** The same idea, but live and local: the recent true peak (held for about
  3 seconds) minus the short-term loudness of the passage you're hearing right now. PSR tracks the moment:
  it **falls as a section is compressed or limited**, and rises when the music opens up. Watch PSR while you
  ride a compressor or push a limiter to *hear and see* how much dynamic life you're trading for level in
  real time.

Used together: PLR tells you where the whole mix sits, PSR tells you what a move you're making right now is
doing to the dynamics. While the Preferred DR zone is shown, both numbers are colored against it (§7).

Both read `--` until Vekt has heard enough audio to measure loudness (PSR needs about 3 seconds), and PSR
returns to `--` after a few seconds of digital silence. PLR, like DR, accumulates from the last reset (for the
whole session, however long it runs), so press **RESET** before measuring a new pass.

---

## 4. The TRIM fader

**TRIM is a real output gain**, not just a meter offset. It's the channel-strip fader on the left of the
face, and moving it actually moves your level. It runs from **+12 dB down to −60 dB**, linear in dB so the
trim is predictable, and its scale is numbered every 3 dB through the working range (+12 to −36 dB) and every
6 dB below that. At the very bottom of its travel (−60 dB) TRIM mutes the output completely. Gain changes are
smoothed, so moving the fader never clicks.

- **Drag the cap** to set the level. Pressing the cap picks it up right where you pressed, so it never jumps
  on the click; clicking the empty track above or below the cap jumps the cap to that level. **Double-click**
  the fader to snap back to 0 dB (your DAW records that as a single automation move). A click that doesn't
  change the level writes no automation. The scale ticks between 0 dB and the cap light up, so you can see
  at a glance how far from unity you are.
- **Fine adjust.** The value reads out to 0.1 dB in a lens below the fader (with a + sign for boost), and
  that readout is a **fine-adjust handle** (the pointer changes to an up/down arrow over it): drag it up or down for precise sub-0.1 dB nudges (a slower, finer control than the cap's full
  throw, for dialing in an exact trim), and double-click it to reset to 0 dB just like the cap. You can
  also **hold Shift while dragging the cap** for the same fine resolution, the standard fine-adjust gesture,
  so it works the way you'd expect from any DAW.
- **Hover tip.** Hover over the **TRIM** label at the top of the fader for about a second for a short
  reminder that TRIM changes the audio itself, not just the meter reading.
- **Right-click does nothing here.** A right-click (or Control-click) on the fader or its readout never moves
  TRIM, and a right double-click never resets it.
- **Automation and recall.** TRIM is a normal plugin parameter (named "Trim", −60 to +12 dB): your DAW can
  automate it (the fader follows the automation on screen), and its value is saved and recalled with your
  project.

**Pre or post metering (Meter Tap).** By default the meters read the signal *after* trim, so what you see
is what leaves the plugin. If you'd rather meter the *incoming* signal (to read the material as it arrives
and set trim against it), switch **Meter Tap** to **Pre-Trim** in the settings (§7). Pre-Trim meters the
input; Post-Trim meters the trimmed output. Either way, TRIM still changes the audio.

---

## 5. Correlation and stereo

The strip along the bottom of the meter enclosure is a **phase-correlation meter**: a precision trough
with a sliding carriage on a calibrated track marked −1 at the left and +1 at the right, with a center datum
at zero, and a recessed value lens showing the signed number. It reads the phase relationship between your
left and right channels:

- **+1**: the two channels are identical or closely in phase. Perfectly mono material sits here (and so
  does silence).
- **0**: the channels are decorrelated: a wide, spacious stereo image. This is normal and healthy for a
  full mix.
- **−1**: the channels are anti-phase (one is the inverse of the other). Sustained negative correlation is
  a warning: material down here can partially or fully cancel when the mix is summed to mono, so it can
  vanish on a phone speaker, a club system, or a mono broadcast feed.

The carriage and the value lens turn red whenever correlation is below zero, and shade from yellow at zero to
green at +1. The value is shown to two decimals, with its sign. Vekt inserted on a mono track always reads +1
(it meters the one channel as identical left and right).

While mixing, glance at correlation to make sure a stereo widener, a chorus, or an out-of-phase sample
hasn't pushed you into territory that won't survive mono. Occasional dips below zero are fine; a passage
that *lives* below zero is worth investigating.

- **Smoothing.** The correlation read can jitter on transient-rich material. Smoothing (Off / Light /
  Heavy; Light by default) settles it so you read the trend rather than the twitch (§7).
- **Minimum-hold marker.** Off by default. Turn it on and the strip leaves a faint marker at the *worst*
  correlation it has seen since the last reset (or since you turned it on): a witness mark, drawn right
  inside the correlation rail, so you can walk away, let a section play, and come back to see how far into
  anti-phase it ever went. RESET clears it.

---

## 6. Understanding level, loudness and dynamics: a primer

This section explains the ideas behind every reading on the face. You can read it as a general
introduction to audio metering; nothing here is specific to owning the plugin. If a term is new, this is
where it's defined properly.

### The decibel, full scale, and dBFS

Audio level is measured in **decibels (dB)**: a logarithmic ratio, not a linear one, because hearing is
logarithmic. A change of about +6 dB is roughly a doubling of the signal's amplitude; +10 dB is heard as
"about twice as loud." Because it's a ratio, a decibel is only meaningful relative to a reference.

In the digital world the reference is **full scale**: the loudest level a sample can represent before it
clips. Levels measured against it are written **dBFS** (decibels relative to full scale). **0 dBFS is the
ceiling**; every real signal sits below it, at some negative number (−6 dBFS, −20 dBFS, and so on). You
cannot go above 0 dBFS on a sample without clipping, which is why the top of a digital meter is a hard
wall and the whole scale runs downward into the negatives.

Two different questions live on this scale, and they are the root of why a meter has more than one number:
**how high does the signal peak** (a safety question, about clipping and headroom) and **how loud does it
feel** (a balance question, about perception). Peak and loudness are not the same thing, and a good meter
shows you both.

### Peak vs. loudness: why one number was never enough

**Peak** is the highest instantaneous value the signal reaches. It's the number that decides whether you
clip, so it governs headroom and delivery ceilings. But peak says almost nothing about how loud something
*sounds*. A sharp click and a sustained pad can hit the exact same peak while the pad is obviously,
massively louder to the ear, because loudness is about *sustained energy over time*, not the single
highest instant.

**RMS (root-mean-square)** was the first answer to "how loud does it feel": it averages the signal's
energy over a short window, so it tracks the body of the sound rather than its spikes. RMS is far closer
to perceived loudness than peak is, and it remains a useful, honest energy reading (Vekt reads plain
mathematical RMS, so a full-scale sine reads −3.01 dBFS). But RMS is still a raw energy average: it
doesn't account for the fact that the ear is more sensitive to some frequencies than others, and it weights
a booming low end the same as a presence-region vocal, even though they don't sound equally loud.

### LUFS: measuring loudness the way people hear it

**LUFS (Loudness Units relative to Full Scale)** is the modern, standardized answer, defined by
**ITU-R BS.1770** and **EBU R128**. It improves on RMS in two ways that matter:

- **It's frequency-weighted.** Before measuring, the signal is passed through a *K-weighting* filter that
  approximates the ear's sensitivity (gently rolling off the extreme lows and lifting the presence region),
  so the measurement tracks *perceived* loudness rather than raw energy.
- **It's gated.** When measuring a whole track, quiet passages and silence are excluded from the average,
  so the number reflects how loud the *music* is, not how much silence sits between sections.

LUFS is measured over three time windows, each answering a different question: **Momentary** (about the
last 400 ms: the instantaneous "how loud right now"), **Short-term** (about the last 3 seconds: the
loudness of the current passage, the working number while you mix), and **Integrated** (the whole
program: the single delivery number). One **LU** (Loudness Unit) equals one dB, so you can reason about
loudness differences in familiar terms.

Why this matters in practice: **streaming platforms normalize by loudness, not by peak.** Spotify, Apple
Music, YouTube, and others measure your integrated loudness and turn it up or down toward a target (around
−14 LUFS for many streaming services, −16 for some, −23 for broadcast). Mastering far louder than the
target no longer wins you loudness on playback: the platform simply turns it back down, and you've spent
your dynamics for nothing. Understanding LUFS is what lets you master to a *delivery target* deliberately
instead of by ear alone.

**How this relates to Vekt:** Vekt does not display a LUFS reading. It measures integrated and short-term
loudness internally, to the standards listed in §9, and uses them to compute **PLR** and **PSR**. Those two
numbers are where loudness shows up on the face.

### True peak: the overshoot a sample meter can't see

Here is a subtlety that catches a lot of otherwise-clean masters. A digital file is a series of *samples*:
snapshots of the waveform at regular instants. A sample meter reads those snapshots. But when a converter
(or a streaming codec) reconstructs the smooth analog waveform *between* the samples, the real signal can
rise **higher than any individual sample**. That overshoot is called an **inter-sample peak**, and a plain
sample meter is blind to it.

The consequence: a track that reads a safe −0.1 dBFS on the sample meter can still overshoot 0 and distort
on someone's phone, in a car stereo, or after MP3/AAC encoding, because the *reconstructed* waveform went
over even though no single sample did. **True peak (dBTP, decibels true peak)** solves this by
reconstructing the waveform (oversampling it) and measuring the real peak, catching the inter-sample overs.
This is why delivery specs are written in dBTP, and why a sensible ceiling is **−1 dBTP** rather than
0 dBFS: that headroom absorbs the inter-sample overshoot and the small errors a lossy codec can add. **TP
is the number you keep under your ceiling**, not sample peak.

![Sample points under 0 dBFS on a waveform that peaks above it](manual-figures/vekt-truepeak.png)

*Samples peaking at −0.5 dBFS, a waveform peaking near +2.5 dBFS. Vekt's true-peak reading for this signal: +2.4 dBTP at 4x (Standard), +2.6 dBTP at 8x (High). Data: [vekt-truepeak.csv](manual-figures/vekt-truepeak.csv).*

### Dynamics: crest, PLR, PSR and DR

*Dynamics* is the contrast between the loud moments and the quiet ones: the life in a piece of music. The
family of "dynamics" readings all measure, in one form or another, **how far the peaks sit above the
average loudness**. That distance is called the **crest** (peak minus average). A wide crest means punchy,
dynamic material; a narrow crest means dense, heavily-limited material where the loud and quiet have been
squeezed together.

Because these are all *differences* between two levels, they don't change if you simply turn the whole
thing up or down, which is exactly why they're better than raw RMS for judging "how squashed is this."
Vekt shows three of them:

- **PLR (Peak-to-Loudness Ratio)**: the whole program's crest: its true peak minus its integrated
  loudness. It tells you how much dynamic headroom the finished master has, and (usefully) roughly how
  much a loudness-normalizing platform will turn it down before it hits its own ceiling. High PLR = open
  and dynamic; low PLR = dense and loud throughout.
- **PSR (Peak-to-Short-term Ratio)**: the *live, local* crest: the recent true peak minus the loudness of
  the passage playing right now. This is the one to watch **while you work**: as you push a compressor or
  a limiter, PSR falls in real time, showing you exactly how much dynamic life you're trading for level.
  When the music opens up, it rises. It turns "am I over-compressing?" from a guess into a reading.
- **DR (Dynamic Range, the TT / Pleasurize measure)**: the well-known **"DR8 / DR14"** figure from the
  loudness-war era. It's a deliberately *robust* crest: rather than reacting to one stray transient, it
  looks at the loudest sustained portion of the material and references a stable peak, so it settles to a
  steady, repeatable number that describes the material as a whole. It needs a few seconds of audio to
  settle, then holds. As a rough guide, heavily-limited modern masters sit around DR 5 to 7, a typical
  well-produced pop/rock master around DR 8 to 12, and open, dynamic acoustic or orchestral material DR 14
  and up. (These are orientation figures, not rules: the "right" DR depends entirely on the music.)

### Stereo and phase: correlation

A stereo signal is two channels, left and right. **Correlation** measures the *phase relationship* between
them on a scale from **−1 to +1**:

- **+1**: the channels are identical (or nearly so). This is *mono*: all the energy is in the center.
- **0**: the channels are unrelated (decorrelated). This is a *wide, spacious* stereo image, and it's
  perfectly healthy for a full mix.
- **−1**: the channels are *anti-phase*: one is the inverse of the other.

![The correlation strip for mono, wide and out-of-phase material](manual-figures/vekt-correlation.png)

*The correlation strip for mono, wide stereo and out-of-phase material.*

The reason correlation matters is **mono compatibility**. When left and right are summed to mono (which
happens on a phone speaker, many club and PA systems, some Bluetooth devices, and mono broadcast), signals
that are out of phase *cancel*. At −1, they cancel completely and the sound vanishes. So a passage that
lives below zero is a warning that part of your mix could disappear or turn thin on real-world playback. A
brief dip below zero from a wide reverb or a stereo effect is normal; a section that *sits* in negative
correlation is worth fixing. This is why a phase-correlation meter belongs on every mix and master bus.

---

## 7. Settings (the settings menu)

Click the **Alkaloid emblem** at the top-right of the face to open the settings menu. It holds every
preference. **All of these are display and behavior preferences: none of them ever change your audio**
(TRIM is the only control that touches level, and it lives on the face, not in this menu). The defaults are
chosen to be sensible, so most users never need to open this menu at all. Reach for it when you want to tune
the meter's feel or look to taste. The menu's last line, grayed out, shows which version you are running (for
example **Vekt 1.0.0 · Alkaloid Audio**); quote it if you ever contact support.

![The Vekt settings menu and its Appearance submenu](manual-figures/vekt-settings-menu.png)

*The settings menu (left) and its Appearance submenu (right), rendered from Vekt itself. A tick shows what is in effect; (theme) marks the current theme's own choice.*

### Appearance

Everything under **Appearance** is a pure display choice: none of it can ever move a measurement. It lets you
stack the instrument's personality to taste. Each theme comes with its own hand-tuned setting for every
option below (see "The default look" and "Your settings are remembered", below). Where an option is described
as the baseline, that is the setting a theme uses when it doesn't choose its own. In each option's submenu, the tick
shows what is in effect right now, and **(theme)** after an option marks the current theme's own curated
choice for it (what **Reset appearance to theme** returns to), so you can see at a glance where you have
departed from the theme's look.

**Theme** sits at the top of the Appearance submenu. Below it, the options are grouped under three headings
by where on the instrument they act: **METERS**, **TRIM FADER** and **CHASSIS**.

- **Theme**: restyle the whole instrument. Vekt ships six themes, each with its own curated finish:
  - **Steel Industrial** (the first-launch theme): brushed gunmetal chassis, warm meter palette, Diamond peak
    marker, machined-graphite buttons, aluminum fader.
  - **Deep Ocean**: midnight leather chassis, sapphire glass, cool meter palette, fine segments.
  - **Ultraviolet**: brushed onyx chassis, amethyst glass.
  - **Black & White**: graphite leather chassis, white-hot clip lamp, Wedge peak marker, classic fader cap.
  - **Cyber Jade Circuit**: veined quartz chassis, emerald glass.
  - **Art Deco**: forest green wood chassis, topaz glass, brass buttons, champagne fader.

  The semantics stay fixed no matter the theme (the green→red level ramp, the clip red, the correlation
  colors), so a re-skin can never misrepresent a reading. The current theme is ticked in the list.

![The Vekt face in each of the six themes](manual-figures/vekt-themes.png)

*The six themes, the same audio at the same moment.*

**METERS**

- **Peak display material**: the tinted mineral glass over the L/R PEAK windows (and the TRIM
  value lens): **Ruby** (baseline), **Topaz**, **Sapphire**, **Amethyst**, **Emerald**. Purely cosmetic;
  pick the one you like.
- **Clip lamp**: the character of the clip warning lamp: **Ruby**, **Incandescent** (baseline),
  **Signal Red**, **White Hot**. This changes only the lamp's optical nature; every option stays in
  unmistakable red / orange warning territory, so a clip always reads as a clip. It is independent of the
  peak-glass choice.
- **Peak marker**: the glyph the peak-hold marker draws: **Line** (baseline: a thin rule across the
  ladder), **Wedge** (the classic edge triangle), or **Diamond** (a micro-diamond on the edge). All three sit
  at the same level and convey the identical measurement.

![Peak display material, clip lamp and peak marker options](manual-figures/vekt-meters-options.png)

*Peak display material, clip lamp and peak marker options, each on the same frame.*

- **Meter emitter**: the illumination character of the L/R level cells: **Precision LED** (cells
  extinguish instantly, the tightest technical look) or **Phosphor (afterglow)** (baseline: a
  just-extinguished cell keeps a very dim residual glow that decays over a few hundred milliseconds, giving
  the meter optical memory of motion). Phosphor also leaves a faint, fast-fading ghost where the peak-hold
  marker just was, so a falling peak has motion memory (kept subliminal). Render-only; it never changes
  level, ballistics, or any reading. (Regardless of emitter, the ladder is animated at your monitor's refresh
  rate, so the moving edge is smooth in time; the fall rate itself is unchanged.)

![Precision LED and Phosphor emitters at the same moment](manual-figures/vekt-emitter.png)

*The same moment just after a peak: Precision LED cells go dark at once; Phosphor cells fade.*

- **Meter palette**: the color ramp the lit ladder cells draw in: **Classic** (baseline: the familiar
  green→yellow→amber→red), **Warm**, **Cool**, or **Colorblind-safe**. Every palette keeps the *same* level
  meaning at the *same* dB stops (safe → caution → close → full scale); only the hues change, so a
  re-colored meter never misrepresents a level and a clip always reads as a clip. Color only; it never
  moves a reading.
- **Meter bezel**: the structural metal of the tiny lip that frames each meter well (L / DR / R, one
  choice for all three): **Black Oxide** (baseline: the quietest near-black hardware), **Dark Nickel** (a
  crisper machined edge), **Champagne Alloy** (an extremely muted warm accent, never a gold border). It
  touches only the perimeter lip, never the LEDs or numbers.
- **Scale ticks**: the dB scale detail beside the numerals on the L/R ladders: **Minimal** (labeled
  numerals only) or **Calibrated** (baseline: the same numerals plus a low-contrast tick rail with 6 dB
  majors, 3 dB intermediates, and 1 dB minors near the top). A read-out preference; it can't move a value.
- **Segment density**: how finely the LED ladders (L / DR / R) quantize the same measured level into
  cells: **Standard** (baseline), **Fine** (smaller, more cells: a higher-resolution clinical read), or
  **Coarse** (taller, fewer cells: a chunky classic-hardware feel). Display resolution only; the measured
  value, peak markers, and scale numerals are unaffected.
- **Segment fill**: how the moving top edge of the lit ladder advances: **Stepped** (the leading LED snaps
  fully on or off as the level crosses it: a crisp discrete LED) or **Smooth** (baseline: the one cell
  straddling the edge fills in proportionally, so the leading LED glides in instead of clicking; most
  visible on Coarse density). Every cell below stays full-brightness; display only, no reading changes.

**TRIM FADER**

- **Fader handle**: the physical form of the TRIM fader cap: **Monolith** (baseline: a 3D-rendered machined
  head) or **Classic** (a concave finger-grip cap). A silhouette choice; it never affects the value. The
  rubber finishes exist only on Monolith, so choosing **Classic** while **Rubber** or **Rubber Light** is
  selected switches the fader material to **Dark Nickel**.
- **Fader material**: the finish of the TRIM fader cap, with **handle-dependent** choices: on **Classic**,
  the three metals **Dark Nickel** (baseline: dense and dark), **Aluminum** (a bright cap), or **Champagne
  Alloy** (a warm low-saturation look); on **Monolith**, those three plus two Monolith-only finishes,
  **Rubber** and **Rubber Light** (five in all; the two rubbers are listed only while the Monolith handle is
  selected). Composes freely with the handle and glass choices.

![The TRIM fader in each handle and material](manual-figures/vekt-fader-options.png)

*The TRIM fader in each handle and material.*

- **Fader bay shade**: the grayish-black of the **TRIM fader bay only** (its recessed face, the outer
  rim/cut, and the theme-tinted radius line; never the slot, cap, scale, or the meter enclosure): **Cool**
  (baseline: the established cool near-black), **Neutral**, **Graphite**, **Black**. Each step shifts the
  bay off its cool blue toward neutral gray and darker toward black.
- **Group elevation (fader bay)**: makes the TRIM fader bay read as a slightly **raised** group off the dark
  floor: **Off** (baseline), **Low**, **Med**, **High**. It adds a soft cast shadow and a brighter top edge
  (the face stays dark): barely-there dimensionality at the low stops, clearer at High.

**CHASSIS**

- **Chassis finish**: the surface of the faceplate itself (chassis only: never the meter faces, wells,
  glass, LEDs, fader, or buttons): **Cast Iron** (baseline: a worn, faintly-mottled dark cast iron),
  **Quartz (Veined)** (a deep black quartz with quiet crystalline veining), **Brushed Graphite** (a fine
  directional brushed steel), **Brushed Gunmetal** (a landscape-brushed gunmetal), **Brushed Onyx** (a
  vertically-brushed near-black metal), **Graphite Leather** (a neutral black leather), **Midnight Leather** (a
  cool blue-tinted leather) and **Forest Green Wood** (a deep forest-green painted wood). A
  whisper of texture, not a photograph.
- **Enclosure shade**: the same grayish-black shift as **Fader bay shade** (under TRIM FADER), for the **big
  meter enclosure** (the recessed bay behind the L / DR / R
  ladders): its face gradient, outer cut, shelf ledge, theme-tinted border line, and catchlight. Same four
  stops (**Cool** baseline, **Neutral**, **Graphite**, **Black**), independent of the fader-bay control.
- **Button tone**: the finish of the **RESET** and **SCALE** hardware buttons: **Matte Black** (baseline: the
  matte soft-touch key), **Machined Graphite** (a lighter brushed-metal key that steps up off the dark
  chassis, with an engraved label), or **Brass** (a warm satin/aged-brass key with an engraved warm-dark
  label). Buttons only; nothing else on the face changes.

- **Reset appearance to theme**: at the bottom of the Appearance submenu. Clears your changes for the current
  theme and snaps it back to its curated look (see "Your settings are remembered", below).

![Every Appearance submenu](manual-figures/vekt-appearance-submenus.png)

*Every Appearance submenu, shown on the Steel Industrial theme.*

### Meter behavior

![The behavior submenus](manual-figures/vekt-behavior-submenus.png)

*The behavior submenus at their defaults (ticked).*

- **Ballistics**: **Fast / Standard / Slow.** How quickly the ladders and peak-hold markers fall back after
  a peak (the rise is always instant). Fast falls about 1.8 times quicker than Standard, for catching
  transients; Slow falls at half the Standard rate, for a calmer, more readable ride. Vekt ships on **Fast**.
  On screen the ladder falls at 86.4 dB/s on Fast, 48 dB/s on Standard and 24 dB/s on Slow; the peak-hold marker falls more slowly, at 27, 15 and 7.5 dB/s respectively (see the ballistics chart below).- **RMS integration**: **300 ms (fast) / 600 ms (standard) / 1000 ms (slow).** How much the RMS reading is
  smoothed. Shorter reacts faster and shows more movement; longer gives a smoother, steadier "how loud does
  this feel" number. Vekt ships on **600 ms**.
- **True-peak quality**: **4x (Standard) / 8x (High).** How finely the true-peak (TP / dBTP)
  reconstruction is oversampled. Standard meets the BS.1770-4 requirement and is light on CPU; High spends a
  little more CPU for extra precision on very high-frequency content. Use High on a final master check.
  Vekt ships on **Standard**.

![RMS readout over time for each RMS integration setting](manual-figures/vekt-rms-window.png)

*Vekt's RMS readout as a full-scale tone starts and stops, at each RMS integration setting. A shorter window settles sooner (within 1 dB after 0.77 s, 1.23 s and 1.86 s) and moves more. Data: [vekt-rms-window.csv](manual-figures/vekt-rms-window.csv).*

### Peak / clip

- **Peak hold**: **Short / Standard / Long / Infinite.** How long a peak-hold marker stays put before it
  starts to fall: about 0.5 s, 1.2 s and 3 s respectively. **Infinite** never lets it fall: the marker parks
  at the peak until a full reset. Vekt ships on **Short**.
- **Clip threshold**: **0.0 / −0.1 / −0.3 dBFS.** The sample level at which the clip lamp trips. Set it a
  hair below 0 if you want to be warned *before* true full scale. Vekt ships on **0.0 dBFS**.
- **Clip latch**: **Latch until reset** (the lamp holds until you clear it; the default) or
  **Auto-clear (2 s)** (the lamp clears itself 2 seconds after the last over, even with playback stopped).

![Ladder fall for each Ballistics setting, and the peak-hold marker for each Peak hold setting](manual-figures/vekt-ballistics.png)

*What the face draws after a short full-scale burst, sampled from Vekt's own metering code. Top: the
ladder rises instantly, then falls at 86.4 dB/s (Fast), 48 dB/s (Standard) or 24 dB/s (Slow). Bottom: the
peak-hold marker stays put for about 0.5 s (Short), 1.2 s (Standard) or 3 s (Long), then falls at 27 dB/s on the default
Fast ballistics (15 dB/s on Standard, 7.5 dB/s on Slow). Curves end at −60 dBFS, the bottom of the STANDARD scale.
Data: [vekt-ballistics.csv](manual-figures/vekt-ballistics.csv).*

### Correlation

- **Smoothing**: **Off / Light / Heavy** (Light by default). How much the correlation read is settled
  (see §5).
- **Minimum-hold marker**: leave a witness mark at the worst correlation seen since reset (§5). Off by
  default.

### Meter tap

- **Pre-Trim (incoming)** or **Post-Trim (adjusted)**: meter the incoming signal, or the trim-adjusted
  output (the default). See §4.

### Reset

- **Clears everything** (the default: RESET wipes the peak readouts, true peaks, peak-hold markers, clip
  lamps, correlation minimum, and restarts the running measurements: DR, PLR, PSR and RMS; DR, PLR and PSR
  blank to `--` at once, even with playback stopped) or **Latched
  stats only** (RESET clears just the L/R PEAK readouts, the clip lamps, and the correlation minimum, and
  leaves DR, PLR, PSR, the true-peak readouts and the peak-hold markers running). See §8.

### Preferred DR

A faint, target-independent reference zone drawn on the DYNAMIC RANGE meter in a fixed subtle teal, marking
the dynamic-range window you like to hit. It never paints "good" or "bad"; it's just a quiet guide. It is
shown by default, at **8 to 14 dB**, in the **Zone** style. Your zone (shown or hidden, its range, and its
style) is remembered between sessions, however you set it. If a saved range is ever invalid (for example a
settings file edited by hand), Vekt corrects it to a valid zone rather than discarding it.

The options live in two places: the settings menu, and (as a shortcut) **right-click the DYNAMIC RANGE meter
itself** (Control-click on a Mac also works), which opens the same options at the pointer, right on the object
they govern.

- **Show region**: toggle the zone on or off.
- **Presets**: **6 to 10 dB** (loud), **8 to 14 dB** (balanced), **12 to 20 dB** (dynamic). Choosing a
  preset also turns the zone on. While the zone is shown, the preset that matches your range is ticked.
- **Custom…**: set an arbitrary LOW / HIGH pair in a small pop-up panel: type a value or use its − / +
  buttons (0 to 24 dB in 0.5 dB steps). The zone is always at least 1 dB wide, so LOW goes up to 23 dB and
  HIGH down to 1 dB, and moving one end past the other pushes the other end along with it. Each change applies
  immediately and turns the zone on; click anywhere outside the panel to close it. Custom… is ticked whenever the zone is shown with a range that is not one of the presets.
- **Drag on the meter**: with the region shown you can also grab it directly: drag its body to relocate it
  (the pointer becomes a hand), or grab its top or bottom edge to resize (the pointer becomes an up/down
  arrow), snapping to 0.5 dB and keeping at least 1 dB wide. While you hover
  the region or actively drag it, a faint teal bar appears at its top and bottom edges (the drag-to-resize
  handles) in **every** region style, and each end shows its exact dB on a small readout between the two DR
  columns, so you set the window by the number, not by eye. Both are gone again at rest.
- **Region style**: how the zone is drawn, all with the same teal reference tint:
  - **Zone (lit segments)** (default): drawn right in the DR columns' own cells: unlit cells inside the zone
    carry a faint teal ghost so the window is always visible, and they glow bright teal as the fill reaches
    them, so the meter reads "on target" directly.
  - **Center (channel gap)**: a flat translucent fill in the gap between the two DR columns, off the LEDs.
  - **Band**: a translucent fill over the range.
  - **Bracket (rail)**: bright teal strips running down both side rails over the range, flanking the LEDs.

![The four Preferred DR region styles](manual-figures/vekt-dr-styles.png)

*The four Preferred DR region styles on the same frame (zone 8 to 14 dB).*

When a region is shown, the **PLR and PSR readouts color themselves against it: green inside the window,
amber outside**, so the in / above / below verdict reads off the number too, not only the zone position
(each judged independently; with the region hidden they return to the normal readout color). This is color
only; the measured value never changes, and RMS and TP keep their own colors.

### The header and brand marks

The **VEKT** wordmark at the top of the face is rendered in 3D, and its finish is fixed: it never follows the
theme or the peak-glass color, so the brand always looks the same however you skin the meters. The same goes
for the **Alkaloid** emblem (top-right: an engraved house mark, which also opens the settings menu) and the
**Alkaloid Audio** signature engraved in the lower-left corner of the meter enclosure, both in neutral silver.
Only the *functional* surfaces take the theme's accent color: the DR readout and rails, and the TRIM
fader's scale. (The TRIM fader also sits in a subtly recessed instrument channel; purely a depth cue, nothing
to set.)

### The default look

Every option in this menu is user-selectable, but Vekt ships with a deliberate, lively, hardware-feeling
personality out of the box, so it reads as pro gear the moment you load it. The *behavior* out of the box is
**Fast** ballistics, a **Short** peak-hold, **600 ms** RMS integration, **4x (Standard)** true-peak quality, a
**0.0 dBFS** latching clip lamp, **Light** correlation smoothing, **Post-Trim** metering, and a RESET that
**clears everything**: a snappy, hardware-feeling meter from the start. The SCALE starts on **STANDARD**.

The *appearance* out of the box is whatever the current theme dresses it in. Vekt first opens on the **Steel
Industrial** theme: a brushed-gunmetal chassis, Champagne Alloy meter bezels, the Warm meter palette, a Diamond
peak marker, Machined Graphite buttons, a raised (High) fader bay with a Graphite fader-bay shade, and an
Aluminum Monolith fader. Other themes dress the instrument
differently (see Theme, above). Any option a theme doesn't choose for itself falls back to the baseline:
Cast Iron chassis, Line marker, Black Oxide bezel, Classic palette, Standard segment density, the Phosphor
emitter, Smooth segment fill, Calibrated scale ticks, an Incandescent clip lamp, Matte Black buttons, Ruby
glass, and a Dark Nickel Monolith fader.

None of it changes a reading; set it all to taste from the settings menu.

### Your settings are remembered

What you choose in the settings menu persists across sessions: close the plugin, reopen it, or load it in a new
project, and it comes back as you left it. Settings are a **global preference**, not saved per-project or
per-instance: a meter should look and behave the same in every instance and every DAW, so one place holds your
choices and every copy reads from it. (TRIM is the exception: it is a plugin parameter, so it is saved with
each project.) §13 lists where these files live and how to start over from factory settings.

The two kinds of setting are remembered a little differently:

- **Your theme and appearance are remembered per theme.** The theme you pick is remembered. Each theme ships
  with its own curated out-of-box look. When you change an appearance option (say, swap the peak glass or the
  chassis finish) while a theme is selected, that change is stored as *your override on top of that theme*,
  so switching to another theme shows its own look, and coming back to the first theme brings your override
  back intact. Nothing is lost by exploring other themes. If you want a theme back to its shipped look, choose
  **Reset appearance to theme** at the bottom of the Appearance submenu; it clears just that theme's overrides
  and snaps it back to its curated look (it never touches your other themes). None of this changes what a
  meter *means*: the level ramp, clip red, and correlation colors stay fixed no matter how you skin it.
- **Behavior is remembered globally.** The functional settings (ballistics, peak-hold time, clip threshold
  and latch mode, RMS integration, correlation smoothing and minimum-hold, true-peak quality, meter tap, and
  the reset scope) are single global values that apply on every theme, so your working feel follows you
  everywhere.
- **The SCALE mode is remembered.** Whichever scale you pick (by clicking the SCALE button or choosing from
  its menu) is saved the moment you change it, and Vekt reopens on it.
- **The Preferred DR zone is remembered.** Whether it is shown, its range, and its style are all saved,
  whether you set them in the settings menu, from the right-click menu on the DYNAMIC RANGE meter, or by
  dragging the zone directly on the meter.
- **Several windows stay in step.** When more than one Vekt window is open in the same host, a settings or
  theme change made in one updates the others immediately. A copy running in another plugin format or in the
  standalone app picks the change up the next time its window opens. Each window saves only what you changed
  in it, so one window never undoes changes made in another.

### The window

The Vekt window can be resized by dragging its bottom-right corner (in the standalone app, drag any window
edge). It always keeps the faceplate's proportions, so the instrument scales as a whole rather than
rearranging itself. It can be sized from about 300 to 1024 pixels wide, and it opens at its default size
(about 440 pixels wide) each time; the window size is not remembered.

---

## 8. RESET and SCALE

Two hardware buttons sit below the meter enclosure: **RESET** on the left, **SCALE** on the right.

- **RESET** clears the meter's latched readings so you can start a fresh measurement. With the default
  **Clears everything** scope it clears the L/R PEAK readouts, the true-peak (TP) readouts, the peak-hold
  markers, the clip lamps, and the correlation minimum, and restarts the running measurements (DR, PLR, PSR
  and RMS). It takes effect at once, even with playback stopped: DR, PLR and PSR blank to `--` straight away
  rather than waiting for audio. If you'd rather RESET clear only the latched statistics and leave the measurements building,
  switch the Reset scope to **Latched stats only** in the settings menu (§7): RESET then clears the L/R PEAK
  readouts, the clip lamps, and the correlation minimum, and leaves everything else running. Clicking a clip
  lamp directly clears both channels' clip lamps without a reset. The L/R PEAK readouts and clip lamps are
  held by the plugin, not the window, so closing and reopening the window never clears them: RESET (or, for the
  clip lamps only, a click on a lamp or its caption) is the only way, apart from the **Auto-clear (2 s)** clip
  latch, which lets a lamp go out 2 seconds after the last over even with playback stopped.
- **SCALE** changes the dB window the ladders are drawn in, to put more visual resolution where you're
  working. It is **view-only**: it changes what the eye reads, never the measurement. The button shows the
  current mode and lights up whenever you're off STANDARD. There are six modes, in two groups:
  - **STANDARD** (+6 … −60 dB): the everyday default. Like a hardware meter, the scale is not evenly
    spaced: the loud region from −30 to +6 dB gets about 70% of the ladder's height, where the detail matters.
  - **FOCUS** (+3 … −36 dB): zooms into the loud region for fine work near the top.
  - **LOW** (0 … −72 dB): expands the quiet tail for low-level detail.
  - **K-20 / K-14 / K-12**: Bob Katz's **K-System**: the same ladder, renumbered so that **"0" sits at your
    monitoring reference** (−20, −14, or −12 dBFS) with that much headroom left to real 0 dBFS. Both the
    scale numerals *and* the peak / RMS / TP readouts renumber to match (on K-20, a −18 dBFS peak reads
    **+2**), and a "0" reference line is drawn across the ladders. The dynamics readouts (DR, PLR, PSR) are
    ratios, so they never shift. Pick the K scale for the loudness reference you monitor against; leave it on
    STANDARD to read straight dBFS.

  Click the body of the SCALE button to cycle through all six modes (STANDARD, FOCUS, LOW, K-20, K-14, K-12,
  then back to STANDARD), or click the chevron at its right end to pick one from a menu (which lists the three
  dBFS windows, then the three K-System scales, each labeled with its reference, such as "K-20 (0 = -20 dBFS)"). Your choice is
  remembered, so Vekt reopens on the scale you last used.

![The left ladder in each SCALE mode, and the SCALE menu](manual-figures/vekt-scale-modes.png)

*The left ladder in each SCALE mode at the same moment, with the SCALE menu.*

---

## 9. Accuracy

Vekt is built so you can trust the number. Every reading is verified against the **published standard test
vectors** by an automated test that runs on every build, asserted to the reference values within each
standard's tolerance, not merely "looks right":

- **Loudness and K-weighting** (the engine behind PLR and PSR) to **ITU-R BS.1770-4** and
  **EBU R128 / Tech 3341**, and loudness range to **EBU Tech 3342**. Vekt displays neither LUFS nor loudness
  range; these tests prove the loudness measurement that PLR and PSR are built on.
- **True peak (dBTP)** to **ITU-R BS.1770-4 Annex 2 / BS.2217** (oversampled inter-sample reconstruction).
  A frequency-by-phase sweep of 384 points stays inside the EBU tolerance of +0.2 / −0.4 dBTP at every point.
- **RMS**: a full-scale sine reads −3.01 dBFS (mathematical RMS).
- **Dynamic Range (DR)** to the **TT / Pleasurize** definition.

The accuracy certificate lists **65 published test cases: 60 pass, 0 fail, 5 deferred**. Deferred cases are
not measured and are never counted as passes: one is a 5.0 surround case (out of scope for a stereo meter) and
four need EBU program recordings whose license forbids commercial use. On real program material, Vekt is also
cross-checked against libebur128, the reference open-source loudness implementation: integrated loudness and
loudness range agree to 0.000 LU, and true peak within 0.11 dB.

Readings are verified at every common sample rate (44.1, 48, 88.2, 96, 176.4 and 192 kHz) and stay within
tolerance at each. The meter is also guarded against pathological input (invalid samples, denormals, DC,
digital silence, very short buffers, a mid-stream sample-rate change), so none of it produces a stuck marker,
a broken correlation reading, or a crash. The full expected-versus-measured figures for every test case are
published in the Vekt accuracy certificate.

---

## 10. Glossary

- **dB (decibel)**: a logarithmic ratio between two levels. About +6 dB is a doubling of amplitude;
  +10 dB is heard as roughly twice as loud. Always relative to some reference.
- **dBFS (decibels full scale)**: level relative to the digital ceiling. 0 dBFS is the maximum; real
  signals sit below it at negative values. Above 0 dBFS, samples clip.
- **Full scale**: the loudest level a digital sample can represent before clipping; the 0 dBFS reference.
- **RMS (root-mean-square)**: an energy average of the signal over a short window. Tracks how loud
  material *feels* moment to moment, as opposed to its instantaneous peak. Vekt reads mathematical
  (sine-referenced) RMS, where a full-scale sine reads −3.01 dBFS. Some meters instead follow the AES-17 dBFS
  convention, which adds 3.01 dB so the same sine reads 0 dBFS; when comparing RMS figures between meters,
  check which convention each one uses.
- **Peak (sample peak)**: the highest instantaneous sample value. Governs headroom and clipping, but says
  little about perceived loudness.
- **Inter-sample peak**: an overshoot in the *reconstructed* analog waveform that rises between the
  samples, higher than any single sample. Invisible to a plain sample meter; caught by true peak.
- **dBTP (decibels true peak)**: the real peak of the reconstructed waveform, including inter-sample
  peaks. The number you keep under your delivery ceiling (commonly −1 dBTP).
- **LUFS (Loudness Units relative to Full Scale)**: the standardized, frequency-weighted, gated measure
  of perceived loudness (ITU-R BS.1770 / EBU R128). What streaming and broadcast normalize to. (Vekt uses it
  internally for PLR and PSR; it does not display a LUFS number.)
- **LU (Loudness Unit)**: the unit of loudness *difference*; 1 LU = 1 dB.
- **K-weighting**: the frequency filter applied before a LUFS measurement, approximating the ear's
  sensitivity so the reading tracks perceived loudness rather than raw energy.
- **Momentary / Short-term / Integrated**: the three LUFS time windows: about 400 ms (instantaneous),
  about 3 s (the current passage), and the whole program (the single delivery number).
- **Crest**: peak minus average level. The core of every "dynamics" reading: wide crest = punchy, narrow
  crest = dense/limited. Unchanged by turning the whole signal up or down.
- **PLR (Peak-to-Loudness Ratio)**: true peak minus overall (integrated) loudness. The whole program's
  dynamic headroom; higher reads punchier.
- **PSR (Peak-to-Short-term Ratio)**: true peak minus the current passage's loudness. How dynamic *this
  moment* is; it falls as a section is compressed or limited, so it's the live "am I over-compressing?"
  reading.
- **DR (Dynamic Range, TT / Pleasurize)**: a robust, repeatable crest measure of a program's dynamic
  contrast. The "DR8 / DR14" figure.
- **Correlation**: the phase relationship between left and right, from +1 (in phase / mono) through 0
  (wide stereo) to −1 (anti-phase, at risk of canceling in mono).
- **K-System (K-20 / K-14 / K-12)**: Bob Katz's metering scales, which renumber the meter so "0" sits at a
  chosen monitoring reference (−20 / −14 / −12 dBFS) with that much headroom to full scale. A display
  reference for calibrated monitoring, not a change to the measurement.

---

## 11. Controls at a glance

Everything on the face is operated with the mouse. Vekt has no keyboard shortcuts; the only modifier key is
**Shift**, for fine TRIM adjustment. A click on TRIM that doesn't change the level writes no automation, and a
right-click never moves or resets TRIM.

| Where | Do this | What happens |
|---|---|---|
| TRIM fader | Drag the cap | Sets the output gain (+12 to −60 dB); the cap moves from where you grabbed it, with no jump |
| TRIM fader | Click the empty track above or below the cap | Jumps the cap to that level |
| TRIM fader | Shift + drag the cap | Fine adjustment, relative to where you grabbed it |
| TRIM value readout (below the fader) | Drag up or down | Fine adjustment (up = louder) |
| TRIM fader or its readout | Double-click | Back to 0 dB (recorded as one automation move) |
| CLIP lamp or its CLIP caption (either channel) | Click | Clears both clip lamps |
| RESET button | Click | Clears the latched readings (what it clears is set by the Reset scope, §7) |
| SCALE button | Click the body | Steps to the next scale mode |
| SCALE button | Click the chevron at its right end | Opens the scale menu |
| Alkaloid emblem (top-right) | Click | Opens the settings menu |
| DYNAMIC RANGE meter | Right-click (or Control-click on a Mac) | Opens the Preferred DR menu (right-click does nothing anywhere else on the face) |
| Preferred DR zone (while shown) | Drag its body / drag its top or bottom edge | Moves the zone / resizes it |

**Hover tips.** Rest the pointer for about a second on any of these and a one-line explanation appears: the
**TRIM** label, the **RMS** and **TP** readouts, the **DYNAMIC RANGE** heading and meter, the **PLR** and
**PSR** readouts, either **CLIP** caption, and the correlation strip. (While the pointer is over the Preferred DR
zone, where you can drag it, the DR tip steps aside so it doesn't cover the numbers you are setting.)

---

## 12. Vekt in your DAW, and the standalone app

### In your DAW

- **Formats and channels.** Vekt is a VST3 or AU audio effect, listed in your plugin browser as **Vekt** by
  **Alkaloid Audio**. It runs on a mono track (mono in, mono out) or a stereo track (stereo in, stereo out);
  surround layouts are not supported.
- **No latency.** Vekt adds no latency and no tail, so it never shifts your timing.
- **One parameter.** TRIM ("Trim") is Vekt's only host parameter: it is automatable and saved with your
  project. Everything in the settings menu is a preference (§7): it is not saved in the project and cannot be
  automated. Vekt has no presets of its own, so a preset saved from your DAW's plugin header holds only TRIM.
- **Several instances.** Each copy of Vekt meters its own signal and has its own TRIM. Your theme and
  preferences are stored once for every copy. A settings or theme change made in one open Vekt window updates
  the other open Vekt windows in the same host immediately; a copy in another plugin format, or the standalone
  app, picks it up the next time its window opens. One window never undoes changes made in another.
- **Closing the window.** Vekt keeps measuring with its window closed: the L/R PEAK readouts, clip lamps, TP,
  DR, PLR and PSR all carry on, and they are all still there when you reopen the window, including any peak
  or clip that happened while it was closed. Only the live display starts fresh on reopening: the ladders, RMS,
  the peak-hold markers and the correlation minimum.
- **When playback stops.** The ladders fall away, correlation settles at +1, and the latched readouts
  (L/R PEAK, TP, clip lamps) hold. DR holds too: it pauses during exact digital silence, so stopping playback
  doesn't change it (§3). What the other readings do depends on your DAW. Many DAWs keep passing silence
  through plugins while stopped; Vekt treats that like any silence (RMS reads −∞, PSR returns to `--`). A DAW
  that stops sending audio altogether leaves RMS, PLR and PSR holding their last values until playback
  resumes.
- **Bypass.** While your DAW bypasses Vekt, the audio passes through untouched (TRIM is not applied) and the
  meters stop measuring.
- **Sample-rate and buffer-size changes.** Changing the sample rate starts every measurement over together:
  the L/R PEAK readouts, clip lamps, TP, DR, PLR and PSR all reset, so nothing measured at the old rate is shown
  next to readings at the new one. Changing only the buffer size (or anything else that restarts your DAW's
  audio engine at the same sample rate) keeps everything.

### The standalone app

The standalone app meters the input of your audio interface and passes it, with TRIM applied, to the
interface's output.

- **Unmute the input first.** To prevent a feedback loop, the app starts with its audio input muted, and a
  banner reads "Audio input is muted to avoid feedback loop". Until you click **Unmute Input**, the meters
  read silence. Once the input is unmuted you will hear it through your outputs, so use headphones or keep
  your monitors down if a microphone is live.
- **Options.** The **Options** button at the top of the window opens:
  - **Audio/MIDI Settings…**: choose the audio device, the input and output channels, the sample rate and
    the buffer size. The **Feedback Loop: Mute audio input** switch here is the same input mute as the
    banner.
  - **Save current state…** / **Load a saved state…**: save TRIM to a file, or restore it from one.
  - **Reset to default state**: returns TRIM to 0 dB.

  None of these touch your settings-menu preferences or theme.
- **Remembered between launches.** The app reopens with the same audio device setup, the same input-mute
  choice, and the same TRIM.

---

## 13. Where Vekt keeps your settings

Your preferences live in a small folder on your computer, shared by every copy of Vekt (VST3, AU and
standalone): **~/Library/Application Support/Alkaloid Audio/Vekt/** (the Library folder in your home folder). Its
**settings.txt** holds every settings-menu preference, the SCALE mode, the Preferred DR zone and your appearance
changes for each theme; **active.alkaloidtheme** holds the theme you chose. (The theme choice is saved the first time
you pick one from the Theme list; until then Vekt opens on Steel Industrial.) Your license file, **Vekt.license**, sits
in the same folder (§14). The standalone app keeps its audio device setup, input-mute choice and last TRIM
separately, in **~/Library/Application Support/**.

To return Vekt's preferences and theme to their out-of-box state, close every copy of Vekt (quit your DAW and
the standalone app), delete **settings.txt** and **active.alkaloidtheme** from that Vekt folder, and open Vekt again.
Leave **Vekt.license** where it is, or you will need to activate again. TRIM settings saved in your projects are not
affected.

---

## 14. Installing and activating

### System

Vekt runs on macOS 11 or later, on Apple silicon, as a VST3 or AU plugin or as a standalone app. It is tested in
REAPER (VST3); testing in other hosts is in progress.

### Where the files go

- **VST3:** **Library/Audio/Plug-Ins/VST3**
- **AU:** **Library/Audio/Plug-Ins/Components**
- **Standalone:** the Vekt app goes in **Applications**.

Either Library folder works. The one at the top level of your disk serves every user on the Mac; the one in your
home folder serves only you. In your DAW, Vekt is listed as **Vekt** by **Alkaloid Audio**, an audio effect for
mono or stereo tracks (§12). If it does not appear, rescan your plug-ins.

### Activating

Vekt activates offline with a license key file. There is no account, and the plugin needs no internet connection
to activate.

1. Your key file comes with your purchase email.
2. Open Vekt. Until it is unlocked, its window shows the unlock screen.
3. Drop the key file anywhere on the window, or press **Choose file…** and select it. Or copy the key text and
   press **Paste key**.

![The Vekt unlock screen](manual-figures/vekt-unlock.png)

*The unlock screen.*

One activation unlocks every copy of Vekt on that Mac, in every format: VST3, AU and the standalone app. The
license is stored in **~/Library/Application Support/Alkaloid Audio/Vekt/Vekt.license**, never in a project or
preset. (It sits beside your preferences in that folder; see §13.) Until Vekt is unlocked, audio passes through
untouched and nothing is metered.
