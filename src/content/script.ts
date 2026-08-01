/**
 * Every word the avatar says. Set in the serif, revealed character by character.
 * `at` is journey progress; a line holds until the next one begins.
 */
export interface Line {
  at: number;
  text: string;
  /** an emote marker for the avatar controller */
  emote?: 'wave' | 'present' | 'point' | 'proud' | 'thinking' | 'tired' | 'goodbye';
}

export const SCRIPT: Line[] = [
  {
    at: 0.0,
    emote: 'wave',
    text: "Hi — I'm Srijib. I build backend systems, and I do research on medical imaging. Those sound unrelated. They're really not.",
  },
  { at: 0.028, text: "Come on, I'll show you." },

  // ── KIIT ────────────────────────────────────────────────────────────
  {
    at: 0.058,
    emote: 'present',
    text: "This is where it started. Four years, a lot of coffee, and a CGPA I'm still slightly smug about.",
  },
  {
    at: 0.098,
    emote: 'thinking',
    text: "I could show you four polished college projects. I don't have four polished college projects. I have a commit history.",
  },
  {
    at: 0.132,
    text: 'Second year, I pushed a hello-world and a house-price notebook. Final year, I trained a tumour segmentation model that got published.',
  },
  {
    at: 0.166,
    emote: 'point',
    text: 'And in between — see this bit? Nine Spring tutorial repos in eight days. That\u2019s June 2021. That\u2019s me panic-learning Spring the same month I started at VMware.',
  },
  { at: 0.196, text: "They're still up there. I've never deleted them." },
  { at: 0.214, emote: 'present', text: "Have a poke around. I'll wait." },

  // ── VMware ──────────────────────────────────────────────────────────
  {
    at: 0.242,
    text: "Six months at VMware. First time I saw what 'enterprise scale' actually means. It's mostly about knowing what you own.",
  },
  {
    at: 0.272,
    emote: 'present',
    text: "You can't back up what you don't know you have. So the first thing I built wasn't the backup. It was the map.",
  },
  {
    at: 0.312,
    text: 'Watch. Something fails — and then the only time this whole site runs time backwards.',
  },

  // ── Tata ────────────────────────────────────────────────────────────
  {
    at: 0.356,
    emote: 'thinking',
    text: 'Then four years here. A hundred million people used the things my teams built, and not one of them ever knew we existed. That\u2019s the job, honestly. That\u2019s the whole job.',
  },
  {
    at: 0.406,
    text: "Before we know who you are, you're still allowed to be here. That's the anonymous journey. I built it.",
  },
  { at: 0.436, emote: 'proud', text: 'I built the thing that asks that. Centralised, for the whole company.' },
  {
    at: 0.466,
    text: 'Every light down there is a person about to trust a system with money.',
  },
  {
    at: 0.492,
    emote: 'point',
    text: 'I built this one from nothing. Whole service, from scratch, covering risk across multiple Tata brands. The whole job is to stop them without anyone else noticing.',
  },
  {
    at: 0.534,
    emote: 'tired',
    text: 'This is the machine running hot. Watch the number in the corner. It does not stop.',
  },
  {
    at: 0.562,
    text: "There's no launch party for the invoice that got smaller. I think there should be.",
  },

  // ── Research ────────────────────────────────────────────────────────
  {
    at: 0.588,
    emote: 'point',
    text: "Hang on. There's another thing I was doing this whole time. It's the part I'm proudest of.",
  },
  {
    at: 0.616,
    text: 'In my final year I got interested in whether a model could outline a brain tumour as well as a radiologist can. Turns out: pretty close.',
  },
  {
    at: 0.648,
    text: "One scan isn't enough. Each one sees a different truth about the same tissue. My model reads all four — and trusts each one only where it's actually reliable.",
  },
  { at: 0.678, emote: 'present', text: 'Hold on. We\u2019re going through it.' },
  {
    at: 0.702,
    emote: 'proud',
    text: 'Whole tumour, tumour core, enhancing tumour, edema. Three encoder\u2013decoder models, ensembled by whichever one scores best on each modality.',
  },
  {
    at: 0.732,
    text: 'Then the second paper. I took most of the architecture out and it still worked. That turned out to be a useful thing to know how to do.',
  },
  {
    at: 0.758,
    text: 'Max pooling keeps the loudest signal. Average pooling keeps the general shape. We stopped choosing and used both.',
  },

  // ── Electrolux ──────────────────────────────────────────────────────
  {
    at: 0.79,
    emote: 'present',
    text: "And now I'm here. Core Commerce, end to end. Ask me again in a year and there'll be more to show you.",
  },
  {
    at: 0.845,
    text: 'That one\u2019s public, if you want to read the code. Kotlin, Ktor, Java 21, idempotent discounts, sequence diagrams and all.',
  },

  // ── End ─────────────────────────────────────────────────────────────
  {
    at: 0.9,
    text: 'That\u2019s eight years. Campus, a server room, a city, and a detour inside somebody\u2019s head.',
  },
  {
    at: 0.945,
    text: 'I like building things nobody has to think about.',
  },
  {
    at: 0.978,
    emote: 'goodbye',
    text: "That's me. Thanks for walking with me.",
  },
];

export const TRILINGUAL = [
  'I like building things nobody has to think about.',
  'আমি এমন জিনিস বানাতে ভালোবাসি যা নিয়ে কাউকে ভাবতে হয় না।',
  'मुझे ऐसी चीज़ें बनाना पसंद है जिनके बारे में किसी को सोचना न पड़े।',
];

export function lineAt(progress: number): Line | null {
  let found: Line | null = null;
  for (const l of SCRIPT) {
    if (progress >= l.at) found = l;
    else break;
  }
  return found;
}
