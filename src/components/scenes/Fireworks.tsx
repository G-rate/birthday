import { useEffect, useRef } from 'react'
import { useExperience } from '../../context/Experience'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  hue: number
  size: number
  heart: boolean
}

type Rocket = {
  x: number
  y: number
  vy: number
  target: number
  hue: number
  heart: boolean
}

export function Fireworks() {
  const { dict, t } = useExperience()
  const reduced = usePrefersReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    const rockets: Rocket[] = []
    const parts: Particle[] = []
    let raf = 0
    let lastLaunch = 0
    let launched = 0
    let finale = false
    let running = true

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const burst = (x: number, y: number, hue: number, heart: boolean) => {
      const n = reduced ? 24 : heart ? 90 : 70
      for (let i = 0; i < n; i++) {
        const a = heart ? heartAngle(i, n) : (Math.PI * 2 * i) / n + Math.random() * 0.2
        const sp = heart ? 1.6 + Math.random() : 1.2 + Math.random() * 2.4
        parts.push({
          x,
          y,
          vx: Math.cos(a) * sp * (heart ? 2.2 : 2.8),
          vy: Math.sin(a) * sp * (heart ? 2.2 : 2.8),
          life: 1,
          hue,
          size: heart ? 2.2 : 1.6,
          heart,
        })
      }
    }

    const loop = (t: number) => {
      if (!running) return
      ctx.fillStyle = 'rgba(11, 16, 32, 0.22)'
      ctx.fillRect(0, 0, w, h)

      drawStars(ctx, w, h)
      drawMoon(ctx, w)

      if (!reduced && t - lastLaunch > (finale ? 900 : 700) && launched < 28) {
        lastLaunch = t
        launched += 1
        const heart = launched > 18 || launched % 5 === 0
        rockets.push({
          x: w * (0.18 + Math.random() * 0.64),
          y: h,
          vy: -(7.5 + Math.random() * 2.5),
          target: h * (0.18 + Math.random() * 0.28),
          hue: [42, 350, 265, 200][launched % 4],
          heart,
        })
        if (launched === 22) finale = true
      }

      if (finale && launched === 22) {
        burst(w / 2, h * 0.38, 350, true)
        launched = 23
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]
        r.y += r.vy
        ctx.fillStyle = `hsl(${r.hue} 80% 75%)`
        ctx.beginPath()
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2)
        ctx.fill()
        if (r.y <= r.target) {
          burst(r.x, r.y, r.hue, r.heart)
          rockets.splice(i, 1)
        }
      }

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.028
        p.vx *= 0.992
        p.life -= 0.008
        if (p.life <= 0) {
          parts.splice(i, 1)
          continue
        }
        ctx.globalAlpha = Math.max(p.life, 0)
        ctx.fillStyle = p.heart ? `hsl(${p.hue} 70% 72%)` : `hsl(${p.hue} 85% 68%)`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return (
    <section id="finale" className="relative min-h-svh overflow-hidden bg-night py-32 text-cream">
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="relative z-10 mx-auto max-w-2xl px-5 pt-16 text-center">
        <p className="font-display text-4xl text-cream sm:text-6xl">{t(dict.fireworks.title)}</p>
        <p className="mt-6 text-lg text-cream/75">{dict.fireworks.deserve}</p>
        <p className="font-script mt-10 whitespace-pre-line text-2xl text-gold">{t(dict.fireworks.thankYou)}</p>
      </div>
    </section>
  )
}

function heartAngle(i: number, n: number) {
  const t = (Math.PI * 2 * i) / n
  const x = 16 * Math.sin(t) ** 3
  const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
  return Math.atan2(y, x)
}

function drawMoon(ctx: CanvasRenderingContext2D, w: number) {
  ctx.beginPath()
  ctx.fillStyle = 'rgba(244, 228, 188, 0.85)'
  ctx.arc(w - 56, 128, 28, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.fillStyle = 'rgba(11, 16, 32, 0.35)'
  ctx.arc(w - 46, 122, 22, 0, Math.PI * 2)
  ctx.fill()
}

function drawStars(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = 'rgba(255,255,255,0.55)'
  for (let i = 0; i < 80; i++) {
    const x = (i * 97) % w
    const y = (i * 53) % (h * 0.7)
    ctx.fillRect(x, y, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1)
  }
}
