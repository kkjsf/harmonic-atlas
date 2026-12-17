# 🎵 Harmonic Atlas

Interactive music theory reference - scales, chords, guitar/mandolin/banjo/piano voicings (fingered, and playable from every diagram), composition tool with improvisation mode. Runs as an installable PWA (Progressive Web App) directly in the browser.

**Live app:** https://kkjsf.github.io/harmonic-atlas

---

## Feature overview

### Scale & chord panel

- Pick any **root note** and **scale** (major, minor, modes, jazz scales, etc.) from the top controls
- The **Circle of Fifths** highlights related keys and borrowed chords
- **Scale staff** — click the ♪ button to play the scale ascending; notes rendered on a music staff
- **Interval arcs** — toggle "Steps" to see interval distances between notes
- **Negative harmony** — toggle to mirror all chords through the tonal axis; per-note transformation arrows shown on hover; chord cards use distinct colors to indicate mirrored relationships

### Chord cards

Each scale degree shows a chord card with:
- Chord name, quality, and note names
- **▶ play button** (top-right corner, appears on hover) — strummed full chord
- **arp button** — ascending arpeggio playback
- Staff notation toggle
- **+ button** — adds the chord to the composition tool

### Chords tab (List · Tonnetz)

Two sub-tabs. **List** is the chord cards above. **Tonnetz** draws the key on the tone network (fifths to the right, major thirds up-right): major chords are triangles pointing up, minor ones pointing down, the scale's chords a ribbon with their numerals, other chords lines. Click a triangle to hear it and extend a path; P, L, R (buttons or keys, Backspace to undo) flip it over an edge, each button showing the voice that moves. The inspector adds two- and three-move neighbours, the negative mirror and the hexatonic / octatonic / LR cycles; the path plays back with smooth voice-leading and goes to the composition in one click. Layers: Key, Negative (the circle's switch, major scale only), Degrees. In 7ths mode the selected chord grows its 7th (rhombus, triangle and tail, line of four). On a computer, **Full screen** (next to the layers) opens the same Tonnetz over the whole window: the map with all the height and the progression strip under it, the selected chord, its moves and the cycles in a column on the right, the key, the scale and Triads / 7ths in the header; Escape closes it, and a link ending in `&f=1` reopens it. On a phone the Tonnetz fills the screen without scrolling: the map sits between the sub-tabs and the inspector sheet (above the bottom bar), Undo and Clear for the path are in its top-left corner, the layers in its top-right corner, the degree rail selects on the map, and nothing else is stacked under it (the circle of fifths stays in the menu).

### Guitar tab

Seven sub-tabs:

- **Basic** — chord diagrams for all scale-degree chords; root-as-bass priority; barre shapes shown with purple bar. Any tone the voicing omits is named under the diagram (e.g. `C · E · B · D (no5)`)
- **Arpeggios** — horizontal CAGED arpeggio shapes for 7th chords (E/A/D/G/C forms, 5-fret window). Every chord tone in the position, ascending; the root on the string the form is named after is ringed in gold
- **Scale** — the full fretboard plus CAGED positions
- **Shell** — three-note shell voicings
- **Drop 2 / Drop 3** — jazz voicings: all 4 inversions × 3 string sets; slash notation for inversion (e.g. Gmaj7/B)
- **Alt. Dom** — altered dominant voicings for every dominant chord in the current key (V7 + secondary dominants). Covers 12 chord types across 24 shapes: 7♭9, 7♯9, 7sus4♭9, 13♭9, 13♯9, 7♯11, 7♭13, 7♭9♭13, 7♭5♭9, 7♭5♯9, 7♯5♭9, 7♯5♯9. Moveable shapes rooted on the E, A or D string, every one voiced within a 4-fret span. The tab is greyed out when the current harmonisation has no dominant chords.

**Chord diagram navigation** — click any diagram to open it enlarged. Use ◀ ▶ buttons, swipe left/right, or arrow keys to step through all diagrams in the current view. The previous and next chord names are shown as context labels.

**Chord List view** — on wide screens (1125 px, which is 900 CSS px once the 1.25× root zoom is accounted for) degree sections are laid out in two columns for a more compact overview.

