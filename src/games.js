// The list of games shown in the portal. To add a game: add one object here (and a preview in src/previews).
// status: 'live' = opens the game, 'soon' = shows "coming soon".
export const GAMES = [
  {
    id: 'math-arcade',
    name: 'Math Arcade',
    tag: { en: 'Streaks · Bosses · Daily Challenge', ro: 'Streak-uri · Boși · Provocarea zilei' },
    desc: {
      en: 'Beat the clock, chain answers, hit FEVER and fight boss questions.',
      ro: 'Bate cronometrul, înlănțuie răspunsuri, intră în FEVER și învinge întrebările boss.',
    },
    url: 'https://sahistuu17-sketch.github.io/math-arcade/',
    status: 'live',
    hue: 48,
    preview: 'math',
  },
  {
    id: 'graphfire',
    name: 'Graphfire',
    tag: { en: 'Functions · Artillery · Puzzles', ro: 'Funcții · Artilerie · Puzzle-uri' },
    desc: {
      en: 'Write a function, fire it across the battlefield and hit the enemy.',
      ro: 'Scrie o funcție, trage-o peste câmpul de luptă și lovește inamicul.',
    },
    url: 'https://sahistuu17-sketch.github.io/graphfire/',
    status: 'live',
    hue: 190,
    preview: 'graph',
  },
  {
    id: 'construct',
    name: 'Constructa',
    tag: { en: 'Constructions · Sketch to formula', ro: 'Construcții · Desen → formulă' },
    desc: {
      en: 'Build shapes with a ruler and compass, or draw a curve and get its formula.',
      ro: 'Construiește cu rigla și compasul sau desenează o curbă și primești formula ei.',
    },
    url: 'https://sahistuu17-sketch.github.io/constructa/',
    status: 'live',
    hue: 320,
    preview: 'build',
  },
]
