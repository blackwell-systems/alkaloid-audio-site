# Vekt Pro: User Manual

A loudness, dynamics and stereo analysis meter for mixing, mastering and delivery, from Alkaloid Audio.

---

## 1. What Vekt Pro is

Vekt Pro is a loudness, dynamics and stereo analysis meter for mixing, mastering and delivery, with a real **TRIM**
gain stage. It reads loudness in LUFS (momentary, short-term and integrated) and loudness range against a delivery
target with a ceiling, shows how your dynamics fit that target (Dynamics Fit), keeps a loudness history with a session
event timeline, and adds a goniometer with correlation and mid/side and a spectrum analyzer, all on one face. Its
loudness, true-peak and Dynamic Range readings come from the same measurement engine as Vekt (§11).

It is also finished like hardware, because a meter is on screen all session: the face is laid out like a piece of
studio gear, with six curated themes to dress it (§9).

The face has two parts:

- **The strip** (always visible, on the left): integrated loudness and Dynamics Fit, the delivery target, the
  meter bay with the TRIM fader, a six-reading loudness and dynamics matrix, and the transport buttons.
- **The analysis pane** (on the right, foldable): three views, **LOUDNESS**, **STEREO** and **SPECTRUM**. Fold it
  away when you only want the strip.

A Vekt Pro license unlocks both Vekt and Vekt Pro, so you can keep the compact Vekt meter bridge on your buses and
Vekt Pro on your master (§14).

