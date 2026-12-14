// Looping mini-demo of Graphfire: a function is drawn, a shell flies along it and hits the target.
import { useEffect, useRef } from 'react'

const FUNCS = [
  { label: 'y = 2·sin(x)', f: (x) => 1.2 * Math.sin(x * 1.1) },
  { label: 'y = 0.4x − 0.06x²', f: (x) => 0.55 * x - 0.075 * x * x },
  { label: 'y = x·e^(−x/3)', f: (x) => 1.7 * x * Math.exp(-x / 3) * 0.6 },
]

export default function GraphPreview({ paused }) {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    const W = 300
    const H = 190
    c.width = W * 2
    c.height = H * 2
    ctx.scale(2, 2)
    let raf
    let t0 = performance.now()
    let k = 0
    const X0 = 28
    const Y0 = 120
    const sx = 24
    const sy = 28
    function frame(now) {
      const p = ((now - t0) / 3600) % 1
      if ((now - t0) / 3600 >= k + 1) k++
      const fn = FUNCS[k % FUNCS.length]
      ctx.clearRect(0, 0, W, H)
      ctx.strokeStyle = 'rgba(120,230,255,0.13)'
      ctx.lineWidth = 1
      for (let x = X0 % sx; x < W; x += sx) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
      for (let y = Y0 % sy; y < H; y += sy) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }
      ctx.strokeStyle = 'rgba(120,230,255,0.4)'
      ctx.beginPath(); ctx.moveTo(0, Y0); ctx.lineTo(W, Y0); ctx.moveTo(X0, 0); ctx.lineTo(X0, H); ctx.stroke()
      const maxX = 10.5
      const reach = Math.min(1, p / 0.7) * maxX
      // curve
      ctx.strokeStyle = '#5CF2FF'
      ctx.lineWidth = 3
      ctx.shadowColor = '#5CF2FF'
      ctx.shadowBlur = 10
      ctx.beginPath()
      for (let x = 0; x <= reach; x += 0.05) {
        const px = X0 + x * sx
        const py = Y0 - fn.f(x) * sy
        x === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
      }
      ctx.stroke()
      ctx.shadowBlur = 0
      // soldier + target
      ctx.fillStyle = '#FFD60A'
      ctx.fillRect(X0 - 8, Y0 - 14, 12, 14)
      const tx = X0 + 9 * sx
      const ty = Y0 - fn.f(9) * sy
      ctx.fillStyle = '#FF3D71'
      ctx.beginPath(); ctx.arc(tx, ty, 8, 0, 7); ctx.fill()
      // shell
      if (p < 0.7) {
        const px = X0 + reach * sx
        const py = Y0 - fn.f(reach) * sy
        ctx.fillStyle = '#fff'
        ctx.beginPath(); ctx.arc(px, py, 4, 0, 7); ctx.fill()
      } else if (p < 0.95) {
        const e = (p - 0.7) / 0.25
        ctx.strokeStyle = `rgba(255,214,10,${1 - e})`
        ctx.lineWidth = 3
        ctx.beginPath(); ctx.arc(tx, ty, 8 + e * 34, 0, 7); ctx.stroke()
        ctx.fillStyle = `rgba(255,255,255,${1 - e})`
        ctx.font = '800 15px system-ui'
        ctx.fillText('HIT!', tx - 14, ty - 18 - e * 12)
      }
      ctx.fillStyle = '#fff'
      ctx.font = '700 13px ui-monospace, monospace'
      ctx.fillText(fn.label, 12, 18)
      if (!paused) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [paused])
  return <canvas ref={ref} className="pv pv-graph" aria-hidden="true" />
}
