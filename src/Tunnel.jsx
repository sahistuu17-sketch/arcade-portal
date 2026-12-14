// Animated warp tunnel drawn on a canvas. It follows the pointer a little (parallax).
// "lite" mode (weak phones or reduced motion) uses far fewer particles.
import { useEffect, useRef } from 'react'

export default function Tunnel({ lite, still }) {
  const ref = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.5)
    const N = lite ? 90 : 260
    const stars = Array.from({ length: N }, () => ({ a: Math.random() * Math.PI * 2, r: Math.random(), s: 0.15 + Math.random() * 0.5, hue: Math.random() * 360 }))
    let t = 0
    const center = { x: 0, y: 0 }

    function resize() {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove)

    function frame(now) {
      const dt = Math.min(0.05, (now - (frame.last || now)) / 1000)
      frame.last = now
      t += dt
      const maxR = Math.hypot(w, h) * 0.6
      // smooth centre that leans toward the pointer
      center.x += (w / 2 + pointer.current.x * -40 - center.x) * 0.05
      center.y += (h / 2 + pointer.current.y * -30 - center.y) * 0.05

      ctx.fillStyle = 'rgba(7, 6, 15, 0.28)'
      ctx.fillRect(0, 0, w, h)

      // glowing rings that rush toward the viewer
      const rings = lite ? 5 : 9
      for (let i = 0; i < rings; i++) {
        const p = (t * 0.18 + i / rings) % 1
        const r = Math.pow(p, 2.2) * maxR
        ctx.beginPath()
        ctx.arc(center.x, center.y, r, 0, Math.PI * 2)
        ctx.strokeStyle = `hsla(${(t * 30 + i * 40) % 360}, 90%, 60%, ${0.04 + p * 0.22})`
        ctx.lineWidth = 1 + p * 5
        ctx.stroke()
      }

      // star streaks
      for (const s of stars) {
        const prev = s.r
        s.r += s.s * dt * (0.25 + s.r * 2.2)
        if (s.r > 1.05) {
          s.r = 0.01
          s.a = Math.random() * Math.PI * 2
          s.hue = (t * 40 + Math.random() * 120) % 360
          continue
        }
        const r0 = Math.pow(prev, 1.6) * maxR
        const r1 = Math.pow(s.r, 1.6) * maxR
        const cos = Math.cos(s.a + t * 0.05)
        const sin = Math.sin(s.a + t * 0.05)
        ctx.beginPath()
        ctx.moveTo(center.x + cos * r0, center.y + sin * r0)
        ctx.lineTo(center.x + cos * r1, center.y + sin * r1)
        ctx.strokeStyle = `hsla(${s.hue}, 100%, ${60 + s.r * 20}%, ${0.15 + s.r * 0.8})`
        ctx.lineWidth = 0.5 + s.r * 2.6
        ctx.lineCap = 'round'
        ctx.stroke()
      }
      if (!still) raf = requestAnimationFrame(frame)
    }
    ctx.fillStyle = '#07060f'
    ctx.fillRect(0, 0, w, h)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [lite, still])

  return <canvas ref={ref} className="tunnel" aria-hidden="true" />
}