If you are new to LUFS, true peak, PLR, PSR, DR and correlation, the free primer
[Understanding level, loudness and dynamics](https://alkaloidaudio.com/learn/level-loudness-dynamics/) explains them
from first principles. §10 of this manual adds the ideas only Vekt Pro shows: LU versus LUFS, gating, loudness range,
delivery targets, mid/side, the goniometer and the spectrum.

---

## 2. Quick start

Installing and activating Vekt Pro are covered in §14.

1. **Insert it on your master (or a bus).** With TRIM at 0 dB (the default) Vekt Pro does not change your audio.
2. **Check the target.** The **TARGET** strip shows the delivery target the readings are judged against. A new
   instance starts on **Generic Streaming** (−14 LUFS, ceiling −1.0 dBTP). Click the chevron at its right end to
   pick another target, or **None** to measure without one.
3. **Play the whole song (or section).** Read **INTEGRATED LOUDNESS** (top right of the strip) for the program's
   loudness, and **DYNAMICS FIT** (top left) for how its dynamics sit in the target's window. The matrix below the
   meter shows momentary and short-term loudness, loudness range, true peak, PLR and PSR.
4. **Watch it over time.** The **LOUDNESS** view draws momentary and short-term loudness over the last two minutes
   against the target line. Clips are marked on the timeline under the graph; hover the timeline to inspect any
   moment, click to pin it.
5. **Check the stereo image and the tonal balance** in the **STEREO** and **SPECTRUM** views.
6. **Start a fresh measurement with RESET.** Integrated loudness, loudness range, PLR, DR, the peak readouts, the
   history graph and the event timeline all accumulate from the last reset.

---

## 3. The face at a glance

![The Vekt Pro window with the analysis pane folded, showing only the strip. Top to bottom: the header with the UNITS chip; DYNAMICS FIT reading −7.5 LU DENSE beside INTEGRATED LOUDNESS at −14.0 LUFS; the TARGET strip set to Generic Streaming, −14.0 LUFS loudness and −1.0 dBTP ceiling; the meter bay with the TRIM fader, the L and R ladders with their L PEAK and R PEAK readouts, and the DYNAMIC RANGE meter between them; the matrix of MOMENTARY, SHORT TERM, LOUDNESS RANGE, TRUE PEAK, PLR and PSR; and the RESET, RUN, AUTO and SCALE buttons. The fold tab sits on the strip's right edge.](manual-figures/vektpro-strip.png)

From top to bottom, the strip holds:

1. **The header**: the METERING label, the VEKT wordmark, and the **UNITS** chip (LUFS or LU) at the right.
2. **The headline display**: **DYNAMICS FIT** on the left; **INTEGRATED LOUDNESS** on the right, with
   **MAX MOMENTARY** and **MAX SHORT TERM** under it (§4).
3. **The TARGET strip**: the selected target's name, its **LOUDNESS** and its **CEILING** (§5).
4. **The meter bay**: the TRIM fader, the L and R level ladders with their **L PEAK** / **R PEAK** readouts and
   clip lamps, and the adaptive center meter between them (§6).
5. **The matrix**: MOMENTARY, SHORT TERM and LOUDNESS RANGE on the left; TRUE PEAK, PLR and PSR on the right (§4).
6. **The transport row**: **RESET**, **RUN**, **AUTO** and the **SCALE** selector (§8).

The **fold tab** on the strip's right edge opens and closes the analysis pane (§7). With the pane open the window is
wide; folded, it is just the strip.

Hover over a reading for about a second and a one-line explanation appears. Tips are on TRIM, DYNAMICS FIT,
INTEGRATED LOUDNESS, MAX MOMENTARY, MAX SHORT TERM, the target's LOUDNESS and CEILING, MOMENTARY, SHORT TERM,
LOUDNESS RANGE, TRUE PEAK, PLR, PSR
and the DYNAMIC RANGE meter. (While the pointer is over the Preferred DR zone, where you can drag it, the DR tip
steps aside.)

---

## 4. Loudness and dynamics readouts

### INTEGRATED LOUDNESS

The loudness of the whole program since the last reset, in **LUFS**: K-weighted, and gated (blocks below
−70 LUFS are ignored, then blocks more than 10 LU below the average of what remains, so silence and quiet passages
do not drag the figure down; see §10). This is the number streaming platforms and broadcasters set their targets
against. It reads `--` until there is audio above the gate to measure, then settles as the program plays.

With the **UNITS** chip set to **LU** (§5), the same readout shows the integrated loudness **relative to the
target**, with a sign: `+2.0 LU` means 2 LU louder than the target, `−1.5 LU` means 1.5 LU quieter.

### MAX MOMENTARY and MAX SHORT TERM

Under INTEGRATED LOUDNESS, two readings hold the loudest moments since the last reset:

- **MAX MOMENTARY**: the highest momentary (400 ms) loudness. It is taken from every 5 ms update of the meter, so
  a single loud 400 ms passage is never missed. It reads `--` until the first full 400 ms has been measured; a loud
  sound shorter than that, right after RESET, cannot read higher than any full 400 ms of audio.
- **MAX SHORT TERM**: the highest short-term (3 second) loudness. It reads `--` until 3 seconds have been measured.

Both follow the **UNITS** chip like INTEGRATED LOUDNESS: in LU they show the maximum relative to the target, with a
sign. RESET clears them together with everything else (§8). They are the readings EBU Tech 3341 calls the maximum
momentary and maximum short-term loudness (its cases 13 and 10, §11).

### DYNAMICS FIT

DYNAMICS FIT answers a delivery question: **do my dynamics fit the window this target leaves?**

Every target defines a window: the distance between its **CEILING** (the highest true peak it allows) and its
**LOUDNESS**. For Generic Streaming (ceiling −1.0 dBTP, loudness −14 LUFS) that window is **13 LU**, shown under
the number as `vs 13.0 LU WINDOW`. DYNAMICS FIT compares your own crest with that window: your highest true peak
since the last reset (counted as 0 dBTP if it is above 0) minus your current short-term loudness, minus the
target's window. The result is in LU:

- **ALIGNED** (green): within ±0.5 LU of the window. Your peaks and your loudness sit where the target expects.
- **DENSE** (red): more than 0.5 LU below the window. The material is louder relative to its peaks than the target
  needs: more compressed or limited than the delivery calls for, and a loudness-normalizing platform will turn it
  down.
- **OPEN** (the theme's accent color): more than 0.5 LU above the window. The material has more peak-to-loudness
  room than the target window: more dynamic than the target needs.

A small ruler under the verdict runs from −6 to +6 LU (ticks every 3 LU, a green datum at 0) with a pointer at the
current value; beyond ±6 LU the pointer parks at the end.

DYNAMICS FIT needs a target and 3 seconds of audio (it uses short-term loudness). With **None** selected it shows a
dash and **NO TARGET**.

Because it uses the highest true peak *since the last reset*, one large early peak stays in the calculation until
you press RESET. For a clean read on one passage, press RESET and play just that passage.

### The matrix

Six readings sit in a recessed grid below the meter bay. They are always shown in absolute units (the UNITS chip
does not change them).

| Reading | Unit | What it is |
|---|---|---|
| **MOMENTARY** | LUFS | Loudness over the last 400 ms (K-weighted, ungated): the most reactive loudness reading. The meter updates it every 5 ms and the readout shows the highest value since the last refresh, so a short burst's peak is never missed. |
| **SHORT TERM** | LUFS | Loudness over the last 3 seconds. Reads `--` until 3 seconds of audio have been measured. |
| **LOUDNESS RANGE** | LU | How much the program's short-term loudness moves: the spread between the 10th and 95th percentiles of the gated short-term values (§10). Reads `--` until integrated loudness has a value. |
| **TRUE PEAK** | dBTP | The highest true peak of either channel since the last reset. Turns red above −1.0 dBTP. Shows −∞ at silence. |
| **PLR** | dB | Peak-to-Loudness Ratio: the highest true peak since the last reset minus the integrated loudness. The whole program's crest. |
| **PSR** | dB | Peak-to-Short-term Ratio: the recent true peak (held about 3 seconds, then falling at 6 dB per second) minus the short-term loudness. Falls as a passage is compressed or limited. |

Momentary and short-term loudness read `--` during digital silence. Loudness range, PLR and integrated loudness
accumulate from the last reset, however long the session runs.

The TRUE PEAK cell turns red above −1.0 dBTP whichever target is selected.

---

## 5. Targets and units

### The TARGET strip

The TARGET strip shows the selected target's name (right of the TARGET label), and below it the target's
**LOUDNESS** (LUFS) and **CEILING** (dBTP). With **None** selected, both fields show a dash.

- **Click the chevron** at the right end to open the target menu: each target is listed with its loudness and
  ceiling, and the current one is ticked.
- **Click anywhere else on the strip** to step to the next target in the list (after the last one it wraps round to
  **None**).

| Target | Loudness | Ceiling |
|---|---|---|
| None | (no target) | (no target) |
| Generic Streaming (default) | −14 LUFS | −1.0 dBTP |
| Apple Music | −16 LUFS | −1.0 dBTP |
| YouTube | −14 LUFS | −1.0 dBTP |
| EBU R128 | −23 LUFS | −1.0 dBTP |
| Club / CD | −9 LUFS | −0.3 dBTP |

These are starting points for common delivery situations, not any platform's official specification. Platforms
set and change their own specifications; check the current one for your delivery. The list is fixed: there is no
custom target.

What the target drives:

- **DYNAMICS FIT** and its `vs N LU WINDOW` caption (§4).
- The dashed **target line** on the loudness history graph, and the **fit ribbon** on the timeline (§7).
- **True-peak events** on the timeline: an event is logged when the true peak passes the target's ceiling (§7).
- The **target window notch** on the DYNAMIC RANGE meter (§6).
- The **LU** units option (below).
- **AUTO**, which levels towards the target loudness without pushing the true peak past the ceiling (§8).

The target itself never changes your audio.

### UNITS: LUFS or LU

The **UNITS** chip in the header opens a small menu:

- **LUFS**: absolute loudness (the default).
- **LU (relative to target)**: loudness relative to the selected target, where 0 is on target. Only available while
  a target is selected (it is grayed out with **None**).

LU affects the INTEGRATED LOUDNESS, MAX MOMENTARY and MAX SHORT TERM readouts, the history graph's vertical axis and
its RANGE caption, and the label on
the target line (which reads `0`). The matrix and DYNAMICS FIT stay as they are. With **None** selected, everything
reads in LUFS whichever option is chosen.

---

## 6. The meter bay

### TRIM

**TRIM is a real output gain**, not just a meter offset, exactly as on Vekt. It's the fader on the left of the meter
bay, and moving it actually moves your level. It runs from **+12 dB down to −60 dB**, linear in dB so the trim is
predictable, and its scale is numbered every 3 dB through the working range (+12 to −36 dB) and every 6 dB below
that. At the very bottom of its travel (−60 dB) TRIM mutes the output completely. Gain changes are smoothed, so
moving the fader never clicks.

- **Drag the cap** to set the level. Pressing the cap picks it up right where you pressed, so it never jumps on the
  click; clicking the empty track above or below the cap jumps the cap to that level. **Double-click** the fader to
  snap back to 0 dB. The scale ticks between 0 dB and the cap light up, so you can see at a glance how far from
  unity you are.
- **Fine adjust.** The value reads out to 0.1 dB in a lens below the fader, and that readout is a **fine-adjust
  handle** (the pointer changes to an up/down arrow over it): drag it up or down for precise nudges, and
  double-click it to reset to 0 dB just like the cap. You can also **hold Shift while dragging the cap** for the
  same fine resolution.
- **Hover tip.** Hover over the **TRIM** label at the top of the fader for about a second for a short reminder that
  TRIM changes the audio itself, not just the meter reading.
- **Right-click does nothing here.** A right-click (or Control-click) on the fader or its readout never moves TRIM,
  and a right double-click never resets it.
- **Automation and recall.** TRIM is a normal plugin parameter (named "Trim", −60 to +12 dB): your DAW can automate
  it (the fader follows the automation on screen), and its value is saved and recalled with your project. A click
  that doesn't change the level writes no automation, and a double-click back to 0 dB is recorded as a single
  automation move.

The meters always read the signal *after* TRIM, so what you see is what leaves the plugin. (Vekt's Pre-Trim meter
tap is not offered in Vekt Pro.)

### The L and R ladders

Two segmented ladders show the left and right sample peak level, on the dB scale chosen with **SCALE** (§8). The
color ramp runs green, yellow, amber, red towards full scale. Each ladder rises instantly and falls back at about
48 dB per second.

- **Peak-hold marker**: rides the edge of each ladder at the recent peak and falls back continuously at about
  15 dB per second (there is no hold time in Vekt Pro). Its glyph is set in the settings menu: **Line**, **Wedge**
  (the default) or **Diamond** (§9).
- **True-peak line**: a thin hairline across each ladder at that channel's highest true peak since the last reset.
  It turns red once the true peak passes −1 dBTP.
- **Clip lamp**: the lamp at the top of each ladder lights when a sample reaches 0 dBFS and **latches** until you
  clear it. Click either lamp to clear both, or press RESET. The lamp's look is set in the settings menu (§9).

### L PEAK and R PEAK

The window above each ladder shows that channel's **highest true peak since the last reset, in dBTP** (no unit is
printed). The figure only ever climbs; clear it with RESET. It is drawn in the same color as the other readouts,
turns amber from −3 to −1 dBTP, and red above −1 dBTP. At silence it reads −∞.

This differs from Vekt, whose L PEAK / R PEAK windows show the highest *sample* peak in dBFS. Vekt Pro shows the
per-channel *true* peak here, and the overall true peak in the matrix.

### The adaptive center meter

The meter between the two ladders follows the analysis view, so the bay always shows the reading that goes with what
you are looking at in the pane.

| Pane / view | Center heading | Headline | Columns | Foot label |
|---|---|---|---|---|
| Pane folded, or LOUDNESS | DYNAMIC RANGE | DR, e.g. `10.4` | L and R DR rails, 0 to 24 dB | DR |
| STEREO | MID / SIDE | side as a percentage of mid, e.g. `38% SIDE` | M and S level bars | M/S |
| SPECTRUM | SPECTRAL TILT | tilt, e.g. `−3.2 dB/oct` | LOW / MID / HIGH bars | L·M·H |

**DYNAMIC RANGE** (pane folded, or the LOUDNESS view). A headline number (for example `10.4`) over twin per-channel
rails on a dedicated 0 to 24 dB scale, numbered every 6 dB: the left rail is your left channel's DR, the right rail
your right, and the big number is their average. DR is the well-known **TT / Pleasurize** crest measurement: the
"DR8", "DR14" figure. A high DR means lots of light and shade; a low DR means the material is squashed and dense.
It is built to be stable: it measures in 3-second blocks and looks at the loudest portion of the program rather
than one stray transient. It needs about 6 seconds of audio before it reads (until then `--`), then settles as the
music plays. DR is cumulative: it describes everything Vekt Pro has heard since the last reset, quiet stretches
included, so for a clean figure on one song or section, press **RESET** and then play just that material. DR pauses
while the input is exact digital silence on both channels, which is what a stopped DAW sends, so stopping playback
leaves DR where it was; any real audio, however quiet, still counts.

- **Preferred DR zone.** The same reference zone as Vekt (default **8 to 14 dB**, drawn as lit segments), set from
  the settings menu (§9). With the zone shown you can also drag it directly on the meter: drag its body to move it,
  or its top or bottom edge to resize it (0.5 dB steps, at least 1 dB wide). Unlike Vekt, right-clicking the meter
  does not open a menu, and PLR / PSR are not colored against the zone.
- **Target window notch.** With a target selected, a faint dashed line with small arrowheads marks the target's
  window (ceiling minus loudness, e.g. 13 dB for Generic Streaming) on the DR scale, when that window falls between
  0.5 and 24 dB.

**MID / SIDE** (the STEREO view). Two bars show the level of the mid signal (M, what the two channels share) and the
side signal (S, what differs between them), on the same dB scale as the ladders, with the scale numbered beside them.
The headline is the side level as a percentage of the mid level, smoothed: 0% for mono material, and above 100% when
the side is stronger than the mid (it reads up to 250%).

**SPECTRAL TILT** (the SPECTRUM view). The headline is the slope, in dB per octave, of a straight line fitted through
the averaged spectrum (before the SLOPE display tilt is applied, §7): a one-number summary of how dark or bright the
material is. Below it, three horizontal bars show the energy in the LOW (below 250 Hz), MID (250 Hz to 4 kHz) and
HIGH (above 4 kHz) regions, each with a rounded number; a band below −54 dB reads `--`. These are balance indicators
to compare with each other, not calibrated band levels.

The MID / SIDE and SPECTRAL TILT readings update only while their view is showing.

---

## 7. The analysis pane

Open or close the pane with the **fold tab** on the strip's right edge. Choose a view with the **LOUDNESS**,
**STEREO** and **SPECTRUM** tabs at the top of the pane (the active tab is underlined). The stereo and spectrum
analyzers run only while their view is showing in the open pane, so a hidden view does no analysis.

### LOUDNESS: the history graph

![The Vekt Pro window with the analysis pane open on the LOUDNESS view: the strip on the left, and on the right the cyan short-term loudness trace and the faint gray momentary trace over the last two minutes against the dashed −14 LUFS target line, the event timeline with its fit ribbon under the graph, and the TIME, RANGE, GATE and EVENTS status row with the gear.](manual-figures/vektpro-loudness.png)

The graph draws loudness over time, newest at the right:

- **SHORT TERM (3 s)**: the bright cyan trace with a soft fill under it: the working loudness of each passage.
- **MOMENTARY (400 ms)**: a faint gray trace behind it: the fast, jumpy reading. Each point is the highest momentary value in its 1/30 s slice.
- **TARGET**: a dashed line at the target loudness, labeled at the right end with the target value (or `0` in LU
  units). Not drawn with **None**.

The vertical axis runs from **0 down to −30 LUFS**, with a gridline every 6 dB (in LU units, gridlines every 6 LU
from the target). Loudness above or below that range is drawn along the top or bottom edge. The traces break during
digital silence. The horizontal axis shows the last **1, 2 (the default) or 3 minutes**, chosen with the **window
button** at the top right of the pane (it reads `2 MINUTES`), with the time ago marked along the bottom (`−2:00` at
the left to `0:00` at the right). The graph holds up to 3 minutes of history; RESET clears it.

The history is recorded by the plugin itself, in audio time (one point for every 1/30 second of audio played), so
it keeps recording while the Vekt Pro window is closed: when you reopen the window, the last 3 minutes are drawn as
they happened.
It also keeps recording while RUN is off (the graph catches up when you resume). While your DAW's transport is stopped,
the history pauses rather than scrolling on, and carries on when playback starts again; the readings stay live (§13,
"When playback stops").

**The status row** under the graph shows:

- **TIME**: the window length.
- **RANGE**: the graph's vertical range (`0 to −30 LUFS`, or the equivalent in LU, e.g. `+14 to −16 LU` for a
  −14 LUFS target).
- **GATE**: the relative gate, `−10 LU`, with **ACTIVE** once integrated loudness is being measured, or **IDLE**
  before then.
- **EVENTS**: how many events are on the timeline (counting only the types you have chosen to show). Click it for
  the event list (below).
- **The gear**: the settings menu (§9).

### The session event timeline

Under the graph (and under the STEREO and SPECTRUM views too) runs a thin timeline aligned with the graph's time
axis. It has two layers:

- **The fit ribbon** (bottom): with a target selected, each moment is shaded by its DYNAMICS FIT verdict: green for
  ALIGNED, red for DENSE, the accent color for OPEN. A glance shows which passages sat on target.
- **The event band** (above it): a mark for each event Vekt Pro logs.

| Event | Mark | When it is logged |
|---|---|---|
| **Clip** | red square | a sample on either channel reaches full scale (logged from −0.03 dBFS); clips within 0.4 s of each other merge into one event |
| **True peak** | triangle, in the accent color, or red when more than 1 dB over the ceiling | the true peak passes the selected target's ceiling (needs a target) |
| **Correlation** | violet bar spanning the interval | correlation stays below zero for about 0.3 s; the interval ends once it stays above +0.05 for about 0.3 s |

When marks would overlap they stack vertically, and three or more coincident events become a single diamond. Marks
are placed at the moment they happened and are never nudged sideways.

Events older than the 3-minute history drop off the timeline and the list. Choose which event types are shown, or
clear them all, in the settings menu (§9).

### Inspecting a moment

- **Hover** the timeline: a cursor line rises through the view and a small box shows how long ago that moment was
  (`−1:24`), the DYNAMICS FIT at that moment (`FIT −1.2 LU DENSE`, with a target), and any events within about
  0.2 s (with an `N EVENTS` count when there are two or more).
- **Click** the timeline to **pin** the cursor there. A pinned cursor is drawn in the accent color with a small
  marker, its box reads `PINNED −1:24`, and it stays on that moment as the graph scrolls, until the moment scrolls
  off the left edge. Click elsewhere on the timeline to move the pin; click on the pinned cursor to release it.
- **The event list**: click **EVENTS** in the status row for a list of the events, newest first, each with how long
  ago it happened and its worst value, for example `−0:42  CLIP  −0.01 dBFS`. Click an entry to pin the cursor on
  it. With no events the list reads "no events recorded".

RESET clears the events and releases the pin.

### STEREO: goniometer and correlation

![The Vekt Pro window with the analysis pane on the STEREO view: the goniometer's cloud of green dots in a square scope marked L and R at the top corners, the CORRELATION reading and trough under it, and the MID / SIDE meter between the strip's L and R ladders.](manual-figures/vektpro-stereo.png)

**The goniometer** (the square scope) draws the most recent stereo samples (2048 of them, about 43 ms at 48 kHz) as a
cloud of dots, the newest bright green, fading as they age. The vertical axis is mid (left and right in phase); the
horizontal axis is side; the diagonals are the left and right channels (marked **L** and **R** in the top corners). A
mono signal draws a vertical line; a wide stereo signal spreads into a broad shape; an anti-phase signal lies along
the horizontal. The scope scales itself to the signal, so the shape fills the display over a wide range of levels:
read its shape, not its size.

**CORRELATION** (under the scope) shows the phase correlation between left and right, from −1 to +1, as a signed
value with two decimals over a precision trough with a sliding carriage (the same instrument as on Vekt). It turns red
below zero and shades from yellow at zero to green at +1. It is lightly smoothed. The Vekt manual explains how to read
it under [Correlation and stereo](https://alkaloidaudio.com/vekt/manual/#correlation-and-stereo).

The goniometer and the correlation reading update only while the STEREO view is showing. The center meter shows
**MID / SIDE** while it is (§6).

### SPECTRUM: the analyzer

![The Vekt Pro window with the analysis pane on the SPECTRUM view: the cyan live spectrum and the gray hold trace from 20 Hz to 20 kHz, the centroid marker at the top edge, the FFT, SMOOTH, SLOPE and AVG settings in the footer, and the SPECTRAL TILT meter with LOW, MID and HIGH bars between the strip's ladders.](manual-figures/vektpro-spectrum.png)

A real-time spectrum analyzer from **20 Hz to 20 kHz** (logarithmic frequency axis, labeled 20, 50, 100, 200, 500,
1k, 2k, 5k, 10k, 20k) and **+12 to −72 dB** (gridlines every 12 dB).

- **The live trace** (cyan, with a faint fill) is the averaged spectrum of both channels: at each frequency, the
  power average of left and right, so anti-phase content does not cancel out of the display.
- **The hold trace** (faint gray) holds each frequency's recent maximum and falls back at about 15 dB per second.
- **The centroid marker**: a small triangle at the top edge, labeled with its frequency, marks the spectral centroid
  (the energy-weighted average frequency): a quick "where is the weight" read.
- **Hover** over the plot for a cursor and a readout of the frequency and level at that point (the level includes the
  SLOPE tilt).

The footer shows the analyzer settings. Click a value to change it:

| Setting | Options (default in bold) | What it does |
|---|---|---|
| **FFT** | 2048 (fixed) | The analysis frame length, shown for reference. |
| **SMOOTH** | RAW, 1/12 OCT, **1/6 OCT**, 1/3 OCT | Averages each point over a band exactly that wide (1/12, 1/6 or 1/3 octave), from none (RAW) to the most (1/3 OCT), so the trace reads the tonal shape rather than every harmonic. At low frequencies the analyzer's resolution (FFT 2048) limits how fine the narrower settings can be. |
| **SLOPE** | 0.0, 3.0, **4.5**, 6.0 dB/oct | Tilts the display around 1 kHz so a balanced mix reads roughly flat (music falls off with frequency). The SPECTRAL TILT headline is measured before this tilt. |
| **AVG** | FAST, **MED**, SLOW | How much the live trace is averaged over time: FAST follows the music, SLOW shows the long-term balance. |

The analyzer is a visual aid for tonal balance, not a calibrated measurement (§11).

### Analyzing a file

Vekt Pro can measure an audio file without playing it. **Drop a file anywhere on the Vekt Pro window**, or choose
**Analyze file…** in the gear menu (§9). Vekt Pro reads it from disk, much faster than real time, and the whole
window then shows that file. The live meter keeps running underneath: close the file and you are back exactly where
you were.

- **What it reads:** WAV, AIFF and FLAC, plus the formats macOS can decode (for example MP3, AAC / M4A, ALAC). Mono
  and stereo files only. The file is measured at its own sample rate (never resampled) and at unity, as if TRIM were
  at 0 dB. A mono file is metered as Vekt Pro meters a mono track: the same signal on both channels.
- **The same meter:** the file goes through exactly the metering Vekt Pro uses for your session, so a file reads what
  Vekt Pro reads when the same file plays through it (at a 512-sample buffer, from a fresh start). For lossy formats
  the samples are whatever the macOS decoder produces, which your DAW's decoder may not match exactly.
- **While it runs:** the label at the top left reads **FILE:** and the file's name, with a thin progress line under
  it. Click **✕** (or **Cancel analysis** in the gear menu) to stop.
- **The file view:** the top-left label stays **FILE: <name>** with a **✕** that closes the file and returns to the
  live meter (**Close file** in the gear menu does the same). Hover the name for the file's length, sample rate and
  channels. Readings that are realtime on a live meter show whole-file values instead:

| Readout | For a file |
|---|---|
| INTEGRATED LOUDNESS, LRA, TRUE PEAK, L / R PEAK, PLR, DR | The whole file, exactly as at the end of playing it through. |
| MAX MOMENTARY, MAX SHORT TERM | The loudest 400 ms and 3 s of the file. |
| **LOUDEST 400 ms AT**, **LOUDEST 3 s AT** | Where in the file (minutes:seconds from the start) those two maxima occur. "--" for a file too short to fill the window. |
| **DYNAMICS FIT · FILE** | The file's Dynamics Fit: (the max true peak, capped at 0 dBTP, minus the integrated loudness) minus the target's window. It follows the TARGET you choose. |
| **PSR (MEDIAN)** | The file's typical PSR: the median while the music plays (moments within 10 LU of the integrated loudness), so intros, fades and gaps do not count. |
| L and R ladders | Each channel's maximum sample peak, with the clip lamp lit if it reached the clip level. |

- **LOUDNESS** shows the whole file from start to end (the window menu reads **WHOLE FILE**; times are from the start
  of the file), with its events on the timeline. Click the timeline to pin a moment, as in a session.
- **STEREO** shows the file's correlation, width and mid / side levels over the whole file, and a goniometer cloud of
  points taken evenly through it.
- **SPECTRUM** shows the file's long-term average spectrum (cyan) and each frequency's maximum (gray); SMOOTH and SLOPE
  apply as usual.
- **Export Loudness Report…** while a file is shown reports the file.
- RESET, RUN, AUTO and clicking the clip lamps belong to the live meter and do nothing while a file is shown. TRIM still
  moves your session's TRIM. A file is not saved with your project, and closing the Vekt Pro window closes it.

---

## 8. The transport row: RESET, RUN, AUTO and SCALE

The row at the bottom of the strip:

- **RESET** starts a fresh measurement. It clears the L/R PEAK readouts, the true peaks, the peak-hold markers, the
  clip lamps, the loudness measurements (momentary, short-term, integrated, loudness range, MAX MOMENTARY and MAX
  SHORT TERM), PLR, PSR, DR and
  DYNAMICS FIT, the history graph, the event timeline, and the pinned cursor. The readings that need time to build
  read `--` until enough new audio has been measured. (Vekt Pro's RESET always clears everything; there is no
  "latched stats only" option.)
- **RUN** (lit while running) pauses and resumes the display. While RUN is off, the readings, ladders, center meter,
  history graph and timeline hold still. Click RUN again to resume.
  Vekt Pro keeps measuring while RUN is off: when you resume, the readings, the graph and the timeline catch up,
  including what played while the display was paused. (The history records only while your DAW's transport runs, so
  stopped time adds nothing to it, whether RUN is on or off.)
- **AUTO** (its lamp lights when on; off by default) moves TRIM, which changes your audio: leave it off unless you
  want Vekt Pro to adjust your level towards the target.
  AUTO rides TRIM towards the target loudness, and its moves are written to your DAW as TRIM automation. How it
  behaves:
  - It works only while AUTO is on, RUN is on, a target is selected and the Vekt Pro window is open. Closing the
    window switches it off, and it is off again whenever the window opens.
  - It steers on **short-term loudness** (3 s), not on integrated loudness.
  - It moves slowly: about a 10-second response, never faster than 1 dB per second, within TRIM's −60 to +12 dB.
  - It starts a move when short-term loudness is more than 1 LU from the target and stops once it is within 0.25 LU.
    Each move is recorded as one automation gesture.
  - It holds still through silence and through passages more than 20 LU below the target (intros, breakdowns).
  - It never raises TRIM so far that the program's true peak would pass the target's ceiling (it keeps 0.1 dB in
    hand). It may still lower TRIM.
  - It pauses while you drag TRIM, and carries on from wherever you (or host automation) leave it.
- **SCALE** sets the dB window the L/R ladders are drawn in.
  It changes only the view, never a measurement.
  Click the body of the button to step through the scale modes, or the chevron at its right end for a menu:
  - **STANDARD** (+6 to −60 dB, the default): the loud region gets most of the height.
  - **FOCUS** (+3 to −36 dB): zooms into the loud region.
  - **LOW** (0 to −72 dB): expands the quiet tail.
  - **K-20 / K-14 / K-12**: Bob Katz's K-System scales, with the monitoring reference at −20, −14 or −12 dBFS.

  The button lights when you are off STANDARD. The MID / SIDE bars in the STEREO view use the same scale. The
  DYNAMIC RANGE meter keeps its own 0 to 24 dB scale.

---

## 9. Settings (the gear menu)

The settings menu opens from the **gear** at the right end of the LOUDNESS view's status row (open the analysis pane
and choose LOUDNESS to reach it). None of these settings change your audio.

- **Theme**: restyle the instrument. The list shows the six Vekt themes (Steel Industrial, Deep Ocean, Ultraviolet,
  Black & White, Cyber Jade Circuit, Art Deco); the current one is ticked. Vekt Pro first opens on **Steel Industrial**. A
  theme sets the instrument's colors and accent; the warning colors keep their meaning in every theme (the level
  ramp, clip red, the ALIGNED green and DENSE red of Dynamics Fit, and the correlation colors stay fixed).
- **FILE**
  - **Analyze file…**: choose an audio file to measure (or drop one on the window): §7, "Analyzing a file".
  - **Close file (back to live)** / **Cancel analysis**: shown while a file is open or being read.
- **EVENTS**
  - **Clip**: tick to show clip events on the timeline, in the event list and in the EVENTS count (on by default).
    Hiding them does not delete them.
  - **True Peak**: the same for true-peak events (on by default).
  - **Correlation**: the same for correlation events (on by default).
  - **Clear Events**: removes every event from the timeline and the list.
- **REPORT**
  - **Export Loudness Report…**: saves a one-page PDF of the session so far. A save dialog asks where; the report is
    made on your computer and nothing is uploaded. The page records the moment you choose the item, so the session
    can keep playing while the dialog is open.
  - **Also Save CSV**: tick to save a CSV file beside the PDF, with the same name (off by default). It holds the
    session details, every reading, the two verdicts, the events and the loudness history (one row per 1/30 s), one
    value per line under the columns `record, time_s, end_s, item, value, unit, note`.
  - **Dark Report**: tick for a dark page (the default is a light, print-friendly page). Vekt Pro remembers this
    choice, as it remembers the theme.

  The page shows:
  - the product and version, the date and time of the export, and the session length (audio played since the last
    RESET);
  - the target (its name, loudness and ceiling), with two verdicts, each with its rule printed beside it. **Loudness**
    passes when the integrated loudness is within ±1.0 LU of the target loudness. **True peak** passes when the
    maximum true peak is at or below the ceiling (−0.98 dBTP against a −1.0 dBTP ceiling fails; the page then prints
    the value to two decimals). With **None** selected, both read NO TARGET;
  - the readings as the face showed them, always in LUFS and dBTP whatever the UNITS and SCALE settings: integrated
    loudness, loudness range, MAX MOMENTARY, MAX SHORT TERM, DR, the maximum true peak overall and for L and R, PLR,
    and PSR (a reading at that moment). Everything else is measured since the last RESET. MAX MOMENTARY and MAX SHORT
    TERM print `--` (and are left blank in the CSV) until 400 ms and 3 s of audio have been measured;
  - the loudness history graph, as the face draws it: momentary and short-term loudness from 0 to −30 LUFS against
    the dashed target line, over the span Vekt Pro holds (up to 6 minutes; the caption states the span);
  - the event list (clips, true-peak overs and phase events, each with its time in the session and its worst value),
    with the types you have chosen to show, over the span the timeline holds (the caption states it). When there are
    more events than fit on the page, the rest are in the CSV.

  The target names on the page are generic: Streaming −14, Streaming −16, Broadcast (EBU R128) and Club / CD.

  **A report of a file.** Choose **Export Loudness Report…** while a file is shown (§7, "Analyzing a file") and the
  report covers that file instead of the session:
  - the readings cover the whole file: the Readings line and the note at the foot of the page name the file and its
    length, and the session length is the file's length;
  - PSR is the file's PSR (the median over the file, as the face shows it), labeled "median over the file";
  - the loudness history covers the whole file at full detail (one point per 1/30 s, however long the file), and the
    events are every event in the file, each at its time from the start of the file;
  - the verdicts and their rules are the same as for a session. The CSV adds a `file` row with the file's name.
- **CLIP LAMP**
  - **Lamp**: the character of the clip lamp: **Ruby** (the default), **Incandescent**, **Signal Red** or **White
    Hot**. Every option stays in red and orange warning territory.
  - **Peak marker**: the peak-hold glyph: **Line**, **Wedge** (the default) or **Diamond**.
- **PREFERRED DR**
  - **Show region**: show or hide the zone on the DYNAMIC RANGE meter (shown by default).
  - **6 - 10 dB (loud)**, **8 - 14 dB (balanced)** (the default), **12 - 20 dB (dynamic)**: presets; choosing one
    also shows the zone. The preset matching your range is ticked.
  - **Custom…**: set LOW and HIGH in a small pop-up (0 to 24 dB in 0.5 dB steps, at least 1 dB wide; moving one end
    past the other pushes it along). Ticked whenever the zone is shown with a range that is not a preset.
  - **Region style**: **Zone (lit segments)** (the default), **Center (channel gap)**, **Band** or **Bracket
    (rail)**. The Vekt manual shows each style under
    [Preferred DR](https://alkaloidaudio.com/vekt/manual/#s7-preferred-dr).

**Fixed behavior.** Vekt Pro does not have Vekt's behavior settings. Its meter behavior is fixed: the ladders fall
at about 48 dB per second and the peak-hold marker at about 15 dB per second with no hold time; the clip lamp trips at
0 dBFS and latches until cleared; true peak is measured with 4x oversampling; the meters read after TRIM; RESET clears
everything.

**What is remembered.** Your theme choice is remembered for every copy of Vekt Pro, in every format, and Vekt Pro
reopens on it. The **Dark Report** choice is remembered the same way. §13 lists what is saved with your project.

---

## 10. Concepts Vekt Pro adds

The free primer [Understanding level, loudness and dynamics](https://alkaloidaudio.com/learn/level-loudness-dynamics/)
covers decibels, dBFS, peak versus loudness, LUFS, true peak, crest, PLR, PSR, DR and correlation. These are the extra
ideas behind Vekt Pro's readings.

### LUFS and LU

**LUFS** (Loudness Units relative to Full Scale) is absolute loudness, as defined by ITU-R BS.1770 and used by EBU
R128 and the streaming platforms. **LU** is a loudness *difference*: 1 LU is 1 dB. A readout "in LU relative to
target" tells you directly how far you are from the target: 0 is on target, +2 is 2 LU too loud.

### Gating

Integrated loudness ignores silence and quiet passages so that it describes how loud the *music* is. It does this in
two steps: blocks quieter than −70 LUFS are ignored outright (the absolute gate), and then blocks more than 10 LU below
the average of what remains are ignored too (the relative gate, shown as GATE −10 LU in the status row).

### Loudness range (LRA)

LRA describes how much the loudness *moves* across a program, as opposed to how loud it is. Defined in EBU Tech
3342, it takes the short-term (3 s) loudness values across the program, ignores the quietest outliers (anything more
than 20 LU below their average, and anything below −70 LUFS), and reports the spread between the 10th and the 95th
percentile, in LU. A low LRA (a few LU) means a steady level throughout; a high LRA means quiet verses and loud
choruses, or a film mix with dialogue and action. It measures macro-dynamics, which is different from PLR, PSR and DR:
those measure the distance between peaks and loudness.

### Delivery targets and the ceiling

A delivery target is a loudness the platform or broadcaster normalizes to, plus a maximum true peak (the ceiling). A
platform measures your integrated loudness and turns the whole program up or down to meet its target; the ceiling
leaves headroom for the inter-sample overshoot a lossy codec can add. The distance from ceiling to target is the
dynamic **window** the target leaves you, and DYNAMICS FIT tells you how well your material fits it.

### Mid and side

Any stereo signal can be rewritten as **mid** (what the two channels have in common, L + R) and **side** (what differs,
L − R). Mono material is all mid; a wide reverb or a stereo-widened pad adds side. The side level as a percentage of
the mid level is a quick width reading.

### The goniometer

A goniometer (or vectorscope) plots each stereo sample as a point: mid vertically, side horizontally. Its shape shows
the stereo image at a glance: a thin vertical line is mono, a wide oval is a healthy stereo spread, and a shape leaning
towards the horizontal means a lot of anti-phase content that will cancel in mono.

### The spectrum, slope and tilt

A spectrum analyzer shows how the signal's energy is spread across frequency. Music naturally has more energy low than
high, so a raw spectrum slopes downward; the SLOPE setting tilts the display so that a typical balanced mix reads
roughly flat and departures stand out. SPECTRAL TILT measures that downward slope directly, in dB per octave: a more
negative tilt is darker, a less negative one brighter.

---

## 11. Accuracy

Vekt Pro's loudness (momentary, short-term, integrated and loudness range), true-peak, PLR, PSR and Dynamic Range
readings come from the same measurement engine as Vekt.

**Analysis views, not certified measurements:** the spectrum analyzer (its level scale, SPECTRAL TILT and the LOW /
MID / HIGH bars), the goniometer, the correlation and mid/side readings, DYNAMICS FIT and the history graph are views
computed from your audio to guide your ears. They are not part of any accuracy certificate.

---

## 12. Controls at a glance

Everything is operated with the mouse. The only modifier key is **Shift**, for fine TRIM adjustment.

| Where | Do this | What happens |
|---|---|---|
| TRIM fader | Drag the cap / click the empty track | Sets the output gain (+12 to −60 dB) |
| TRIM fader | Shift + drag the cap | Fine adjustment |
| TRIM value readout | Drag up or down | Fine adjustment (up = louder) |
| TRIM fader or readout | Double-click | Back to 0 dB |
| Clip lamp (either) | Click | Clears both clip lamps |
| UNITS chip (header) | Click | LUFS / LU menu |
| TARGET strip | Click the chevron | Target menu |
| TARGET strip | Click elsewhere on it | Steps to the next target |
| RESET | Click | Clears every measurement, the graph and the events |
| RUN | Click | Pauses / resumes the display |
| AUTO | Click | Turns automatic TRIM leveling on or off |
| SCALE | Click the body / the chevron | Next scale mode / scale menu |
| Fold tab (strip's right edge) | Click | Opens or folds the analysis pane |
| LOUDNESS / STEREO / SPECTRUM | Click | Switches the pane view |
| Window button (LOUDNESS) | Click | 1, 2 or 3 minute graph |
| EVENTS (LOUDNESS status row) | Click | Event list; click an entry to pin it |
| Gear (LOUDNESS status row) | Click | Settings menu |
| Timeline | Hover / click | Inspect a moment / pin or release the cursor |
| SMOOTH / SLOPE / AVG (SPECTRUM footer) | Click | Analyzer setting menu |
| Spectrum plot | Hover | Frequency and level readout |
| Preferred DR zone (while shown) | Drag its body / drag an edge | Moves / resizes the zone |

---

## 13. Vekt Pro in your DAW, and the standalone app

### Vekt and Vekt Pro together

A Vekt Pro license unlocks both plugins, so you can use them side by side: the compact Vekt meter bridge on your
buses, where you ride levels while you mix, and Vekt Pro on your master, where you check loudness against your
delivery target. Each copy of either plugin meters its own signal, with its own TRIM. The two are separate plugins:
Vekt Pro does not share Vekt's settings menu or its preferences.

### Formats and channels

Vekt Pro is a VST3 or AU audio effect, listed in your plugin browser as **Vekt Pro** by **Alkaloid Audio**. It runs on
a mono track (mono in, mono out; the one channel is metered as identical left and right) or a stereo track (stereo
in, stereo out); surround layouts are not supported. It adds no latency and no tail, so it never shifts your timing.

### What is saved with your project

Each copy of Vekt Pro saves two things in your project: **TRIM** and the selected **target**. Nothing in the settings
menu is saved in the project, and nothing but TRIM can be automated. Vekt Pro has no presets of its own, so a preset
saved from your DAW's plugin header holds only TRIM and the target.

### The window

The Vekt Pro window can be resized by dragging its bottom-right corner. It keeps the instrument's proportions, so the
face scales as a whole rather than rearranging itself, from 480 to 1400 pixels tall. Folding the analysis pane keeps
the height and narrows the window to the strip. The window opens at its default size (760 pixels tall) each time; the
window size is not remembered.

### Closing the window

Vekt Pro keeps measuring with its window closed: the L/R PEAK readouts, clip lamps, true peak, loudness readings,
loudness range, DR, PLR, PSR and DYNAMICS FIT carry on, and so do the loudness history and the event timeline. When
you reopen the window, the last 3 minutes of history and events are drawn as they happened. The ladders and the
peak-hold markers start fresh on reopening, and the STEREO and SPECTRUM views start from the moment they are shown.

### When playback stops, bypass, and sample-rate changes

- **When playback stops**, the latched readouts (L/R PEAK, TRUE PEAK, clip lamps) and DR hold. Many DAWs keep passing
  silence through plugins while stopped: Vekt Pro's readings treat that like any silence (momentary and short-term
  loudness read `--`).
  While your DAW's transport is stopped, the loudness history and the event timeline pause: the graph and the
  timeline hold still, then carry on from where they stopped when playback starts again, with no gap for the stopped
  time. The readings stay live the whole time, so you can still watch an input with the transport stopped. In a host
  that reports no transport, such as the standalone app, the history always runs; Vekt Pro also lets it run until your
  DAW first starts playback after Vekt Pro loads. A DAW that stops sending audio altogether leaves the readings holding
  too.
- **Bypass.** While your DAW bypasses Vekt Pro, the audio passes through untouched (TRIM is not applied) and nothing is
  measured.
- **Sample-rate and buffer-size changes.** Changing the sample rate starts every measurement over together, the
  history and events included, so nothing measured at the old rate is shown next to readings at the new one. Changing
  only the buffer size (or anything else that restarts your DAW's audio engine at the same sample rate) keeps
  everything.

### The standalone app

The standalone app meters the input of your audio interface and passes it, with TRIM applied, to the interface's
output.

- **Unmute the input first.** To prevent a feedback loop, the app starts with its audio input muted, and a banner reads
  "Audio input is muted to avoid feedback loop". Until you click **Unmute Input**, the meters read silence. Once the
  input is unmuted you will hear it through your outputs, so use headphones or keep your monitors down if a microphone
  is live.
- **Options.** The **Options** button at the top of the window opens **Audio/MIDI Settings…** (the audio device,
  channels, sample rate and buffer size; the **Feedback Loop: Mute audio input** switch here is the same input mute as
  the banner), **Save current state…** / **Load a saved state…** (TRIM and the target, to and from a file), and
  **Reset to default state** (TRIM back to 0 dB, the target back to Generic Streaming).

---

## 14. Installing and activating

### System

Vekt Pro runs on macOS 11 or later, on Apple silicon, as a VST3 or AU plugin or as a standalone app.

### Where the files go

- **VST3:** **Vekt Pro.vst3** goes in **Library/Audio/Plug-Ins/VST3**
- **AU:** **Vekt Pro.component** goes in **Library/Audio/Plug-Ins/Components**
- **Standalone:** the **Vekt Pro** app goes in **Applications**.

The Vekt Pro installer also installs Vekt, as a separate choice you can untick.

Either Library folder works. The one at the top level of your disk serves every user on the Mac; the one in your home
folder serves only you. In your DAW, Vekt Pro is listed as **Vekt Pro** by **Alkaloid Audio**. If it does not appear,
rescan your plug-ins.

### Activating

Vekt Pro activates offline with a license key file. There is no account to create.

1. Your key file comes with your purchase email.
2. Open Vekt Pro. Until it is unlocked, its window shows the unlock screen.
3. Drop the key file anywhere on the window, or press **Choose file…** and select it. Or copy the key text and press
   **Paste key**.

One activation unlocks every copy of Vekt Pro on that Mac, in every format. The license is stored in
**~/Library/Application Support/Alkaloid Audio/Vekt Pro/Vekt Pro.license**, never in a project or preset. Until Vekt Pro is
unlocked, audio passes through untouched (TRIM is not applied) and nothing is metered.

**One activation unlocks both.** Your Vekt Pro key file also unlocks Vekt, and you apply it only once, in either
plugin: each one also reads the other's license. Applied in Vekt Pro, it is stored in the file above; applied in Vekt,
it is stored in **~/Library/Application Support/Alkaloid Audio/Vekt/Vekt.license** (in place of any Vekt key stored there).
If the other plugin's window was already open, close and reopen it to pick the license up. A Vekt key file does not
unlock Vekt Pro.

Every purchase has a 30-day money-back guarantee.

---

## 15. Troubleshooting

**Vekt Pro shows the unlock screen after I applied my key.** Check that the file you applied is your Vekt Pro key: a
Vekt key unlocks Vekt only, and Vekt Pro then reads "That key is for a different Alkaloid Audio product." If you
activated in another
format or app that was open at the same time, close and reopen the Vekt Pro window and it picks the license up.

**Vekt still asks for a key after I bought Vekt Pro.** If Vekt's window was open when you activated, close and
reopen it. If it still asks, drop your Vekt Pro key file on Vekt's unlock screen (§14).

**A reading shows `--`.** It is waiting for enough audio: short-term loudness and DYNAMICS FIT need 3 seconds,
DR about 6 seconds, and integrated loudness, loudness range and PLR need audio above the gate. Momentary and
short-term loudness also read `--` during digital silence. DYNAMICS FIT shows a dash with **NO TARGET** while the
target is **None**.

**Integrated loudness, PLR or DR do not change when I play a new section.** They describe everything since the last
reset. Press **RESET**, then play just the material you want to measure.

**DYNAMICS FIT reads DENSE after one loud moment.** It uses the highest true peak since the last reset, so an early
peak stays in the calculation. Press **RESET** and play the passage again.

**The LU option in the UNITS menu is grayed out.** LU is relative to the target, so it needs one. Choose a target
other than **None**.

**The STEREO or SPECTRUM view, or the MID / SIDE and SPECTRAL TILT readings, look frozen.** They update only while
their view is showing in the open pane, and the display holds still while **RUN** is off.

**The settings gear is missing.** It sits in the LOUDNESS view's status row: open the analysis pane and choose
**LOUDNESS**.

**The display stopped moving.** Check that **RUN** is lit. With RUN off, everything on the face holds still.

**My mix got louder or quieter on its own.** Check TRIM, the one control on the face that changes your audio.
If the **AUTO** lamp is lit, Vekt Pro is riding TRIM towards the target (§8): switch AUTO off, then set TRIM where you
want it (double-click it for 0 dB).
TRIM is a plugin parameter, so automation in your DAW can move it too.

**Vekt Pro does not appear in my DAW.** Check that **Vekt Pro.vst3** or **Vekt Pro.component** is in one of the
folders in §14, then rescan your plug-ins. Vekt Pro is an audio effect for mono or stereo tracks; it does not load on
surround tracks or as an instrument.

**The standalone app shows no signal.** Its input starts muted: click **Unmute Input** in the banner, and check the
input device and channels under **Options**, **Audio/MIDI Settings…**.

**I want the theme back to its out-of-box state.** Quit every copy of Vekt Pro (your DAW and the standalone app),
delete **active.alkaloidtheme** from the **Vekt Pro** folder inside **~/Library/Application Support/Alkaloid Audio/** (the Library
folder in your home folder), and open Vekt Pro again: it opens on Steel Industrial. Leave **Vekt Pro.license** in that folder;
your license and the TRIM and target saved in your projects are not affected.

**The history graph stopped scrolling when I stopped playback.** That is by design: the history and the event
timeline pause while your DAW's transport is stopped and carry on when playback starts again. The readings keep
updating while stopped.
