// A looping mini-demo of Math Arcade: questions get answered, the streak grows, FEVER explodes.
import { useEffect, useState } from 'react'

const QS = [['7 × 8', 56], ['13 + 29', 42], ['9 × 9', 81], ['64 ÷ 8', 8], ['17 × 6', 102], ['45 − 19', 26], ['12 × 12', 144], ['8 × 7', 56], ['96 ÷ 6', 16], ['23 + 48', 71], ['6 × 14', 84], ['31 + 59', 90]]

export default function MathPreview({ paused }) {
  const [i, setI] = useState(0)
  const [typed, setTyped] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const a = setInterval(() => {
      setTyped(true)
      setTimeout(() => {
        setI((n) => (n + 1) % (QS.length + 1))
        setTyped(false)
      }, 380)
    }, 900)
    return () => clearInterval(a)
  }, [paused])

  const fever = i >= 10
  const [q, a] = QS[Math.min(i, QS.length - 1)]
  return (
    <div className={`pv pv-math ${fever ? 'is-fever' : ''}`}>
      <div className="pv-math-top">
        <span>STREAK</span>
        <b key={i} className="pv-bump">{i}</b>
        <span className="pv-mult">×{Math.min(1 + Math.floor(i / 5), 5)}</span>
      </div>
      <div className="pv-math-q">
        {q} = <span className={typed ? 'pv-ans on' : 'pv-ans'}>{typed ? a : '?'}</span>
      </div>
      <div className="pv-math-bar"><i style={{ width: `${Math.max(12, 100 - ((i * 9) % 90))}%` }} /></div>
      {fever && <div key={i} className="pv-banner">FEVER!</div>}
      {fever && (
        <div className="pv-sparks" aria-hidden="true">
          {Array.from({ length: 14 }, (_, k) => <i key={k} style={{ '--k': k }} />)}
        </div>
      )}
    </div>
  )
}
