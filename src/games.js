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
    status: 'soon', // change to 'live' after you publish Graphfire
    hue: 190,
    preview: 'graph',
  },
  {
    id: 'construct',
    name: '???',
    tag: { en: 'Constructions · Draw a graph', ro: 'Construcții · Desenează o funcție' },
    desc: {
      en: 'A new kind of geometry puzzle. Build it with the tools you are given.',
      ro: 'Un nou tip de puzzle geometric. Construiește cu uneltele pe care le primești.',
    },
    url: '',
    status: 'soon',
    hue: 320,
    preview: 'build',
  },
]