### Mandolin tab

- **Chords** — standard shapes, open strings allowed
- **Scale** — scale positions on the 4 courses
- **Chop** — closed grips for the chop technique. Two things make a grip chop: **no open
  strings** (the whole shape lifts off and damps at once, which is also what lets it slide to
  any root) and **weight on the bass side** (the G and D courses fretted high, where the bark
  comes from and what the pick aims at).
  - The **big chop** is the four-finger stretch, five frets wide, root on the D course:
    G is `7-5-2-3` (D G B G). Its sibling voicing for D is `7-4-5-2` (D F♯ D F♯ — no fifth
    at all).
  - The **small chop** brings the pinky home and damps the top course: G is `4-5-2-✕`,
    C is `5-2-3-✕`. Same idea, less reach, for faster changes and smaller hands.
  - Both are guaranteed a pill wherever they are in reach. Dots are labelled by interval, the
    row under the string names is a suggested fingering, and ✕ marks a damped course.
  - Other named shapes are descriptive: *E shape* (open E moved up), *G shape* (open G — and
    open A is the same shape), *D shape* (open D).

### Banjo tab

5-string banjo in open G (`g-D-G-B-D`). The 5th string is a fixed `g` drone whose nut sits at
fret 5, so its first fretted note is fret 6 — it is drawn as a short column with its own nut.

- **Chords** — open strings allowed, so first-position G, C and D land where you expect. The
  drone is shown open when `g` belongs to the chord, fretted when the grip reaches past fret 5,
  and crossed out when it clashes and should stay out of the roll.
- **Scale** — the four melody strings. The 5th string is left off the map: with its own nut it
  shares no fret grid with the others.
- **Moveable** — closed grips: *barre*, *F shape*, *D shape* and whatever else a chord needs.

### Piano tab

Each chord on a keyboard: the root key gold, the other chord tones violet, and two rows of
finger numbers under the keys - right hand, then left (1 = thumb … 5 = little finger).

- **One hand** - close position with every inversion on a pill (Root, 1st, 2nd, 3rd), fingered
  as chord charts print it: C = RH 1-3-5, LH 5-3-1; C/E = 1-2-5 / 5-3-1; C/G = 1-3-5 / 5-2-1;
  C7, Cmaj7, Dm7 = RH 1-2-3-5, LH 5-3-2-1 (checked against pianochord.org). Five notes or more
  do not fit one hand in close position: those chords are shown **rootless**, the four colour
  tones a jazz pianist keeps when the bass has the root - *A* from the third (G13 = B E F A),
  *B* from the seventh (F A B E).
- **Two hands** - left hand root between F2 and E3, alone or with the fifth, seventh, third or
  octave (one pill each); right hand the colour tones in close position around middle C. The
  fifth goes first when something has to, and an 11th never sits over a major third: an 11 chord
  drops the third, a 13 chord the 11th. What is left out is named under the keyboard.

Fingering follows the ergonomic model of Parncutt et al. (1997) - every pair of fingers has a
relaxed, a comfortable and a practical span, and a fingering pays per semitone outside them -
applied to every pair of notes of the chord, with the hand anchored on its outer fingers. One
change: index and middle relax over a major third in a chord (the published table is for
legato melody), which is what makes Dm7 1-2-3-5.

### Sound on every diagram

Every diagram card - guitar (all sub-tabs), mandolin, banjo, piano - and every zoomed diagram
has two buttons that play exactly the voicing drawn:

- **Strum** - a downstroke, low string to high (a banjo brush starts on the 5th-string drone).
  On piano the button is **Chord**: every key at once.
- **Arp** - one note at a time, low to high. Arpeggio shapes get a single **Play**, up and back
  down.

