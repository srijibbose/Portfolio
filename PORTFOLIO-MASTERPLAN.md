# WALK WITH ME — Master Plan

**A 3D, avatar-guided, scroll-driven portfolio for Srijib Bose**
Target: Awwwards Site of the Day → Site of the Month → FWA / CSSDA / GSAP Showcase

> Status: Creative direction + technical blueprint. Nothing built yet.
> **Effort goes into motion, light and timing — not into data fidelity. See §1 "Ground rule".**

---

## Table of contents

1. [The idea](#1-the-idea)
2. [The avatar — your host](#2-the-avatar--your-host)
3. [The world — one continuous path through eight years](#3-the-world--one-continuous-path-through-eight-years)
4. [Navigation — the time scrubber](#4-navigation--the-time-scrubber)
5. [Art direction — a colour arc across eight years](#5-art-direction--a-colour-arc-across-eight-years)
6. [Full scene-by-scene script](#6-full-scene-by-scene-script)
7. [The project expansion mechanic](#7-the-project-expansion-mechanic)
8. [Signature moments (the award beats)](#8-signature-moments-the-award-beats)
9. [Interaction language](#9-interaction-language)
10. [Sound & voice](#10-sound--voice)
11. [Technical architecture](#11-technical-architecture)
12. [Performance & accessibility budget](#12-performance--accessibility-budget)
13. [Asset pipeline (incl. how we actually build the avatar)](#13-asset-pipeline)
14. [WHAT I NEED FROM YOU](#14-what-i-need-from-you)
15. [Build roadmap](#15-build-roadmap)
16. [Awwwards strategy & scoring map](#16-awwwards-strategy--scoring-map)
17. [Reference gallery](#17-reference-gallery)
18. [Risk register](#18-risk-register)

---

## 1. The idea

### Ground rule — accuracy tiers

**This is a portfolio, not a paper.** Nobody scrolling it will cross-reference a voxel.
So effort is spent on *motion, light, timing and charm*, and everything else is allowed
to be an impression rather than a record. Three tiers, applied everywhere:

| Tier | What's in it | Rule |
|---|---|---|
| 🔒 **Verified** | Employers, dates, job titles, paper titles, DOIs, citation counts, any number printed on screen | Must be true. There are only about twenty of these facts and I already have all of them (Appendix C). Costs nothing to be right. |
| 🎨 **Representative** | The brain, the campus, the server room, the city, the avatar, the network diagrams, the segmentation regions | **Evocative, not accurate.** Built procedurally to *look* like the thing. No real datasets, no scans, no likeness. This is 90% of the site. |
| ✨ **Invented** | Ambient detail — passing lights, distant geometry, particle behaviour, the avatar's idle personality | Whatever looks best. Pure art direction. |

The practical consequence: **no dataset acquisition, no licensing review, no asset
sourcing, no likeness reference.** Almost everything is generated in code, which is
faster to build, cheaper to run, and easier to art-direct than real data ever would be.

---

A 3D version of you meets the visitor at the door, introduces himself, and then
**walks them through eight years of your life** — 2018 to now — one era at a time.

```
   2018 ──────── 2021 ──── 2022 ──────────────── 2026 ──────▶
    │             │         │                      │
   KIIT        VMware   Tata Digital          Electrolux
   B.Tech      intern    4 years                 now
                  ╲         ╱
                   ╲       ╱
                    RESEARCH
              (the thread running underneath it all)
```

It's not a metaphor. It's not abstract. **It's literally your story, told in order, by you.**
The visitor is being shown around by someone, and that someone is charming, and they stay
for the whole thing.

Why this beats every other structure we considered:

| | |
|---|---|
| **It's instantly legible** | Nobody is ever confused. It's a walk forward through time. Zero cognitive cost, which frees the whole budget for spectacle. |
| **The avatar is the hook** | An expressive 3D host who reacts, points, gets bored when you stop scrolling, and waves goodbye — done *well* — is rare, charming, and enormously shareable. This is the thing people will screen-record. |
| **Projects get real depth** | Click any project and it opens into its own detailed world. The tour is the spine; the projects are the substance. Solves "immersive vs. informative". |
| **It's warm** | You're not a metaphor or a system. You're a person showing someone around. That's the tone you asked for. |

**Working title:** `WALK WITH ME`
*(Alternatives: `EIGHT YEARS`, `THE LONG WAY`, or just `SRIJIB BOSE`.)*
**Domain:** `srijibbose.com` — fallbacks `srijib.dev`, `srijib.me`
**Meta description:** *Srijib Bose — engineer and researcher. Come for a walk; I'll show you what I've built.*

---

## 2. The avatar — your host

This is the heart of the site. It gets its own section because if the avatar is
mediocre, nothing else matters, and if the avatar is great, the site wins on charm alone.

### What he is — **a generic developer guy, and that's the point**

He is **not a likeness of you.** No selfie, no scan, no reference photos, no resemblance
required. He's a simple, casual, stylised young software developer — hoodie or tee,
jeans, sneakers, sensible hair, maybe glasses. The kind of character you'd recognise as
"a developer" in one frame and then stop thinking about.

This is a real advantage, not a compromise:

| | |
|---|---|
| **Nothing is blocked on you** | I can pick the model today and start building. No photo shoot, no approval loop, no "does this look like me" round-trip. |
| **No uncanny valley** | A stylised generic character can never be *slightly wrong*, which is exactly what makes avatars of real people unsettling. |
| **He's a narrator, not a portrait** | The visitor reads him as *a guide*. That's a friendlier relationship than being shown around by a replica of the site's owner. |
| **The real face lands harder** | §6 scene 5.3 is one actual photograph of you at the very end. It hits far harder after eight minutes with a stylised stand-in than after eight minutes with a lookalike. |

### How he gets built — free, and I'll just do it

```
  1. READY PLAYER ME          readyplayer.me — free, browser, presets only
     └─ pick a generic casual male preset, no photo involved
     └─ export .glb  (full-body, rigged, humanoid skeleton)
     └─ ships with ARKit blendshapes → lip-sync works later if you
        change your mind about voice-over

  2. MIXAMO                   mixamo.com — free
     └─ idle, walk, run, wave, point, sit, think, sleep, startle
     └─ rig is already compatible; retarget in Blender or at runtime

  3. CUSTOM SHADER            ← this is where all the effort goes
     └─ never render him with the default RPM PBR material
```

**I'll pick the preset and build it.** If you want a say — hoodie or shirt, glasses or
not, hair — tell me and I'll match it. Otherwise it's done and you never think about it.

**Step 3 is the whole game.** A Ready Player Me avatar rendered with its stock material
looks like a Ready Player Me avatar — slightly metaverse, slightly free. Rendered with a
bespoke material, it stops looking like an asset and starts looking art-directed.

The treatment: flat/toon-banded shading, a strong coloured rim light that picks up each
era's accent colour, no specular, and a faint particulate dissolve at the silhouette
edges. That last part is a *style* choice and a *mechanical* one — it lets him dissolve
into particles for transitions and reform, which gives us gorgeous, cheap scene changes.

**Generic mesh + excellent animation reads as charming. Custom mesh + stiff animation
reads as cheap.** So the budget — all of it — goes into the shader, the idle FSM and the
gaze, not into topology.

### What he does — the behaviour spec

This list is the single highest-value part of the whole document. Build all of it.

| Behaviour | Detail |
|---|---|
| **Greets** | Walks in, waves, speaks. Establishes tone in the first four seconds. |
| **Guides** | Present in almost every scene. Small in frame when the world is the subject; large when he's talking. |
| **Presents** | Gestures toward things as they assemble. Points at projects. Turns to look at what you're looking at. |
| **Watches the cursor** | Head and eyes track the pointer, with a natural delay and a limit — he won't crane his neck all the way round. Costs almost nothing, transforms the sense of presence. |
| **Reacts to scroll** | Scroll fast and he hurries to keep up. Scroll backwards and he walks backwards, slightly confused. Stop and he stops. |
| **Idles with personality** | **This is the detail that makes people share it.** Stop scrolling for 8s and he shifts weight. 20s — checks his phone. 45s — sits down on whatever's nearby. 90s — falls asleep standing up. Scroll again and he startles awake. |
| **Emotes** | A small library: proud, thinking, tired, amused, "this one's my favourite". Used sparingly and deliberately. |
| **Talks** | Typed subtitles in his own voice, revealed character by character in the serif. Voice-over deferred — the rig stays lip-sync ready. |
| **Says goodbye** | At the end he waves, and points at the contact links, and then goes back to waiting. |

### Voice — decided: no VO for now

So everything he says is **typed subtitles in the serif**, appearing line by line as he
"speaks", with a small character-by-character reveal and a soft mechanical tick. Still
charming, costs nothing, and it's fully accessible by default.

Because RPM ships ARKit blendshapes anyway, **the rig stays lip-sync ready.** If you
record voice-over in six months, we bake viseme tracks with Rhubarb and drop them in —
no remodelling, no re-rigging. The door stays open at zero cost.

Music: a single ambient bed per era, muted by default, toggle in the corner. We can add
that late — it doesn't block anything.

### Honest risk

A generic avatar is fine — a *lifeless* one isn't. The risk was never the mesh, it's
whether he moves like someone's home. **Mitigation is the shader and the animation.**
If he ever feels like stock, that's an animation problem, not a modelling problem. §18 R1.

---

## 3. The world — one continuous path through eight years

**One unbroken camera. No page loads. No cuts.** You travel forward along a path and the
eras arrive around you. Leaving KIIT, the campus doesn't cut to a server room — the trees
thin out, the light goes cold, and you're somewhere else. The avatar walks the whole way.

```mermaid
flowchart LR
    A(("HELLO<br/>the greeting")) --> E1["2018–2022<br/>KIIT<br/>B.Tech · projects"]
    E1 --> E2["2021<br/>VMWARE<br/>R&D internship"]
    E2 --> E3["2022–2026<br/>TATA DIGITAL<br/>4 years · 4 chapters"]
    E3 --> E4["2026 →<br/>ELECTROLUX<br/>now"]
    E1 -.->|"branch, enterable<br/>from anywhere"| R["RESEARCH<br/>brain tumour segmentation<br/>2 papers · 35 citations"]
    E3 -.-> R
    E4 --> F["THE END OF THE PATH<br/>contact · GitHub · résumé"]
    R -.->|returns you<br/>where you left| E3
```

**The research branch** is the one structural flourish. Research ran *alongside* your
degree and your job, not after it — so it shouldn't be a station on the line. Instead, at
two points the path visibly **forks**, and one fork rises away into somewhere darker and
stranger. The avatar stops, turns, and says *"actually — there's another thing I was doing
this whole time."* Take the fork and you get the brain world. It returns you exactly where
you left.

That fork is the most interesting five seconds in the site and it's also *true*.

---

## 4. Navigation — the time scrubber

The only persistent navigation is a **timeline**, because the site is a timeline.

```
  ┌───────────────────────────────────────────────────────────────┐
  │  2018        2021         2022                 2026      now  │
  │   ●───────────●────────────●────────────────────●─────────▶   │
  │  KIIT      VMware      Tata Digital        Electrolux         │
  │              ╲                                                │
  │               ○ research                                      │
  └───────────────────────────────────────────────────────────────┘
```

- Fixed to the bottom edge. Thin, quiet, always there.
- The dot moves as you scroll. The year counter ticks up. **Watching a year tick over
  while you scroll is a small, constant, satisfying feedback loop.**
- Hover a station → its name and a live thumbnail.
- Click a station → the camera *travels* there fast along the path rather than cutting.
  You see the journey compress. Much better than a jump.
- The research branch hangs below the line as a small offshoot node.

Persistent in the top corners: `SRIJIB BOSE` (left), and a compact rail (right), always
reachable, never in the way. **Confirmed live links:**

```
  GITHUB      github.com/srijibbose
  LINKEDIN    linkedin.com/in/srijib-bose-697889192
  SCHOLAR     scholar.google.com/citations?user=nCAe0IsAAAAJ
  RESEARCHGATE researchgate.net/profile/Srijib-Bose
  X           x.com/srijibbose
  RÉSUMÉ      /resume.pdf
  EMAIL       srijibbose@gmail.com
  SOUND       ⏻
```

Your GitHub is never more than one click away from any frame of the site.

---

## 5. Art direction — a colour arc across eight years

Each era gets its own complete palette, light and texture. Graded like a film.

```
  2018–22  KIIT           hazy gold, campus green, dusk        warm, nostalgic, young
  2021     VMware         cool steel blue, server-room cyan    clean, precise, cold
  2022–26  Tata Digital   night black, sodium amber, electric  huge, alive, electric
  ⟂        Research       deep indigo, bioluminescent cyan     strange, quiet, beautiful
  2026 →   Electrolux     Nordic white, pale wood, soft light  bright, calm, modern
  end      Now            sunset gold, open horizon            warm, hopeful
```

Warm nostalgia → cold precision → electric scale → strange depth → clean Nordic light →
sunset. That arc is why someone stays for eight minutes, and it's almost free once the
worlds exist.

*(The Nordic white for Electrolux is deliberate — they're Swedish, and Scandinavian
minimalism is both apt and a genuinely beautiful contrast after four years of night city.)*

### Global base

```
  --ink        #0A0908   warm near-black, never pure black
  --paper      #F4F1EC   warm off-white, never pure white
  --smoke      #8E8A85   secondary text
  --hairline   #1E1B19   rules, borders
```

### Era accents

```
KIIT        --gold     #E8B04B    --campus   #6E8F5C    --dusk    #C4703F
VMware      --steel    #5B8FB9    --coolant  #7FE3E8    --slate   #2A3540
Tata        --sodium   #FFB65C    --electric #7FB3FF    --alarm   #FF4A4A
Research    --neuron   #9FE8FF    --deep     #0A0E2A    --ember   #FF7A4D
Electrolux  --nordic   #F7F5F2    --birch    #D9C7AE    --ice     #A8C4CE
Now         --sunset   #F0A868    --horizon  #E8DCC8
```

### Typography

| Role | Suggestion | Free fallback |
|---|---|---|
| Display | A warm wide grotesk — *PP Neue Montreal*, *Right Grotesk*, *Söhne Breit* | *Inter Display* |
| Body | Same family, regular | *Inter* |
| **The avatar's voice** | A serif — *GT Sectra*, *PP Editorial New* | *Instrument Serif* |
| Data, labels, years | Tight mono — *Berkeley Mono*, *JetBrains Mono* | *Geist Mono* |
| Indic (the end) | *Noto Serif Bengali*, *Noto Serif Devanagari* | same |

**Everything the avatar says is set in the serif.** Everything the *site* says is set in
the sans. Two voices, visually distinct, consistently. Small idea, huge coherence payoff.

### Motion

- Weighted easing, long durations (0.9–1.6s). Nothing snappy or bouncy.
- The camera drifts even at rest — stillness reads as broken.
- Things arrive out of the dark or assemble from particles. They don't fade in.
- Film grain, gentle depth of field, a touch of chromatic aberration on every frame, so
  DOM and WebGL share one skin.

---

## 6. Full scene-by-scene script

---

### 0 · HELLO

**Loading.** Darkness. A single distant light that grows as assets stream — that's the
progress bar and the only one. Low warm room tone fades up.

**The greeting.** The light resolves. The avatar walks in from the side, stops, looks
directly at the camera, and waves.

```
              ╭────────────────────────────────╮
              │                                │
              │            [ 3D you ]          │
              │              👋                 │
              │                                │
              ╰────────────────────────────────╯

                "Hi — I'm Srijib.

                 I build backend systems, and I do research
                 on medical imaging. Those sound unrelated.
                 They're really not.

                 Come on, I'll show you."

                        [ ⏎  let's go ]
```

He turns and starts walking. The path lights up ahead of him. **The camera follows.**
Scroll now drives his walk.

Two things this achieves in eight seconds: the visitor knows exactly what to do, and they
have already met a person rather than a website.

*(For recruiters in a hurry: `SRIJIB BOSE` and the whole social rail are on screen from
frame one, and a `skip the tour →` link sits quietly under the CTA.)*

---

### 1 · 2018–2022 · **KIIT, BHUBANESWAR**

**Look:** Hazy golden campus light. Green, warm, slightly nostalgic — as though remembered
rather than recorded. Low-poly trees, a suggestion of buildings, dust in the sun.

**1.1 — Arrival.** The path becomes a campus walkway. The year ticks `2018` on the
timeline. Avatar:

> "This is where it started. Four years, a lot of coffee,
>  and a CGPA I'm still slightly smug about."

`CGPA 9.59` appears — as an object in the world catching the light, not a stat card.

**1.2 — THE COMMIT WALL.** *(This replaces the generic "floating projects" idea. I read
your GitHub and found something much better.)*

Your repos don't tell the story of four polished college projects. They tell a **far more
interesting and completely honest story**, and it's all in public timestamps:

```
  Oct 12 2019   hello-world .................... your first repo ever
  Oct 13 2019   Boston-House-Price-Prediction .. your first ML notebook

  Jun 14 2021   Ensemble-Model ................. "Dataset - BraTs 2017"
                                                 ↑ this became a published paper

  Jun 20 2021   sfg-di
  Jun 20 2021   sfg-pet-clinic
  Jun 21 2021   sfgpetcclinic
  Jun 21 2021   sfg-pet-clinicfinal            ← NINE Spring tutorial repos
  Jun 21 2021   spring5jokesapp                  in EIGHT DAYS
  Jun 21 2021   Spring-Demo-Project
  Jun 21 2021   testsfg
  Jun 25 2021   sfg-pet-clinic-1
  Jun 28 2021   spring5-recipe-app

  ── June 2021: you started at VMware. Working in Java and Spring. ──
```

So instead of four fake trophy objects, the KIIT era's centrepiece is a **wall of your
actual commits**, rendered in 3D as a physical structure the avatar walks past — like a
core sample, or strata in rock. Real dates, real repo names, real gaps.

And the avatar tells the truth about it:

> "Second year, I pushed a hello-world and a house-price notebook.
>  Final year, I trained a tumour segmentation model that got published.
>
>  And in between — see this bit? Nine Spring tutorial repos in eight days.
>  That's June 2021. That's me panic-learning Spring the same month
>  I started at VMware.
>
>  They're still up there. I've never deleted them."

**Why this is the best idea in the document:**

| | |
|---|---|
| **It's provably true** | Every timestamp is public. Anyone can verify it in one click. |
| **It's the most human thing on the site** | Everyone has panic-learned a framework. Nobody admits it. |
| **It solves the empty-section problem honestly** | You don't have four impressive college projects. Pretending you do would be the weakest part of the site. This is stronger *because* it's modest. |
| **It's technically cheap** | Procedurally generated from the GitHub API. No modelling. |
| **It sets up everything after it** | Establishes the arc: hello-world → published research → production systems → a service with architecture docs and CI. Five years, visible. |

**1.2b — The three real ones.** Three genuine objects lift out of the wall and become
clickable (§7): `Boston-House-Price-Prediction` (2019), `Ensemble-Model` (2021 — the
research), and `spring5-recipe-app` (2021 — the one non-tutorial Spring build).

The avatar gestures at them: *"Have a poke around. I'll wait."*
And he genuinely will — this is where his idle animations get their first showing.

**1.3 — Onward.** The avatar walks on. The campus thins. Light cools. Somewhere ahead,
something rectangular and blue is humming.

---

### 2 · 2021 · **VMWARE** *(R&D internship)*

**Look:** Cool steel blue. Clean, precise, corporate-tech-done-beautifully. Server room
without the cliché — think a vast, orderly, softly-lit space with cyan indicator lights
receding into the distance.

**2.1 — Arrival.** Avatar:

> "Six months at VMware. First time I saw what 'enterprise scale'
>  actually means. It's mostly about knowing what you own."

**2.2 — The discovery.** The space is dark. Then the **discovery service you built** runs
— and the racks light up one by one, then in cascades, revealing that the room is far
bigger than it looked. VCF, vSphere, vSAN, NSX-T label themselves as they're found.

> "You can't back up what you don't know you have.
>  So the first thing I built wasn't the backup. It was the map."

**2.3 — Backup and restore.** A section goes dark — failure. Then the site does something
it never does again: **scroll runs time backwards.** The lights come back in reverse
order. The damage un-happens. Sound plays in reverse. Then forward again, intact.

Short era, one strong idea, and its impact comes precisely from breaking the site's own
rule exactly once.

**2.4 — Project card.** `Backup & Restore Discovery Service` — clickable, expands (§7).

---

### 3 · 2022–2026 · **TATA DIGITAL** *(the big one)*

Four years. This is the largest section and it needs internal structure or it'll sag.
Four sub-chapters, each with its own beat, all inside one continuous night city.

**Look:** Night from altitude. Black ground, sodium amber and electric blue, deep
atmospheric haze. Enormous and alive. India at night from a plane window.

**3.0 — Arrival.** The path rises. The city opens up below. Avatar, quieter:

> "Then four years here. A hundred million people used the things
>  my teams built, and not one of them ever knew we existed.
>  That's the job, honestly. That's the whole job."

---

#### 3.1 — **SSO & IDENTITY** *(2022–2023, Digital Engineer)*

Camera descends toward one lit window. Inside: intimate, warm, quiet after the vastness.

A figure of soft light with no features. Avatar:

> "Before we know who you are, you're still allowed to be here.
>  That's the anonymous journey. I built it."

The figure walks through a series of doorways — `consumer-service`,
`user-consent-service`, `admin-console`, `session` — gaining definition at each.

**The interactive beat.** One door won't open until the visitor answers:

```
        ┌────────────────────────────────────┐
        │           Are you real?            │
        │                                    │
        │        ( hold to answer )          │
        │              ◯                     │
        └────────────────────────────────────┘
```

Hold to confirm. As the ring fills, faint marks trace the air around it — the *actual*
signals a bot detector reads, drawn live from their real pointer: movement entropy,
dwell variance, event cadence. Then the door opens and the avatar grins:

> "I built the thing that asks that. Centralised, for the whole company."

Projects here: `Anonymous Journey` · `Consumer Service` · `User Consent Service` ·
`SSO Admin Console` · `Centralised reCAPTCHA Engine` · `Company Documentation Portal`.

---

#### 3.2 — **FRAUD & RISK** *(2023–2026, Senior Digital Engineer → dev lead)*

Back out over the city. Now every light is a person about to trust a system with money.

**Traffic.** Transactions ignite as thin arcs between lights. A rhythm builds. The city
becomes a living organism of commerce.

**Something's wrong.** In one district, a handful of lights behave differently — same
device fingerprint, impossible velocity, shared payment instruments. They pulse red. The
camera drifts toward them before the visitor consciously registers it.

**The response.** In the sky above, a decision tree lights up branch by branch — the rules
firing, in order, in real time. Then that district goes dark. Cleanly. The rest of the
city never flickers.

> "I built this one from nothing. Whole service, from scratch,
>  covering risk across multiple Tata brands.
>  The whole job is to stop them without anyone else noticing."

Numbers land one at a time, huge, over the city — users, brands, decisions/sec, p99
latency, throughput. *(Real, NDA-safe numbers needed — §14.)*

Stack as constellations over the city: Java 17 / Spring · Kotlin / Ktor · Dapr · Kafka ·
MongoDB · PostgreSQL · CosmosDB · Azure OpenAI. Hover to see what each actually did here.

---

#### 3.3 — **THE FORK → RESEARCH**

The path forks. One branch continues over the city. The other rises away into somewhere
darker. The avatar stops, turns:

> "Hang on. There's another thing I was doing this whole time.
>  Want to see it? It's the part I'm proudest of."

```
                         ╱  ●  research
                        ╱
    ━━━━━━━━━━━━━━━━━━━●━━━━━━━━━━━━━━━▶  keep going
```

Both choices are respected. Taking the fork returns you to exactly this point.
*(Non-clickers still see it later — the branch is also reachable from the timeline and
from the end of the path. Nobody misses the brain.)*

---

#### 3.4 — **COST OPTIMISATION**

Back on the main path. The city becomes a machine, running hot. Molten orange, heat
shimmer, a low roar. In the corner, quietly, a number climbing:

```
                                    $ 0.0417 / sec
                                    $ 0.0834
                                    $ 0.1251  ▲
```

It does not stop while this section is on screen. It's meant to feel bad.

Camera moves through the machine. Parts are doing nothing — over-provisioned caches,
chatty calls, unindexed queries, idle capacity. Each flagged in plain language.

Scroll = refactor. Sections shut down and go cold. The roar drops in pitch. The heat
bleeds toward steel blue. The climbing number visibly slows — the curve bends on screen.

```
                        $365,000
                        ─────────────
                        every year.
                        Nobody noticed.
```

Then, small, in the serif:

> "There's no launch party for the invoice that got smaller.
>  I think there should be."

---

### ⟂ · **RESEARCH** *(the branch)*

**This is the visual showstopper of the site. Budget the most effort here.**
All figures below are now **verified from the published record** — see Appendix C.

**Look:** Bioluminescent. Deep indigo void. Everything faintly wet and translucent, light
scattering through tissue. Deep-ocean creature, not hospital.

**R.1 — Inside.** We're inside something alive. Slow drift. Organic pulse.

> "In my final year I got interested in whether a model could
>  outline a brain tumour as well as a radiologist can.
>  Turns out: pretty close."

**R.2 — The volume.** A raymarched brain assembles out of the dark. Not a mesh — an actual
translucent 3D volume you can see *into*. It breathes.

> 🎨 **Representative, not real.** This is a **procedurally generated synthetic brain**,
> built in a shader from layered 3D noise shaped by a few ellipsoids — cortex, ventricles,
> white matter, a tumour mass. No dataset, no download, no licensing, no ethics review,
> nothing to acquire. It's authored to look *right*, which for a portfolio is a strictly
> better target than being right. It's also **art-directable** in a way real scan data
> isn't: I can push contrast, place the tumour where it composes best, and animate the
> structure. Real BraTS volumes are grey, noisy, and would look worse.

**R.3 — Four ways of seeing.** Scroll cycles `T1 → T1ce → T2 → FLAIR`. Each is a different
transfer function; the tissue visibly changes character — fat bright then dark, fluid dark
then glowing, the lesion appearing and vanishing. It's the same volume read four ways,
which is genuinely what your paper is about, and **nobody on Awwwards has this.**

The four LUTs are hand-authored to *look* like the four modalities do. That's a
30-minute art task instead of a two-week data task, and on screen it's indistinguishable.

```
      T1        T1ce        T2       FLAIR
     ────  ▬▬▬▬▬▬▬▬  ───────  ───────
              ▲

    "One scan isn't enough. Each one sees a different truth
     about the same tissue. My model reads all four — and trusts
     each one only where it's actually reliable."
```

**R.4 — Through it.** The camera flies *through* the volume, front to back, tissue parting
around it. Technically an axial sweep. Experientially: flying through a brain.

**R.5 — Ignition.** It stops. The segmentation blooms out of the greyscale — four glowing
regions labelled *whole tumour · tumour core · enhancing tumour · edema* (these are the
four sub-regions your paper actually reports).

**R.6 — Inspection.** The tumour separates and drifts to centre. Free orbit — the only
place in the site where the visitor takes the camera. **Real, published F1 scores** count
up beside it, one per sub-region:

```
   whole tumour ........ 0.92
   tumour core ......... 0.95
   enhancing tumour .... 0.93
   edema ............... 0.84

   BraTS 2017  ·  3 encoder–decoder models  ·  ensembled by
   highest Matthews Correlation Coefficient per MRI modality
```

That last line is the actual novelty of the paper and it's a genuinely elegant idea:
**each model is trusted only on the modality it's statistically best at.** Worth its own
beat — three models light up, and per modality the winner is selected by MCC.

**R.7 — Light-UNet++.** The tumour dissolves into points and reforms as a luminous U-shaped
network. UNET++ builds itself — encoders descending, dense nested skips firing as
travelling light pulses, decoders ascending. The architecture is generated procedurally
from a layer-spec JSON, so its shape is a design decision, not a diagram.

Then it simplifies. Connections **go out** one by one, slowly, like lights in a building
at night, until what's left is lean and still glowing.

```
     UNET++                          Light-UNet++
   ●───●───●───●                    ●───────────●
   │╲ ╱│╲ ╱│╲ ╱│                    │           │
   │ ╳ │ ╳ │ ╳ │    ──simplify──▶    │           │
   │╱ ╲│╱ ╲│╱ ╲│                    │           │
   ●───●───●───●                    ●───────────●
      ●───●                              ●
        ●                                ●
```

No bar charts, no parameter counts. The *visual* carries the idea — something complicated
becoming something simple that still works — and the paper's real, published numbers land
in R.8. Nothing on screen needs a footnote.

> "I took most of it out and it still worked.
>  That turned out to be a useful thing to know how to do."

**R.8 — Mixed pool.** Two streams of light — one taking the maximum, one the average —
braid together and merge into one. Twelve seconds. Exactly the kind of small,
well-observed detail that ends up in the jury screenshot. The published results land as
they merge:

```
   F1 ............ 0.9069        accuracy ...... 0.9966
   sensitivity ... 0.9984        Jaccard ....... 0.6885
   specificity ... 0.8075        ROC AUC ....... 0.9029
```

> "Max pooling keeps the loudest signal. Average pooling keeps the general shape.
>  We stopped choosing and used both."

**R.9 — The papers.** Both publications as real objects with **live DOI links**, abstracts,
and a `read the paper →` button, plus the live citation counts (29 and 6, 35 total).
Credit line names all authors as published — it's one line of text, it costs nothing, and
academic readers check. The academic credibility has to be one click away.

**Return.** The avatar walks you back to the fork.

---

### 4 · 2026 → · **ELECTROLUX** *(now)*

**Look:** Nordic white. Pale wood, soft diffuse light, calm, minimal. After four years of
night city and a trip inside a brain, clean daylight is a genuine relief — and it's
honest, because you just started.

> "And now I'm here. Core Commerce, end to end.
>  Ask me again in a year and there'll be more to show you."

Deliberately short and understated. A new job with nothing to show yet is best played with
confidence rather than padding. *(Need your public-safe description — §14 Q10.)*

---

### 5 · **THE END OF THE PATH**

The path crests a rise. Sunset. Open horizon. The avatar stops, turns to the camera.

**5.1 — The person.** The bit that isn't work. Whatever you send me in §14 Tier 3 —
hobbies, obsessions, one true story. In the serif, unhurried. **This section is what
turns a visitor into someone who emails you**, and I currently have nothing for it.

**5.2 — Three languages.** One sentence about yourself, morphing across three scripts:

```
        I like building things nobody has to think about.
        আমি এমন জিনিস বানাতে ভালোবাসি যা নিয়ে কাউকে ভাবতে হয় না।
        मुझे ऐसी चीज़ें बनाना पसंद है जिनके बारे में किसी को सोचना न पड़े।
```

Cheapest beautiful moment in the site. Replace my line with yours.

**5.3 — Your actual face.** One photograph, held long. After eight minutes with a stylised
avatar, a real human face is disproportionately powerful.

**5.4 — Goodbye and the links.** The avatar waves.

```
              "That's me. Thanks for walking with me."


        GITHUB    LINKEDIN    SCHOLAR    RÉSUMÉ (PDF)    EMAIL
        ────────────────────────────────────────────────────────
                     srijibbose@gmail.com
```

Then he goes back to idling — and if you leave the tab open, he'll eventually sit down and
fall asleep. People will notice. People will post about it.

**5.5 — The index.** Below the fold, DOM-only, ink on paper: full résumé, every project,
every publication with DOI, skills, education, certifications. Fast, scannable, and
completely free of 3D. The recruiter path.

**`/credits`** — stack, fonts, sound, data sources, thanks. Juries read this page.

---

## 7. The project expansion mechanic

You specifically asked for this. It's what makes the site *detailed* rather than just
pretty, so it deserves a proper spec.

### The interaction

```
   ─── hover ──────────────────────────────────────────────────
   Object lifts slightly. Rim light. Avatar turns to look at it.
   Title fades in below.

   ─── click ──────────────────────────────────────────────────
   Camera pushes in. Everything else falls out of focus and
   desaturates. The world doesn't disappear — you can still see
   it, softly, behind. You have not left the tour.

   ─── open ───────────────────────────────────────────────────
   The object becomes the project's own bespoke 3D visual, and
   content assembles around it in a fixed layout.

   ─── close (Esc / click-out / X) ────────────────────────────
   Reverses exactly. Camera returns. Focus comes back. The
   avatar is where you left him.
```

**A modal would be lazy and would break the world.** This is a camera move, and it's
reversible, and the tour never breaks. That's the difference between a nice portfolio and
an award-winning one.

### The layout inside an open project

Every project, same skeleton — so it's learnable — but each gets a bespoke centrepiece.

```
  ┌──────────────────────────────────────────────────────────────┐
  │  01 / FRAUD & RISK MANAGEMENT              2023–2026  ✕       │
  ├──────────────────────────────────────────────────────────────┤
  │                                                              │
  │      [ bespoke 3D visual for this project ]                  │
  │                                                              │
  ├──────────────────────────────────────────────────────────────┤
  │  THE PROBLEM     one honest paragraph                        │
  │  WHAT I BUILT    2–4 short paragraphs                        │
  │  MY PART         built it / led it / contributed — be exact  │
  │  STACK           Java 17 · Spring · Kafka · Mongo · Dapr      │
  │  OUTCOME         the numbers that are safe to publish        │
  │  LINKS           GitHub ↗   Paper ↗   Demo ↗                 │
  ├──────────────────────────────────────────────────────────────┤
  │  ← prev project                          next project →      │
  └──────────────────────────────────────────────────────────────┘
```

**`MY PART` is non-negotiable and is the most credible thing on the whole site.** Almost
no portfolio distinguishes "I built this" from "I was on the team". Being precise about
it makes every other claim believable.

Each open project gets a deep link (`/work/fraud-risk-management`) so individual projects
are shareable and indexable — which is also most of the SEO story.

### Project inventory

Now rebuilt from your actual GitHub rather than guesswork.

| # | Project | Era | Source | Status |
|---|---|---|---|---|
| 1 | **The Commit Wall** (procedural, all 16 repos) | KIIT | GitHub API | 🟢 **have everything** |
| 2 | `Boston-House-Price-Prediction` | 2019 | GitHub | 🟢 have it — needs one paragraph |
| 3 | `Ensemble-Model` — BraTS 2017, became Paper 1 | 2021 | GitHub + paper | 🟢 **strongest college item** |
| 4 | `spring5-recipe-app` | 2021 | GitHub | 🟡 minor, include as a small object |
| 5 | Backup & Restore Discovery Service | VMware | résumé only | 🟡 needs one paragraph |
| 6 | Anonymous Journey | Tata | résumé only | 🟡 needs one paragraph |
| 7 | Consumer Service | Tata | résumé only | 🟡 needs one paragraph |
| 8 | User Consent Service | Tata | résumé only | 🟡 needs one paragraph |
| 9 | SSO Admin Console | Tata | résumé only | 🟡 needs one paragraph |
| 10 | Centralised reCAPTCHA Engine | Tata | résumé only | 🟡 needs one paragraph |
| 11 | Company Documentation Portal | Tata | résumé only | 🟡 needs one paragraph |
| 12 | Fraud & Risk Management (FRM) | Tata | résumé only | 🟡 needs one paragraph |
| 13 | Cost Optimisation ($365K/yr) | Tata | résumé only | 🟡 needs one paragraph |
| 14 | Loyalty | Tata | résumé only | 🔴 nothing at all |
| 15 | **Ensemble segmentation** (Open Computer Science 2022) | Research | 🟢 **full metrics verified** | ready to build |
| 16 | **Light-UNet++** (IEEE InC4 2023) | Research | 🟢 **full metrics verified** | ready to build |
| 17 | `Brain-Tumor-Segmentation` — Paper 2 notebooks, Apache-2.0 | Research | GitHub | 🟢 have it |
| 18 | **`product-app`** — Kotlin/Ktor, Java 21, Docker, CI, tests | 2026 | GitHub | 🟢 **have it — see note** |

> **On `product-app`:** Kotlin/Ktor service, country-based VAT, atomic and idempotent
> discount application on MongoDB, Docker Compose, GitHub Actions CI, an `ARCHITECTURE.md`
> with sequence diagrams, and tests. Committed ~Jan 2026. It computes **Swedish VAT at
> 25%**, and you joined **Electrolux (Swedish, Core Commerce) in March 2026**.
>
> If that's your Electrolux take-home: it's the single best-engineered public artefact you
> have, and it's the perfect closing object for the Electrolux era — *"this is the thing
> that got me here."* Confirm and I'll build that beat. If it's under an NDA or you'd
> rather not link the two, say so and it just becomes a recent side project.

**Scope note:** 18 bespoke 3D visuals is not realistic. Define **five reusable archetypes**
(graph/network · flow/pipeline · volume/spatial · document/UI · code/commit) and reskin
per project. Only items 1, 15 and 16 get fully bespoke treatment.

---

## 8. Signature moments (the award beats)

Ranked by return on effort. If scope shrinks, cut from the bottom.

| # | Moment | Where | Effort | Impact |
|---|---|---|---|---|
| 8.1 | **The avatar's idle personality** — bored, sits down, falls asleep | global | M | ★★★★★ |
| 8.2 | **One unbroken camera through eight years, zero cuts** | global | XL | ★★★★★ |
| 8.3 | **Raymarched MRI volume with live 4-modality cross-fade** | research | XL | ★★★★★ |
| 8.4 | **The fork** — "there's another thing I was doing this whole time" | 3.3 | M | ★★★★★ |
| 8.5 | **Project expansion as a camera push, not a modal** | global | L | ★★★★★ |
| 8.6 | **The colour arc across eight years** | global | M | ★★★★☆ |
| 8.7 | **VMware discovery lighting up a room you didn't know was that big** | 2.2 | M | ★★★★☆ |
| 8.8 | **Scroll runs time backwards, once** | 2.3 | M | ★★★★☆ |
| 8.9 | **UNET++ pruning with the accuracy bar refusing to move** | R.7 | L | ★★★★☆ |
| 8.10 | **Avatar's gaze tracking the cursor** | global | S | ★★★★☆ |
| 8.11 | **Burn counter that won't stop during cost optimisation** | 3.4 | S | ★★★★☆ |
| 8.12 | **"Are you real?" reading live pointer entropy** | 3.1 | M | ★★★☆☆ |
| 8.13 | **Trilingual type morph** | 5.2 | S | ★★★★☆ |
| 8.14 | **The year counter ticking as you scroll** | global | S | ★★★☆☆ |

Note that **the single highest-impact item is also one of the cheapest.** Do 8.1 and 8.10
early — they're what make people love the site rather than merely admire it.

---

## 9. Interaction language

**Scroll = walk.** One normalised timeline, `0 → 1`, across eight years. Camera position is
a function of that value along a spline. Everything else derives from it.
**No scrolljacking** — no forced stops, no hijacked back button. Momentum respected.
This is the #1 reason immersive sites lose Usability points.

**Cursor.** A soft light that faintly illuminates what it's near (a real low-intensity
point light in the scene). Grows over interactive objects. Hidden on touch.

**Keyboard.** `↓/↑` walk · `Tab` cycle projects · `⏎` open · `Esc` close ·
`1–5` jump to era · `R` research branch · `S` short version · `M` mute.

**Touch.** Everything works. Projects tap to open. The avatar still tracks — toward the
last touch point. Reduced particle counts, baked fallbacks. **Not a "desktop only" screen** —
that alone eliminates an entry from Awwwards consideration.

---

## 10. Sound & voice

| Where | Bed |
|---|---|
| Hello | Warm room tone, one distant note |
| KIIT | Outdoors, birds, distant campus, warm |
| VMware | HVAC hum, relay clicks, cold reverb |
| Tata / city | Vast low drone, rising rhythmic pulse as transactions build |
| Tata / SSO | Near silence, room reverb, footsteps |
| Tata / cost | Roar → clean cold tone as it shuts down |
| Research | Wet, organic, sub-bass pulse; distant pitched-down metallic knocking — the sound MRI gradient coils make. This world only. |
| Electrolux | Bright, quiet, airy |
| End | Outdoor evening, warm |

**Rules:** never autoplay · persist mute in `localStorage` · mute on tab blur · toggle
always visible.

### Voice — the big one

**Strong recommendation: record it.** Roughly 15–20 short lines, in your own voice, and
we lip-sync the avatar to them. A 3D you that greets someone *in your actual voice* is a
completely different experience from one with speech bubbles. It's the difference between
"nice site" and "I want to talk to this person."

Cost: a quiet room and a decent mic. Everything else is technical.
Fallback if you'd rather not: clean typed subtitles in the serif, avatar gestures without
lip-sync. Still good, and honestly still charming — just less.

**Required either way:** captions on, a mute control, and a `/transcript` route.

---

## 11. Technical architecture

### Stack

```
Framework      Next.js 15 (App Router) · TypeScript · React 19
3D             three.js · @react-three/fiber · @react-three/drei
Character      GLTF skinned mesh · AnimationMixer · morph-target visemes
Post           @react-three/postprocessing — bloom, DOF, grain, CA, vignette
Animation      GSAP + ScrollTrigger (journey timeline)
               Motion / framer-motion (DOM + project panels)
Cinematics     Theatre.js — author the camera spline + era timings visually
Scroll         Lenis
State          Zustand
Shaders        raw GLSL · vite-plugin-glsl
Audio          Howler.js
Lip sync       Rhubarb Lip Sync (offline, bakes viseme tracks to JSON)
Content        typed TS content layer — copy and project data NOT in components
Deploy         Vercel · assets on Cloudflare R2 + CDN
Analytics      Vercel Analytics or Plausible (cookieless)
Errors         Sentry
```

**Theatre.js is a strong recommendation.** Hand-keying an unbroken eight-minute camera in
code is misery. Theatre gives you a browser timeline editor and exports JSON.

### Rendering strategy

```mermaid
flowchart TD
    S["Lenis scroll → progress 0..1"] --> D["JourneyDirector"]
    D --> CAM["Single camera<br/>position = spline(progress)"]
    D --> AV["AvatarController<br/>locomotion · gaze · idle FSM · emotes · visemes"]
    D --> EM["EraManager<br/>streams eras in/out by camera distance"]
    EM --> E1["KIIT"]
    EM --> E2["VMware"]
    EM --> E3["Tata"]
    EM --> E4["Research branch"]
    EM --> E5["Electrolux"]
    D --> FX["Post-processing<br/>graded per era, cross-faded"]
    P["ProjectFocus<br/>camera push · DOF · deep link"] --> CAM
    Q["QualityManager<br/>fps probe → tier"] --> EM
    Q --> AV
    Q --> FX
    N["DOM narrative + project panels<br/>real text, real headings"] -.-> D
```

Non-negotiables:

1. **One `<Canvas>`, one camera, one avatar instance** for the whole site. Eras are groups
   swapped along the path. This is what makes the continuous walk possible at all.
2. **All copy is real DOM** over the canvas. Never text in WebGL. Required for SEO,
   accessibility, translation, copy-paste.
3. **Aggressive disposal** — an era more than one hop behind disposes geometries,
   materials, textures. Without this, mobile Safari dies around Tata Digital.
4. **Preload exactly one era ahead**, on idle callbacks. Never more.
5. **Quality tiers** — probe FPS 2s → `high | medium | low`. Scales instance counts, DPR
   (hard cap 2), raymarch steps, shadow resolution, post chain, avatar bone count.

### The avatar controller

The most novel piece of engineering here, so it gets specified properly.

```
AvatarController
├── Locomotion      idle ⇄ walk ⇄ run, blended by |scroll velocity|
│                   root motion driven by camera progress, not physics
├── Gaze            head + eye bones lookAt(cursor world-ray), damped,
│                   clamped to ±60° yaw / ±30° pitch, with a natural
│                   settle-back when the cursor leaves
├── IdleFSM         t=0 idle → 8s weight-shift → 20s phone
│                   → 45s sit → 90s sleep; interrupt on any scroll
│                   with a startle animation
├── Emotes          scripted, triggered at timeline markers
│                   (wave, present, point, proud, thinking, laugh)
├── Speech          audio playback + baked viseme track → morph targets
└── Placement       always positioned relative to the camera's spline
                    frame, never in world-absolute space
```

Animations from Mixamo for the common ones; hand-authored for the hero beats (the wave,
the fork turn, the goodbye, the fall-asleep). The fall-asleep is worth doing properly.

### The hard part: volume rendering (research branch)

**No scan data anywhere in this pipeline.** The brain is authored in a shader.

```
procedural  →  layered 3D noise shaped by ellipsoids
               (cortex, ventricles, white matter, tumour mass)
            →  160³ uint8, baked once at build time
            →  THREE.Data3DTexture  (fallback: tiled 2D atlas for iOS)
            →  fragment-shader raymarch, 64–96 steps, jittered start
            →  1D transfer-function LUT — cross-fading this LUT is what
               switches "T1 / T1ce / T2 / FLAIR"
            →  segmentation mask as a second 3-channel volume
```

Because the volume is generated rather than sampled, **the tumour's position, size and
contrast are art direction**, not data. Place it where it composes best in frame. Real
scans are grey, noisy, and would genuinely look worse on screen.

Mobile fallback: skip raymarching. Pre-baked turntable video texture for the brain plus a
marching-cubes `.glb` for the tumour (small, cheap, still fully interactive).
Visually ~85% there at ~10% of the cost.

Read: three.js `webgl2_materials_texture3d`, NiiVue, VTK.js, Cornerstone3D.

### Repo shape

```
/
├─ app/                       # /, /work/[slug], /credits, /transcript
├─ src/
│  ├─ gl/
│  │  ├─ Canvas.tsx           # the one canvas
│  │  ├─ JourneyDirector.tsx  # the one camera
│  │  ├─ EraManager.tsx       # streaming + disposal
│  │  ├─ avatar/              # controller, gaze, idle FSM, visemes
│  │  ├─ quality/
│  │  ├─ eras/
│  │  │  ├─ 00-hello/
│  │  │  ├─ 01-kiit/
│  │  │  ├─ 02-vmware/
│  │  │  ├─ 03-tata/
│  │  │  ├─ 04-research/
│  │  │  ├─ 05-electrolux/
│  │  │  └─ 06-end/
│  │  ├─ projects/            # one bespoke visual per project
│  │  └─ shaders/
│  ├─ ui/                     # timeline, social rail, project panel, short version
│  ├─ content/                # ALL COPY + PROJECT DATA. typed. reviewable.
│  ├─ audio/
│  └─ theatre/                # exported camera timeline JSON
├─ public/{avatar,volumes,models,audio,img}/
└─ docs/                      # this file, storyboards, decisions
```

---

## 12. Performance & accessibility budget

**Sites like this lose Awwwards on Usability (30% of score), not Design.** Hard gates:

| Metric | Target |
|---|---|
| LCP (mobile, throttled 4G) | ≤ 2.5s |
| INP | ≤ 200ms |
| CLS | ≤ 0.05 |
| Initial JS (gzip) | ≤ 250KB |
| Time to "let's go" | ≤ 3.5s |
| Bytes before first scroll | ≤ 3MB |
| **Avatar GLB (Draco + Meshopt + KTX2)** | **≤ 3MB incl. hero animations** |
| Desktop FPS | 60 sustained |
| Mobile FPS | ≥ 30 sustained |
| Lighthouse Perf (mobile) | ≥ 80 |
| Lighthouse A11y / BP / SEO | ≥ 95 |

The avatar budget is tight and deliberate — he's on screen the entire time, so he's
paid for in every single frame. Keep him under 40K triangles, one atlased material, one
skeleton, ≤ 60 bones.

### Accessibility

- `prefers-reduced-motion: reduce` → **Short Version auto-on**, canvas never mounts.
- **Short Version**: every word of content in a beautiful ink-on-paper typographic layout,
  zero motion, WebGL suspended, GPU released. Toggleable from frame one. This is the
  accessibility answer, the reduced-motion fallback, the low-end-device fallback, *and*
  the recruiter path — one feature, four jobs.
- Full keyboard operation with visible, art-directed focus states.
- Semantic `h1..h3` in reading order behind the canvas; landmarks; skip link.
- WCAG AA contrast on every piece of text including 11px labels. Verify, don't assume.
- Captions + `/transcript` for all voice-over.
- `aria-live` announcement on era change and project open.
- No information by colour alone — the three segmentation regions carry text labels too.

### Browser matrix
Chrome / Edge / Firefox / Safari 17+ · iOS Safari 17+ · Android Chrome.
WebGL2 required; graceful "your browser can't render this → Short Version" path.

---

## 13. Asset pipeline

### The avatar — **decided: free path, zero cost**

Full rationale in §2. Summary of what actually gets done:

| Step | Tool | Cost | Who |
|---|---|---|---|
| 1. Base mesh | **Ready Player Me** — generic casual developer preset, no photo, export `.glb` | free | **me** |
| 2. Animations | **Mixamo** — idle, walk, run, wave, point, sit, think, sleep, startle | free | me |
| 3. Retarget + optimise | Blender → Draco + Meshopt, ≤ 40K tris, ≤ 60 bones | free | me |
| 4. **Custom shader** | Toon-banded + era-coloured rim light + particulate dissolve | free | me |
| 5. Controller | Locomotion · gaze · idle FSM · emotes (§11) | free | me |

**No MCP, no special tooling, no paid asset, and nothing needed from you.** He's not a
likeness, so there's no approval loop — I pick the preset and build. RPM ships ARKit
blendshapes, so the rig stays lip-sync ready if you ever record voice-over.

If you want a say in how he looks (hoodie/shirt, glasses, hair), say so and I'll match it.
Otherwise this is handled.

> **Where the money would go if it ever appears:** a commissioned stylised character
> (₹25–60K). That's the single highest-leverage paid upgrade in the whole project, and
> nothing else changes — the rig is the contract, so it's a drop-in swap at any point.

### Everything else

**Almost nothing here is sourced. Almost everything is generated.** That's deliberate —
procedural assets are free, weightless over the wire, art-directable, and there's nothing
to license.

| Asset | Source | Notes |
|---|---|---|
| **Brain volume** | 🎨 **Procedural.** Layered 3D noise shaped by ellipsoids — cortex, ventricles, white matter, tumour mass. Baked once to a 160³ `Data3DTexture` at build time. | **No dataset. No download. No licensing.** ~4MB baked, or generated on the GPU at load. Art-directable in a way real scans aren't. |
| **Four "modalities"** | 🎨 Four hand-authored 1D transfer-function LUTs | Tuned to *look* like T1/T1ce/T2/FLAIR. 30 minutes of art, not two weeks of data. |
| **Segmentation regions** | 🎨 Painted directly into the synthetic volume as a mask channel | Placed where they compose best. Labelled with your paper's four real sub-region names. |
| Tumour mesh | marching cubes on the synthetic mask → decimate → `.glb` | 20–40K tris. Mobile fallback. |
| Network architecture | Generated procedurally from a layer-spec JSON | Never model by hand |
| **Commit Wall** | GitHub REST API → baked to JSON at build time | 🔒 real data, and free |
| Campus / city / server room | Modular kit-bash, procedurally arrayed | Low poly budget, sold entirely by lighting |
| City lights | Procedural GPGPU instancing | No asset needed |
| Avatar | Ready Player Me preset + Mixamo + custom shader | Generic by design. §2. |
| Per-project 3D visuals | 18 of them — the biggest remaining cost | **Five reusable archetypes, reskinned.** Only the Commit Wall and the research branch get bespoke treatment. |
| Portrait photo | One frame of you, warm natural light, 4:5 | The one real photograph in the site — §6 scene 5.3. Any decent existing photo. |
| Music | Single ambient bed per era, muted by default | Deferred |
| Voice-over | **Deferred.** Rig stays viseme-ready. | Typed serif subtitles for now |
| Fonts | Free fallbacks: Inter Display, Instrument Serif, Geist Mono | ₹0 |

**Total external asset cost: ₹0.** The only file that has to come from the real world is
one photograph of your face, and that's for the last ten seconds of the site.

---

## 14. WHAT I NEED FROM YOU

### ✅ Resolved — no longer blocking

| | |
|---|---|
| **All social links** | Confirmed and wired into §4. |
| **College projects** | Solved, and better than expected — your commit history *is* the story. §6 scene 1.2. |
| **Side projects** | Found `product-app`. Genuinely good work. |
| **Avatar** | Generic casual developer, not a likeness. I build it. Nothing needed from you. |
| **Avatar reference photos** | Not needed — he doesn't look like you. |
| **Voice-over** | Deferred. Typed subtitles now, rig stays viseme-ready. |
| **NDA** | Abstract everything. Named employers only. |
| **Paper metrics** | Both papers read. Verified figures in Appendix C. Enough to build with. |
| **MRI data / scans / weights / figures** | **Not needed.** The brain is procedural. §1 ground rule, §13. |
| **Light-UNet++ efficiency numbers** | **Not needed.** R.7 shows the idea visually; R.8 uses published numbers. |
| **Certifications** | Have them — MTA Python, AMCAT 99th percentile, Foxmula ML. |

### 🔴 Still needed — three quick decisions

1. **The Tata awards.** You said *"figure out man"* — I genuinely can't. Internal company
   awards aren't public anywhere, aren't on your résumé, and LinkedIn blocks scraping.
   One line each: **award name, who gave it, roughly when, what for.** If they're minor,
   say so and I'll cut them.
2. **Is `product-app` your Electrolux take-home?** Yes / no / "don't link them". It changes
   how the final era ends.
3. **Is `$365,000` OK to publish?** It's on your résumé, but a résumé goes to recruiters
   and a website goes to the internet — including people you used to work with. If no, we
   say *"a six-figure annual saving"* and lose nothing.

### 🟡 Needed before I write the script

4. **One honest paragraph per project**, using the §7 skeleton — problem, what you built,
   **your part specifically**, stack, outcome. For: Backup & Restore Discovery · Anonymous
   Journey · Consumer Service · User Consent Service · SSO Admin Console · reCAPTCHA Engine ·
   Documentation Portal · FRM · Loyalty · Cost Optimisation. Ten short paragraphs, rough is
   fine — I'll write them properly. **This is now the single biggest gap in the project.**
5. **Your part on the papers.** One line — implementation, experiments, writing, all three?
6. **Electrolux** — anything public-safe about Core Commerce beyond the job title?
7. **Tone check.** Your GitHub bio is *"Works on my machine"*, so I'm reading you at
   about a **7/10** — warm, dry, self-deprecating, never cutesy. The line *"a CGPA I'm
   still slightly smug about"* and the panic-learning-Spring confession are my calibration.
   Too much, too little, or right?
8. **One portrait photo.** Not for the avatar — for scene 5.3, the single real photograph
   at the end. Any decent existing photo works. The only real-world file in the project.

### 🟢 This is what stops it being generic — please actually write these

Everything above makes the site *accurate*. This tier makes it *yours*. The end of the
path (§6 scene 5) currently has nothing in it.

12. **What do you do that isn't code?** Be specific. "I read" is useless; "I've read every
    Feluda story twice" is an entire design.
13. **One true story.** The night something broke. The moment the model finally converged.
    An argument you won or lost. One real anecdote beats ten bullet points.
14. **Why brain tumours?** Was there a personal reason? If there is one and you're willing
    to share it, that becomes the emotional centre of the whole site.
15. **The trilingual line.** Your sentence in English — I'll handle the Bengali and Hindi.
16. **Photos of Kolkata, your neighbourhood, KIIT?** Any phone photos are fine.
17. **What do you want someone thinking about you after eight minutes?** One sentence.
    This secretly determines every other decision in the project.

### ⚪ Logistics

18. **Do you own `srijibbose.com`?** Check today.
19. **Deadline**, if any.
20. **Sites you love** (3–5 links). More useful: 2 you *hate*, and why.
21. **Your dev machine specs.** — determines how honest I can be about your 60fps.

**Fastest path:** answer the three decisions in a sentence each, dump the ten rough
project paragraphs whenever, and write the 🟢 tier properly when you have an hour. That
last one is worth more than everything above it combined — everything else makes the site
*correct*; that tier makes it *yours*.

---

## 15. Build roadmap

Sequential. Each phase has a hard exit criterion. No phase starts until the previous exits.

| Phase | Name | Exit criterion |
|---|---|---|
| **P0** | **Discovery** | ✅ **Done enough to start.** Outstanding: three decisions (Tata awards, `product-app`, $365K) and the project paragraphs — none of which block P1 or P3. |
| **P1** | **Creative direction** | Moodboard + one style frame **per era** (6). Avatar concept art approved. Palette, type, grade locked. |
| **P2** | **Script** | Every word the avatar says, and every project's copy, written and approved in `src/content/`. Storyboard for all eras **and all transitions** — the transitions are the site. |
| **P3** | **Tech spikes** | Four standalone de-risking prototypes: ① continuous camera on a spline with era streaming, ② avatar controller — locomotion + gaze + idle FSM, ③ raymarched MRI volume at 60fps, ④ project expansion camera push with deep linking. |
| **P4** | **Grayblock** | Whole journey walkable end to end with placeholder avatar. Untextured, unlit, but **real camera timing and real copy.** Most important milestone — pacing is decided here, never later. |
| **P5** | **Avatar production** | RPM preset + Mixamo library retargeted, four hero animations hand-authored, **custom shader landed**. Tested on 5 people — "does he feel alive?" must come back yes. §18 R1. |
| **P6** | **Era art pass** | Each era at final quality, in narrative order. Per-era colour grades cross-fading correctly. |
| **P7** | **Projects** | All 18 project expansions built, populated, deep-linked. Five archetypes, reskinned. |
| **P8** | **Sound** | Ambient bed per era, transitions, UI. Muted by default. VO deferred — subtitles and `/transcript` ship from P4. |
| **P9** | **Short Version + a11y** | Every §12 accessibility gate passes. Keyboard-only walkthrough recorded. |
| **P10** | **Performance + mobile** | Every §12 perf gate passes on a real mid-range Android and an iPhone. |
| **P11** | **Content + SEO** | Per-project OG images, structured data (`Person`, `ScholarlyArticle`, `CreativeWork`), sitemap, credits. |
| **P12** | **QA & soft launch** | 10 real humans walk through it. Fix what confused them. |
| **P13** | **Submissions** | Awwwards, FWA, CSSDA, GSAP showcase, three.js showcase, Codrops. |

> **The #1 failure mode:** the KIIT era becomes perfect and Tata Digital ships half-built.
> The P4 grayblock gate exists specifically to prevent this. Always be shippable.

---

## 16. Awwwards strategy & scoring map

| Category | Weight | How we win it |
|---|---|---|
| **Design** 40% | Six fully art-directed eras with a deliberate colour arc. A well-crafted character. Serif/sans used to separate his voice from the site's. Restrained UI. Every frame screenshot-able. |
| **Usability** 30% | A host who literally tells you what to do. One direction, always. No scrolljack. Short Version. Full keyboard. A **genuinely working mobile version** — not a "desktop only" screen, which is an instant disqualifier. Fast, designed loading. |
| **Creativity** 20% | An avatar with a real idle personality. One unbroken camera through eight years. The fork. Flying *through* a raymarched brain. Time running backwards exactly once. |
| **Content** 10% | Real projects with real detail, two published papers with live DOIs, $365K, and an honest `MY PART` on every project. Most WebGL portfolios have nothing to say. |

### Submission checklist
- [ ] Mobile genuinely works (juries test on phone first — this eliminates most entries)
- [ ] Designed loading, custom cursor, custom 404, custom selection colour, favicon
- [ ] `/credits` — stack, fonts, sound, data, thanks
- [ ] Per-project OG images + Twitter cards
- [ ] 30–45s screen-recorded showreel — **lead with the avatar falling asleep**
- [ ] Submit to: **Awwwards**, **FWA**, **CSSDA**, **GSAP showcase**, **three.js showcase**,
      **Codrops**, **Godly**, **Httpster**
- [ ] Write a technical breakdown of the avatar controller and the volume renderer — that's
      what gets you on Hacker News and r/webgl, and it's genuinely useful content
- [ ] Build in public through P4–P10. Launch is easier if people are already waiting.

---

## 17. Reference gallery

I can't embed images in a file I generate — go look at these and screenshot what you want
stolen into `/assets-from-srijib/moodboard/`.

### Study these first (search on awwwards.com)
- **Bruno Simon** — the closest existing thing to what you're describing. Study how the
  charm works, then don't copy the kart.
- **Lusion** — the benchmark for WebGL craft and restraint
- **Active Theory** — narrative + performance at scale
- **Resn** — atmosphere, character, world-building
- **Unseen Studio**, **Locomotive**, **Immersive Garden** — scroll narrative
- **Olivier Larose** and **Codrops** — the best free tutorials for these exact effects

### Technical references
| Thing | Where |
|---|---|
| three.js | https://threejs.org |
| React Three Fiber | https://docs.pmnd.rs/react-three-fiber |
| drei | https://github.com/pmndrs/drei |
| GSAP + ScrollTrigger | https://gsap.com/docs |
| Theatre.js | https://www.theatrejs.com |
| Lenis | https://github.com/darkroomengineering/lenis |
| postprocessing | https://github.com/pmndrs/react-postprocessing |
| Rhubarb Lip Sync | https://github.com/DanielSWolf/rhubarb-lip-sync |
| Mixamo (rigs + animations) | https://www.mixamo.com |
| Ready Player Me | https://readyplayer.me |
| Volume rendering example | three.js `webgl2_materials_texture3d` |
| NiiVue | https://github.com/niivue/niivue |
| Cornerstone3D | https://www.cornerstonejs.org |
| VTK.js | https://kitware.github.io/vtk-js |
| Effects & shaders | https://tympanus.net/codrops · https://www.shadertoy.com |
| Shader fundamentals | https://thebookofshaders.com |

### Outside the web
- **Blade Runner 2049** — the definitive colour arc across scenes; steal the grading logic
- **Ghost in the Shell (1995)** — the city at night, the sense of scale
- **Arrival** — how to make *understanding something* look beautiful
- **Any good Pixar short** — how a character with no dialogue holds attention
- **NASA/JPL "Eyes on the Solar System"** — real scientific data as a beautiful web product

---

## 18. Risk register

| # | Risk | Severity | Mitigation |
|---|---|---|---|
| ~~R0~~ | ~~No college project data, no GitHub link.~~ | ✅ **Resolved** | GitHub found. The commit history turned out to be *better* material than polished projects would have been. §6 scene 1.2. |
| R1 | **The avatar is lifeless.** He's on screen the whole time. Generic is fine — *stiff* is fatal. If he doesn't feel like he's thinking, the site's central charm collapses and no amount of world-building saves it. | 🔴 **High — the #1 risk** | This is an **animation** problem, never a modelling one. **(1)** Never use the stock RPM material — bespoke toon + era-coloured rim + particulate edge. **(2)** Build the idle FSM and gaze first, at P3, before anything is pretty. **(3)** Hand-author the four hero beats — the wave, the fork turn, the goodbye, the fall-asleep. Test on 5 people at P4: *"does he feel alive?"* must come back yes. |
| ~~R2~~ | ~~Uncanny valley.~~ | ✅ Resolved | The avatar is a stylised generic character, not a likeness. A stand-in can't be *slightly wrong*. |
| ~~R3~~ | ~~MRI data licensing / ethics.~~ | <!-- �--> ✅ **Resolved** | **The brain is procedural.** No dataset, no scans, no patient data, no redistribution terms, nothing to review. §13. |
| R4 | **NDA violation** on Tata / VMware specifics. | 🔴 High | Decided: **abstract everything.** Employer names only; no internal architecture. §14 Q3 covers the $365K decision separately. Sanity-check copy pre-launch. |
| R5 | **18 project expansions is a huge hidden cost.** | 🔴 High | Five reusable archetypes, reskinned. Only the Commit Wall and the research branch get bespoke treatment. Ship the top 8; the rest are text-rich with a simple visual. |
| R6 | **Six art-directed eras is a lot.** This is the price of the variety you want. | 🟠 Med-High | P1 requires a style frame per era before any build. VMware and Electrolux are deliberately the shortest. |
| R7 | **Mobile performance.** Raymarching + 1M instances + a skinned character will not run on a mid-range Android. | 🟠 Med-High | Quality tiers + baked fallbacks designed in at P3, never retrofitted. The avatar gets an LOD. |
| R8 | **Scope creep.** KIIT becomes perfect, Tata Digital never ships. | 🔴 High | The P4 grayblock gate. Nothing gets art-directed until the whole walk works. |
| R9 | **Content debt.** Copy written last, badly. It's 10% of the score and 100% of whether it moves anyone — and here the copy *is* the avatar's personality. | 🟠 Med | P2 gate: all copy approved before any polish. Lives in `src/content/`, versioned, reviewable. |
| R10 | **Eight minutes is a long time.** Some visitors will bail at VMware. | 🟠 Med | Timeline nav lets anyone jump. `skip the tour →` from frame one. Short Version always available. Front-load the best moments. |
| R11 | **Accessibility retrofit.** Bolting a11y on at the end always fails. | 🟠 Med | Short Version is built at P4, in the grayblock, as a first-class route. |
| R12 | ~~Font / sound / VO licensing surprises.~~ | ✅ Resolved | Free font fallbacks (§5), VO deferred, music deferred. ₹0 asset cost across the board. |
| ~~R13~~ | ~~Publishing a number that isn't in the paper.~~ | ✅ Resolved | R.7 carries the idea visually with no numbers on it; R.8 uses the published figures I already have. Nothing unverifiable ships. |
| ~~R14~~ | ~~Authorship overstatement.~~ | ✅ Resolved | Credit line names all authors as published. One line of text. |
| **R15** | **"It's all procedural" becomes an excuse for thin.** Generated content is cheap to make, which makes it easy to ship something technically impressive and emotionally empty. | 🟠 Med-High | The 🟢 tier of §14 is the antidote and it's the one thing I can't generate. The site's warmth comes entirely from the writing and the avatar's behaviour — both human-authored, neither procedural. |

---

## Appendix A — the one-sentence pitch

> **A 3D version of Srijib meets you at the door, says hello, and walks you through eight
> years — a campus in Bhubaneswar, a server room at VMware, a city of a hundred million
> people at Tata, and a detour inside a human brain — and if you stop scrolling too long,
> he sits down and falls asleep.**

## Appendix B — open decisions

- [ ] Working title: *Walk With Me* / *Eight Years* / just your name
- [ ] Domain — do you own `srijibbose.com`?
- [x] ~~Avatar path~~ — **generic stylised developer, RPM + Mixamo + custom shader, ₹0**
- [x] ~~Voice-over~~ — **no, deferred; subtitles now, rig stays viseme-ready**
- [x] ~~Real MRI data vs. synthetic~~ — **fully procedural, no dataset**
- [ ] Does `product-app` close the Electrolux era, or stay a side project?
- [ ] Publish `$365,000` verbatim, or "a six-figure annual saving"?
- [ ] Blog section — recommend **no** at launch

---

## Appendix C — verified source data

Everything below was pulled from primary sources and is safe to put on screen. Anything
**not** in this appendix should be treated as unverified until you confirm it.

### Paper 1

| | |
|---|---|
| **Title** | Deep learning-based ensemble model for brain tumor segmentation using multi-parametric MR scans |
| **Venue** | *Open Computer Science*, vol. 12, no. 1, pp. 211–226 |
| **Published** | 30 May 2022 (issue dated 16 March 2022) |
| **DOI** | `10.1515/comp-2022-0242` |
| **Publisher** | Walter de Gruyter GmbH · ISSN 2299-1093 |
| **Licence** | **CC BY 4.0 — open access. Figures reusable with attribution.** |
| **Authors** | Suchismita Das · **Srijib Bose** · Gopal Krishna Nayak · Sanjay Saxena |
| **Affiliations** | KIIT · IIIT Bhubaneswar |
| **Citations** | 29 (37 references) |
| **Dataset** | BraTS 2017 |
| **Method** | Glioma segmentation. Three encoder–decoder models compared; ensemble built by selecting the highest **Matthews Correlation Coefficient per MRI modality**. |
| **Results (F1)** | whole tumour **0.92** · core **0.95** · enhancing tumour **0.93** · edema **0.84** |
| **Code** | `github.com/srijibbose/Ensemble-Model` (commit 14 Jun 2021) |

### Paper 2

| | |
|---|---|
| **Title** | **Light-UNet++**: A Simplified U-NET++ Architecture for Multimodal Biomedical Image Segmentation — ⚠️ note the real title is hyphenated; your résumé says "LightUNET++" |
| **Venue** | 2023 IEEE International Conference on Contemporary Computing and Communications (InC4) |
| **Published** | 21 April 2023 |
| **DOI** | `10.1109/InC457730.2023.10263001` |
| **Access** | Closed — no open PDF |
| **Authors** | Suchismita Das · **S. Bose** · Ritu · Rahul Jain · M. Rout |
| **Citations** | 6 |
| **Method** | U-NET++ with **mixed pooling** (max + average combined) replacing max pooling |
| **Results** | F1 **0.9069** · sensitivity **0.9984** · specificity **0.8075** · accuracy **0.9966** · Jaccard **0.6885** · MSE **0.0033** · ROC-AUC **0.9029** |
| **Not published** | Parameter counts, training time, Dice, HD95. **Do not put these on screen without your own data.** |
| **Code** | `github.com/srijibbose/Brain-Tumor-Segmentation` (Apache-2.0) |

**Combined citations: 35.**

### GitHub — `github.com/srijibbose`

Bio: **"Works on my machine"** · Bangalore · 251 contributions in the last year ·
badges: Pair Extraordinaire, Quickdraw, Pull Shark ×2 · 16 public repos.

| Repo | Lang | Date | Note |
|---|---|---|---|
| `hello-world` | — | 12 Oct 2019 | first repo ever |
| `Boston-House-Price-Prediction` | Jupyter | 13 Oct 2019 | first ML notebook |
| `Ensemble-Model` | Jupyter | 14 Jun 2021 | **Paper 1's code.** "Dataset - BraTs 2017" |
| `sfg-di` *(fork)* | Java | 20 Jun 2021 | Spring Framework Guru course |
| `sfg-pet-clinic` | Java | 20 Jun 2021 | ″ |
| `sfgpetcclinic` | Java | 21 Jun 2021 | ″ |
| `sfg-pet-clinicfinal` | Java | 21 Jun 2021 | ″ |
| `spring5jokesapp` | Java | 21 Jun 2021 | ″ |
| `spring5-jokes-app-v2` *(fork)* | Java | 21 Jun 2021 | ″ |
| `Spring-Demo-Project` | Java | 21 Jun 2021 | ″ |
| `testsfg` | Java | 21 Jun 2021 | ″ |
| `sfg-pet-clinic-1` *(fork)* | Java | 25 Jun 2021 | ″ |
| `spring5-recipe-app` | Java | 28 Jun 2021 | the one real Spring build |
| `startbootstrap-sb-admin-2` *(fork)* | — | 31 Jul 2021 | |
| `Brain-Tumor-Segmentation` | Jupyter | 2023 | **Paper 2's code**, Apache-2.0 |
| `product-app` | Kotlin 100% | Jan 2026 | **best-engineered repo.** Ktor, Java 21, MongoDB, Docker Compose, GitHub Actions CI, `ARCHITECTURE.md` with sequence diagrams, tests, curl docs. Country-based VAT (example: Sweden 25%), atomic + idempotent discount application. |

**The narrative finding:** nine Spring tutorial repos between 20–28 June 2021 — the same
month the VMware internship (Java + Spring) began. That's a provable, public,
seven-year arc from `hello-world` to a production-grade Kotlin service. It's the
backbone of §6 scene 1.2 and it's the most human thing on the site.

### Not publicly findable — must come from you

- The Tata Digital internal awards (§14 Q1)
- The ten project paragraphs (§14 Q4)
- Everything in §14 tier 🟢

---

*Next step: **P3 tech spikes start now** — nothing in them depends on content. Four
prototypes: ① continuous camera on a spline with era streaming, ② avatar controller
(locomotion + gaze + idle FSM), ③ procedural raymarched brain at 60fps, ④ project
expansion camera push. In parallel, P1 style frames. Your three decisions and the project
paragraphs feed P2 whenever they land.*
