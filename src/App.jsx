import { useEffect, useMemo, useRef, useState } from 'react'
import { GAMES } from './games.js'
import Tunnel from './Tunnel.jsx'
import MathPreview from './previews/MathPreview.jsx'
import GraphPreview from './previews/GraphPreview.jsx'
import BuildPreview from './previews/BuildPreview.jsx'

const PREVIEWS = { math: MathPreview, graph: GraphPreview, build: BuildPreview }

const T = {
  en: { title: 'MATH ARCADE', sub: 'Pick a game. Beat the score.', play: 'PLAY', soon: 'COMING SOON', by: 'Built by Vlad', pick: 'CHOOSE YOUR GAME', lite: 'Lite mode', full: 'Full effects' },
  ro: { title: 'MATH ARCADE', sub: 'Alege un joc. Bate scorul.', play: 'JOACĂ', soon: 'CURÂND', by: 'Făcut de Vlad', pick: 'ALEGE JOCUL', lite: 'Mod lite', full: 'Efecte complete' },
}

function detectLite() {
  try {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const weak = (navigator.hardwareConcurrency || 8) <= 4
    return reduce || weak
  } catch {
    return false
  }
}

function initialLang() {
  try {
    const s = localStorage.getItem('portal:lang')
    if (s) return s
  } catch { /* ignore */ }
  return (navigator.language || 'en').toLowerCase().startsWith('ro') ? 'ro' : 'en'
}

function Card({ game, lang, lite, onOpen }) {
  const ref = useRef(null)
  const [hover, setHover] = useState(false)
  const Preview = PREVIEWS[game.preview]
  const t = T[lang]
  const live = game.status === 'live'

  function move(e) {
    if (lite) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-py * 14).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(px * 18).toFixed(2)}deg`)
    el.style.setProperty('--gx', `${(px + 0.5) * 100}%`)
    el.style.setProperty('--gy', `${(py + 0.5) * 100}%`)
  }
  function leave() {
    setHover(false)
    const el = ref.current
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <button
      ref={ref}
      type="button"
      className={`card ${live ? 'live' : 'soon'} ${hover ? 'hover' : ''}`}
      style={{ '--hue': game.hue }}
      onPointerMove={move}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={leave}
      onClick={(e) => onOpen(game, e)}
      aria-label={`${game.name} — ${live ? t.play : t.soon}`}
    >
      <span className="card-glow" />
      <span className="card-screen">
        <Preview paused={lite && !hover} />
        {!live && <span className="card-lock">{t.soon}</span>}
      </span>
      <span className="card-body">
        <span className="card-tag">{game.tag[lang]}</span>
        <span className="card-name">{game.name}</span>
        <span className="card-desc">{game.desc[lang]}</span>
        <span className="card-cta">{live ? `${t.play} ▶` : t.soon}</span>
      </span>
    </button>
  )
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const [lite, setLite] = useState(detectLite)
  const [warp, setWarp] = useState(null)
  const t = T[lang]
  const root = useRef(null)

  useEffect(() => {
    try { localStorage.setItem('portal:lang', lang) } catch { /* ignore */ }
    document.documentElement.lang = lang
  }, [lang])

  // gentle parallax on the title
  useEffect(() => {
    if (lite) return undefined
    const el = root.current
    const move = (e) => {
      el.style.setProperty('--mx', ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3))
      el.style.setProperty('--my', ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3))
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [lite])

  const stars = useMemo(() => Array.from({ length: 22 }, (_, i) => i), [])

  function open(game, e) {
    if (game.status !== 'live' || !game.url) {
      const el = e.currentTarget
      el.classList.remove('shake')
      void el.offsetWidth
      el.classList.add('shake')
      return
    }
    setWarp({ x: e.clientX, y: e.clientY, hue: game.hue })
    setTimeout(() => { window.location.href = game.url }, lite ? 150 : 650)
  }

  return (
    <div className="portal" ref={root} data-lite={lite}>
      <Tunnel lite={lite} />
      <div className="vignette" />
      <div className="floaters" aria-hidden="true">
        {stars.map((i) => (
          <span key={i} style={{ '--i': i }}>{['+', '−', '×', '÷', '=', 'π', '∑', '√', '∞', 'x²'][i % 10]}</span>
        ))}
      </div>

      <header className="top">
        <div className="brand">
          <span className="logo">∑</span>
          <h1 className="title" data-text={t.title}>{t.title}</h1>
        </div>
        <p className="sub">{t.sub}</p>
        <div className="tools">
          <button type="button" onClick={() => setLang(lang === 'ro' ? 'en' : 'ro')} className="chip">{lang === 'ro' ? 'EN' : 'RO'}</button>
          <button type="button" onClick={() => setLite(!lite)} className="chip">{lite ? t.full : t.lite}</button>
        </div>
      </header>

      <main className="stage">
        <h2 className="pick">{t.pick}</h2>
        <div className="grid">
          {GAMES.map((g) => <Card key={g.id} game={g} lang={lang} lite={lite} onOpen={open} />)}
        </div>
      </main>

      <footer className="foot">{t.by}</footer>

      {warp && (
        <div className="warp" style={{ '--x': `${warp.x}px`, '--y': `${warp.y}px`, '--hue': warp.hue }} />
      )}
    </div>
  )
}