Guitar plays the acoustic samples, piano the Salamander grand, mandolin and banjo real
recordings from the [Philharmonia Orchestra sample library](https://philharmonia.co.uk/resources/sound-samples/)
(`samples/mandolin/`, `samples/banjo/`, one MP3 per MIDI note, served with the app). An
instrument's samples load when one of its diagrams first shows. Until they arrive, or offline on a
first visit, the strings are synthesised (extended Karplus-Strong: a noise burst in a delay line
one period long, a loss filter for brightness and decay, an allpass that tunes it within 2 cents,
doubled courses on mandolin).

The mandolin and banjo files are built by `tools/build_samples.mjs` from the Philharmonia takes
(fetched by `tools/fetch_philharmonia.py`): high-passed below the lowest string, cut 4 ms before
the attack, retuned to A = 440 (the takes were up to 30 cents off), levelled, faded out. The
Philharmonia licence allows any use in a work but not redistributing the samples as they are, which
is why the app ships these processed derivatives. The `tools/` folder is not part of the app.

The guitar, mandolin and banjo icons (view tabs and phone bottom bar) are
[Acoustic Guitars](https://thenounproject.com/icon/acoustic-guitars-644061/),
[Mandolin](https://thenounproject.com/icon/mandolin-644070/) and
[Banjo](https://thenounproject.com/icon/banjo-644064/) by
[nopixel](https://thenounproject.com/creator/nopixel/) from the Noun Project (CC BY 3.0),
recoloured with `currentColor` and turned 40°. They live once, as three `<symbol>`s at the top of
`<body>`, and each tab draws them with `<use>`.

### Closed-grip engine (mandolin Chop · banjo Moveable)

Both tabs run one search. A chop only speaks because the whole grip lifts off at once, so an
open string — which keeps ringing — is disqualifying; that constraint is also what makes the
shapes moveable. The search is exhaustive over which chord tone lands on which string and over
every per-string octave shift, then filters to what a hand can hold and what the chord needs.

- **Fingers** ≤ 4, one per maximal run of *adjacent* strings on the same fret. Non-adjacent
  strings sharing a fret cost a finger each (a barre cannot skip over a lower fret); a damped
  course breaks the run and costs none.
- **Banjo reach**: the fretted strings sit at most 3 frets apart, so the hand covers four frets
  (D7 = 0-2-1-4). Measured once the grip is on the neck, so open strings never count, and an
  open-position grip keeps its fretted notes at or below fret 5. A full four-fret reach is fine
  one finger per fret, index barring the lowest (C7 = 5-5-5-8); when a fret needs two separate
  fingers, or a finger other than the index has to barre, it ranks after a compact grip nearby
  (Ebm = 4-3-4-4, not 4-3-4-1). The 5th string is fretted only when the grip leaves a finger
  free. No bass-side bonus on banjo: a roll strikes every string alike.
- **Span** ≤ 5 on mandolin - the traditional chops stretch that far, and
  a four-fret cap silently deletes them. A five-fret stretch is allowed one way round only: the
  highest fret on the bass side, the lowest on the treble side, which is how the hand angles.
  It also has to sit at the 2nd fret or above, where the frets have closed up.
- **Damped courses**: mandolin only, top course only. Damping the G would throw away the bass
  weight the chop lives on.
- **Tones**: root, third (or sus tone) and any altered fifth/sixth/seventh must sound. The
  perfect fifth may be dropped — the documented D chop has none — but it costs points, so
  ordinary voicings still prefer the whole chord.
- **Ranking**: tight span, then doubling (root and fifth free, third penalised, seventh heavily),
  then bass-side weight. The grip shown first also pays for height, and a named chop hands its
  bonus back above the 5th fret — which is why G chops `7-5-2-3` but C chops `5-2-3-3` rather
  than `12-10-7-8`.

Verified across 37 scales × 5 keys × 3 views: 7650 grips, no open string on a closed tab, no
alien tone, no wrong-way stretch, nothing clipped off the diagram, none out of reach.

### Tuner (tuning-fork button, header)

A microphone tuner for guitar, mandolin, 5-string banjo, ukulele, or any note (Chromatic).

- **Presets**: guitar Standard, Drop D, Half step down, DADGAD, Open G, Open D; mandolin
  Standard, Cross A (AEAE), Cross G (GDGD); banjo Open G, Double C, G modal (Sawmill),
  Standard C, Open D; ukulele Standard (gCEA, re-entrant: the 4th string is G4, above the C),
  Low G, D tuning (aDF♯B), Baritone (DGBE).
- **Any string, any pitch**: ▲ ▼ move a string by a semitone (up to 7 from its preset), e.g. the
  banjo drone from G to A♭. A tuning that matches a preset takes its name; otherwise it is
  *Custom* with a *Reset* back to the preset. Saved in the browser.
- **Reading**: a needle over ±50 cents (green within 3), the gap in cents or semitones + cents,
  which way to turn the peg, the frequency heard and aimed at in Hz, and a ✓ on each string held
  in tune. *Auto* aims at the closest string; tapping a string locks it. A4 from 430 to 450 Hz.
- **Reference** plays the target pitch on the app's voices (the guitar for the ukulele); **Demo** runs a simulated string
  through the detector without a mic.
- **Under the hood**: `getUserMedia` with the call-audio filters off, YIN pitch detection with an
  octave check, ~30 readings a second. Needs HTTPS or localhost; the mic stops when the window
  closes.

### Jazz Resources Hub (saxophone button, header)

37 curated links across 9 categories, sourced from Jens Larsen, Jazz Guitar BE, Jazz Guitar Licks, and Matt Warnock Guitar:

- **Jazz Licks & Vocabulary** (4) — enclosures, chromatic approaches, arpeggios
- **Bebop** (5) — bebop scales (dominant, major, minor/Dorian), classic licks, Charlie Parker vocabulary
- **Chord Melody** (3) — arranging melody and harmony simultaneously
- **Walking Bass** (4) — bass lines with chord voicings, Joe Pass style
- **Improvisation Concepts** (3) — phrasing, target notes, jazz blues
- **Jazz Guitar Comping** (3) — voicings and rhythmic patterns
- **Learning Jazz Standards** (5) — memorization methods, repertoire guides, tune breakdowns
- **Bossa Nova** (5) — rhythm patterns, chord progressions, Blue Bossa, Girl from Ipanema
- **Gypsy Jazz** (5) — Django licks, Minor Swing, la pompe, rest-stroke picking

Features:
- **Search bar** — instant filtering with match highlighting across titles, descriptions, tags, and site names
- **Category TOC** — icon pills with resource counts, click to filter by category
- **Reading status** — mark each resource Unread / In progress / Done (saved in `localStorage`); cards open the article in a new tab
- **Domain badges** — each card shows source site and domain

### Composition tool (purple ♩ button, top-right)

Draft and save multi-chord compositions with full playback and improvisation support:

- **+ New** — creates a new composition (stored in `localStorage`)
- **+** on any chord card, or a Cadence Suggester chip, adds that chord to the active composition
- **Presets** (I–V–vi–IV, ii–V–I...) built from the current key; a preset replaces the chords
- Chord search bar — type to find any chord and add it
- **⇪ Share / ⇩ Import** — a composition as a text code, to move it to another device
- **♫ MusicXML** — import a Guitar Pro / MusicXML export (chords + exact groove + drum track)

**Per-chord controls:**
- **F / A** toggle — Full (strummed) or Arpeggio mode
- **Note value** dropdown (Whole / Half / Quarter / 8th / 16th) — controls strum rate (full) or arp step speed
- **Arp pattern** dropdown (↑ Up / ↓ Down / ↑↓ / ↓↑) — visible in arp mode
- **Beat count** (−/+) — duration of the chord in beats
- **◀ ▶** — reorder chords within the composition
- **≈** — chord substitution suggestions

**Global controls (All row):**
- **Full / Arp ↑ / Arp ↓ / Arp ↕** — set all chords to the same mode at once
- **Note value dropdown** — applies the selected speed to all chords immediately

**Playback:**
- **Play / Stop** — Transport-based playback (supports reliable loop + live updates)
- **BPM** input, **Loop** toggle
- **Strum** pattern selector (Straight / Folk / Rock / Ballad / Bossa / Waltz / Funk / Reggae)
- **Swing** selector (Straight / Light / Medium / Hard)
- **Drums** toggle + style selector (Auto / Rock / Funk / Jazz / Bossa / Waltz / Ballad / Reggae / HiHat / Click) — synthesized kick, snare, hi-hat, ride, clap via Web Audio API; Auto maps strum pattern to a matching drum style
- **Sound** selector - Piano (Salamander Grand), Guitar (real acoustic guitar samples, nbrosowsky),
  Mandolin or Banjo (the Philharmonia recordings; chords move into the instrument's register, an
  octave up on mandolin, and the octave-down bass doubling folds onto the chord's root)
- Live loop update — adding/removing/reordering chords takes effect at the next loop cycle (no need to stop)

**Compact view** toggle — collapses all cards to chord name + degree only; individual cards expand on tap.

**▶ Play tab** — for playing along in real time:
- Large chord name, its notes as pills, and the next chord
- **Play over it** — scale suggestions that contain every chord tone (Δ7 → Major, Lydian; dom7 → Mixolydian, Lydian Dominant; m7 → Dorian, Aeolian; ø7 → Locrian, Locrian ♮2...), with root / scale lists to override
- Fretboard of the chosen scale
- **Sequence** strip — click a chord to jump to it; **⟳ loop** repeats a chord or a span of chords
- Full-width fretboard when a phone is turned sideways

---

## On a phone

Below 700 px the page is laid out for the thumb:
- **Top bar** (sticky): ‹ key › to step the key a semitone, the scale (tap it, or the key, for the **Key & scale** sheet: the 12 keys, a filter, every scale with its notes in the current key), and the app icon, which opens the menu.
- Under it, a **degree rail** (I, ii, iii... with each chord) jumps to that degree and lights up the one on screen (in Chords › Tonnetz it selects the chord on the map).
- **Bottom bar**: Chords, Guitar, Mandolin, Banjo, Piano. The sub-tabs of each instrument are one row that scrolls sideways; chord diagrams show two per row.
- **Menu** (app icon): the circle of fifths on top (it leads to the full circle and its tools), then composer, tuner, compare scales, jazz resources, guide, technical details, and the history.
- The chord modes are one row of chips. Nothing on the main screen is smaller than 12 px, and the main buttons are at least 40 px high.

---

## Audio

| Sound | Engine |
|---|---|
| Piano | Tone.js Sampler → Salamander Grand Piano samples (CDN) |
| Guitar | Tone.js Sampler → nbrosowsky acoustic guitar samples (CDN, 37 notes) |
| Mandolin, Banjo | `compStringSampler(instr)` → the app's own Philharmonia samples (same `triggerAttackRelease` / `releaseAll` as a Tone.Sampler) |
| Drums | Raw Web Audio API synthesis (`_synthKick`, `_synthSnare`, `_synthHihat`, `_synthRide`, `_synthClap`) |
| Scale staff | `sampler.triggerAttackRelease`, one `setTimeout` per note |
| Chord card buttons | `sampler.triggerAttackRelease` directly |

---

## Developer setup

### What's in this folder

```
harmonic-atlas/
├── index.html          ← The entire app (HTML + CSS + JS, ~18 000 lines)
├── manifest.json       ← PWA config (name, icon, theme)
├── sw.js               ← Service worker (network-first HTML, cache-first own assets,
│                          stale-while-revalidate for Tone.js and the audio samples)
├── dev-server.js       ← Local dev server with live-reload
├── start.bat           ← Windows launcher (double-click)
├── samples/            ← Mandolin and banjo recordings (Philharmonia)
├── tests/              ← Engine tests: node tests/engine.test.js
└── icons/
    ├── icon-192.png
    ├── icon-512.png
    ├── apple-touch-icon.png
    └── favicon-32.png
```

### One-time setup

You only need **Node.js** installed — nothing else. Download it at https://nodejs.org (LTS).

### Daily workflow

**Windows:** double-click `start.bat`
**Mac/Linux:** run `node dev-server.js` in terminal

```
╔══════════════════════════════════════════╗
║   🎵  Harmonic Atlas — Dev Server         ║
╠══════════════════════════════════════════╣
║  PC:    http://localhost:3000             ║
║  Phone: http://192.168.1.42:3000          ║
╚══════════════════════════════════════════╝
```

The page auto-reloads every time `index.html` is saved.

### Deploying

Push to the `main` branch — GitHub Pages redeploys automatically in ~30 seconds.

```bash
git add index.html
git commit -m "your message"
git push
```

---

## Technical notes

### Architecture

- **Single-file app** — all CSS, JS, and HTML live in `index.html`. Intentional: easier to share and edit.
- **No JS framework** — vanilla JS only. External resources: Google Fonts (CSS) and Tone.js (audio, loaded from CDN).
- **Audio:** Tone.js 14.8.49 (CDN) + Salamander Grand Piano + nbrosowsky acoustic guitar samples + Philharmonia mandolin and banjo samples (served with the app)
- **Theme:** dark mode only
- **PWA:** `manifest.json` + `sw.js`. Service worker uses network-first for HTML navigation and cache-first for static assets.

### Audio subsystem

`initSampler()` creates a `Tone.Sampler` backed by Salamander mp3 files. `initGuitarSampler()` creates a second `Tone.Sampler` backed by nbrosowsky acoustic guitar mp3s (loaded lazily when Guitar sound is selected).

| Path | Engine |
|---|---|
| Chord card play/arp buttons | `addCardPlayBtn` → `playMidiNote` (piano) |
| Instrument diagram Strum / Chord / Arp | `attachSoundBars` → `voicingSound` → `playVoicing`: guitar sampler, piano sampler, `sampleNote` (mandolin and banjo recordings), or `pluckNote` (Karplus-Strong) |
| Scale staff playback | one `setTimeout` per note → sampler |
| Composition player | `Tone.Transport.schedule` → `activeSampler` (piano, guitar, mandolin or banjo) |
| Composition drums | Raw Web Audio API — `_synthKick`, `_synthSnare`, `_synthHihat`, `_synthRide`, `_synthClap` |

`Tone.start()` is called on first user interaction to satisfy browser autoplay policy. Composition playback uses `Tone.Transport` exclusively — this enables `Tone.Transport.cancel(0)` for a clean stop. A `_compPlayGen` counter guards stale callbacks after stop. A `compPendingRestart` flag triggers a seamless loop restart at the next cycle boundary when chords are modified during playback.

### Key functions

| Function | Purpose |
|---|---|
| `initSampler()` | Creates Tone.Sampler for piano, shows/hides loading indicator |
| `initGuitarSampler()` | Creates Tone.Sampler for acoustic guitar (lazy) |
| `midiToNoteName(midi)` | MIDI int → Tone note string (e.g. 60 → "C4") |
| `spreadChordOctaves(pcs)` | Voices pitch classes across octaves for smooth playback |
| `getStrumDurations(chDur, beats)` | Returns hit objects `{offset, dur, velocity, up, isFirst}` based on active strum + swing |
| `_arpIndex(s, n, pattern)` | Maps step index to voiced note index for a given arp pattern |
| `_synthKick / _synthSnare / _synthHihat / _synthRide / _synthClap` | Drum synthesis via Web Audio API |
| `compStartPlayback(id)` / `compStopPlayback()` | Composition Transport-based playback |
| `compRenderDetail(comp)` / `compRenderChordRow(comp)` | Composition UI rendering |
| `compLoad()` / `compSave()` / `compUpdate()` / `compCreate()` / `compDelete()` | localStorage CRUD for compositions |
| `getImprovSuggestions(chord)` | Quality-based scale suggestions for the improv overlay |
| `compMatchChords(pool, q)` | Chord search: the app's own symbols plus the usual spellings (Cmaj7, C-7, Cm7b5, A#7...) |
| `makeScaleFretboardSVG` | Full horizontal fretboard SVG |
| `findGripShapes(instr, ivArray)` / `getGrips(instr, rootPc, ivArray, opts)` | Closed-grip search: relative shapes (cached per interval set), then resolved to frets for one root. `allowOpen` switches between the banjo Chords tab and the closed tabs |
| `makeGripDiagram(instr, grip, rootPc, w, opts)` | Grip diagram for both instruments; draws the banjo drone as a short column with its nut at fret 5 |
| `gripFingering(frets)` / `gripFingerCount(off)` | Suggested 1–4 fingering, one number per barre group |
| `renderGripTab(instr, …)` | Shared renderer for mandolin Chop and banjo Moveable |
| `pianoOneHand(rootPc, iv)` / `pianoTwoHand(rootPc, iv)` | Piano voicings: close position + inversions or rootless A/B; left-hand bass + right-hand chord, one per left-hand pattern |
| `pianoFingering(midis, hand)` | Block-chord fingering (Parncutt span model, anchored on the outer fingers) |
| `makeKeyboardDiagram(opt, chord, w, labelMode)` / `renderPianoTab(…, hands)` | Keyboard SVG with RH and LH finger rows; the two Piano sub-tabs |
| `voicingSound(v)` / `playVoicing(snd, mode)` / `pluckBuffer(ctx, instr, midi)` | What a card plays (frets or keys to MIDI), how (strum, chord, arpeggio), and the plucked-string synthesis |
| `loadSampleSet(instr)` / `sampleNote(...)` / `warmVoice(instr)` | Mandolin and banjo recordings: load (when a diagram of the instrument first shows), play the nearest note at the right rate, warm an instrument's samples before its first click |
| `computeVoicingFromTemplate(rootPc, template)` | Derives guitar frets/pcs from a semitone-offset template; enforces ascending pitch per string and span ≤ 4 frets |
| `showDiagramModal(…, navList, navIdx)` | Zoom overlay with smooth in-place navigation (fade swap 80 ms, swipe, arrow keys, prev/next context labels) |
| `renderBrowse()` | Renders jazz resource hub cards with search filtering and category grouping |
| `tzDegreeChords(rootPc, scale, mode)` / `tzPlaceKey(chords, tonic)` / `renderTonnetz(...)` | Chords › Tonnetz: the List view's chords per degree, laid on the lattice (triangles grown by P/L/R, other chords as compact shapes), and the view (map, inspector, progression, phone sheet) |

### Composition data model

Each composition is a plain JS object stored as JSON in `localStorage` (key: `harmonic-compositions`):

```js
{
  id: "comp_<timestamp>",
  title: "My progression",
  bpm: 90,
  loop: false,
  drums: true,
  drumsStyle: "funk",      // "auto"|"rock"|"funk"|"jazz"|"bossa"|"waltz"|"ballad"|"reggae"|"hihat"|"click"
  sound: "piano",          // "piano" | "guitar" | "mandolin" | "banjo"
  strum: "Straight",       // strum pattern name
  swing: 0,                // 0=straight, 30=light, 55=medium, 75=hard
  text: "verse idea...",
  chords: [
    {
      name: "C", sym: "Δ7", roman: "IΔ7",
      pcs: [0, 4, 7, 11],   // pitch classes
      beats: 4,              // duration in beats
      noteVal: 4,            // 1=whole 2=half 4=quarter 8=eighth 16=sixteenth
      playMode: "full",      // "full" | "arp"
      arpPattern: "up"       // "up" | "down" | "updown" | "downup"
    }
  ]
}
```

### Service worker cache

Two caches:

- **`harmonic-atlas-<version>`** — the app shell. The name is derived from the `?v=` the page
  registers the worker with, so bumping `window.APP_VERSION` in `index.html` is the only edit a
  deploy needs: the version string, the visible timestamp and the cache name all follow from it.
  Old shell caches are dropped on activate.
- **`harmonic-atlas-runtime`** — Tone.js, the piano and guitar samples, and Google Fonts, served
  stale-while-revalidate, plus the app's own mandolin and banjo samples, served cache-first (a
  rebuilt set therefore bumps its `rev` in `SAMPLE_SETS`, which goes into the URLs). This is what makes the installed app work
  offline, and it deliberately survives a deploy so a version bump does not re-download every
  sample.

HTML is always fetched fresh (network-first). Assets are precached one at a time rather than with
`addAll`, which is atomic and would drop the whole shell if a single request failed.
