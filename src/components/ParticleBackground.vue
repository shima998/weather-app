<template>
  <canvas ref="canvasRef" class="particle-canvas" />
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'

const props = defineProps({
  theme: { type: String, default: 'sunny' },
  intensity: { type: Number, default: 1 },
})

const canvasRef = ref(null)
let animFrameId = null
let particles = []
let ctx = null
let w = 0, h = 0

class Particle {
  constructor(type) {
    this.type = type
    this.reset(true)
  }

  reset(initial = false) {
    if (this.type === 'rain') {
      this.x = Math.random() * w
      this.y = initial ? Math.random() * h * -1 : -10
      this.length = 12 + Math.random() * 10
      this.speed = 8 + Math.random() * 6
      this.opacity = 0.2 + Math.random() * 0.3
      this.wind = -0.5 + Math.random() * 1
    } else if (this.type === 'snow') {
      this.x = Math.random() * w
      this.y = initial ? Math.random() * h * -1 : -10
      this.r = 2 + Math.random() * 4
      this.speed = 0.5 + Math.random() * 1.5
      this.opacity = 0.3 + Math.random() * 0.5
      this.wind = -0.3 + Math.random() * 0.6
      this.phase = Math.random() * Math.PI * 2
    } else if (this.type === 'sunbeam') {
      this.x = Math.random() * w * 0.5 + w * 0.25
      this.y = initial ? Math.random() * h * 0.2 : -20
      this.r = 1 + Math.random() * 3
      this.speed = 0.2 + Math.random() * 0.4
      this.opacity = 0.05 + Math.random() * 0.15
      this.driftX = (Math.random() - 0.5) * 0.3
    } else if (this.type === 'star') {
      this.x = Math.random() * w
      this.y = Math.random() * h * 0.6
      this.r = 0.5 + Math.random() * 1.5
      this.opacity = 0.2 + Math.random() * 0.6
      this.twinkleSpeed = 0.5 + Math.random() * 1
      this.phase = Math.random() * Math.PI * 2
    } else if (this.type === 'sparkle') {
      this.x = Math.random() * w
      this.y = Math.random() * h
      this.r = 1 + Math.random() * 2
      this.opacity = 0
      this.life = 0
      this.maxLife = 60 + Math.random() * 120
      this.phase = Math.random() * Math.PI * 2
    } else if (this.type === 'aurora') {
      this.x = initial ? Math.random() * w : -200
      this.y = 50 + Math.random() * h * 0.25
      this.w = 200 + Math.random() * 300
      this.h = 40 + Math.random() * 60
      this.speed = 0.15 + Math.random() * 0.25
      this.opacity = 0.02 + Math.random() * 0.03
      this.hue = Math.random() * 60 + (Math.random() > 0.5 ? 200 : 280)
    } else if (this.type === 'cloud' || this.type === 'fog') {
      this.x = initial ? Math.random() * w : -100
      this.y = 20 + Math.random() * h * 0.4
      this.w = 80 + Math.random() * 150
      this.h = 20 + Math.random() * 30
      this.speed = 0.2 + Math.random() * 0.4
      this.opacity = 0.04 + Math.random() * 0.06
    } else if (this.type === 'lightning') {
      this.x = 50 + Math.random() * (w - 100)
      this.y = 0
      this.flash = 0
      this.phase = Math.random() * 5
    }
  }

  update() {
    if (this.type === 'rain') {
      this.x += this.wind
      this.y += this.speed
      if (this.y > h + 10) this.reset()
    } else if (this.type === 'snow') {
      this.x += this.wind + Math.sin(this.phase + this.y * 0.01) * 0.3
      this.y += this.speed
      this.phase += 0.02
      if (this.y > h + 10) this.reset()
    } else if (this.type === 'sunbeam') {
      this.y += this.speed
      this.x += this.driftX
      if (this.y > h * 0.3) { this.y = -20; this.x = Math.random() * w * 0.5 + w * 0.25 }
    } else if (this.type === 'star') {
      this.opacity = 0.2 + Math.sin(Date.now() * 0.001 * this.twinkleSpeed + this.phase) * 0.4
    } else if (this.type === 'sparkle') {
      this.life++
      this.opacity = Math.sin((this.life / this.maxLife) * Math.PI) * 0.8
      this.y -= 0.2
      this.x += Math.sin(this.phase + this.life * 0.05) * 0.3
      if (this.life > this.maxLife) this.reset()
    } else if (this.type === 'aurora') {
      this.x += this.speed
      this.opacity = 0.02 + Math.sin(Date.now() * 0.0003 + this.phase) * 0.015
      if (this.x > w + 300) this.reset(true)
    } else if (this.type === 'cloud' || this.type === 'fog') {
      this.x += this.speed
      if (this.x > w + 100) this.reset(true)
    } else if (this.type === 'lightning') {
      const t = Date.now() / 1000
      const cycle = (t + this.phase) % 6
      this.flash = cycle < 0.1 ? 0.15 : cycle < 0.15 ? 0 : cycle < 0.2 ? 0.08 : 0
    }
  }

  draw(ctx) {
    if (this.type === 'rain') {
      ctx.beginPath()
      ctx.moveTo(this.x, this.y)
      ctx.lineTo(this.x - 2, this.y + this.length)
      ctx.strokeStyle = `rgba(148, 163, 184, ${this.opacity})`
      ctx.lineWidth = 1
      ctx.stroke()
    } else if (this.type === 'snow') {
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`
      ctx.fill()
    } else if (this.type === 'sunbeam') {
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(251, 191, 36, ${this.opacity})`
      ctx.fill()
    } else if (this.type === 'star') {
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(241, 245, 249, ${this.opacity})`
      ctx.fill()
    } else if (this.type === 'sparkle') {
      ctx.save()
      ctx.translate(this.x, this.y)
      ctx.rotate(Date.now() * 0.001 + this.phase)
      ctx.beginPath()
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2
        const r2 = this.r
        ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2)
        ctx.lineTo(Math.cos(a + Math.PI / 4) * r2 * 0.3, Math.sin(a + Math.PI / 4) * r2 * 0.3)
      }
      ctx.closePath()
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`
      ctx.fill()
      ctx.restore()
    } else if (this.type === 'aurora') {
      const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.w * 0.5)
      grad.addColorStop(0, `hsla(${this.hue}, 80%, 70%, ${this.opacity})`)
      grad.addColorStop(0.5, `hsla(${this.hue + 20}, 70%, 50%, ${this.opacity * 0.5})`)
      grad.addColorStop(1, `hsla(${this.hue + 40}, 60%, 30%, 0)`)
      ctx.fillStyle = grad
      ctx.fillRect(this.x - this.w * 0.5, this.y - this.h * 0.5, this.w, this.h)
    } else if (this.type === 'cloud' || this.type === 'fog') {
      ctx.beginPath()
      ctx.ellipse(this.x, this.y, this.w / 2, this.h / 2, 0, 0, Math.PI * 2)
      ctx.fillStyle = this.type === 'cloud'
        ? `rgba(148, 163, 184, ${this.opacity})`
        : `rgba(148, 163, 184, ${this.opacity * 0.5})`
      ctx.fill()
    }
  }
}

function initParticles() {
  particles = []
  const theme = props.theme
  const int = props.intensity

  if (theme === 'rainy') {
    const count = Math.floor(80 * int)
    for (let i = 0; i < count; i++) particles.push(new Particle('rain'))
    for (let i = 0; i < 2; i++) particles.push(new Particle('aurora'))
  } else if (theme === 'snow') {
    const count = Math.floor(60 * int)
    for (let i = 0; i < count; i++) particles.push(new Particle('snow'))
    for (let i = 0; i < 8; i++) particles.push(new Particle('sparkle'))
  } else if (theme === 'sunny') {
    for (let i = 0; i < 20; i++) particles.push(new Particle('sunbeam'))
    for (let i = 0; i < 6; i++) particles.push(new Particle('sparkle'))
  } else if (theme === 'night') {
    for (let i = 0; i < 50; i++) particles.push(new Particle('star'))
    for (let i = 0; i < 4; i++) particles.push(new Particle('aurora'))
    for (let i = 0; i < 10; i++) particles.push(new Particle('sparkle'))
  } else if (theme === 'cloudy') {
    for (let i = 0; i < 8; i++) particles.push(new Particle('cloud'))
    for (let i = 0; i < 2; i++) particles.push(new Particle('aurora'))
  } else if (theme === 'fog') {
    for (let i = 0; i < 10; i++) particles.push(new Particle('fog'))
  } else if (theme === 'thunder') {
    for (let i = 0; i < 4; i++) particles.push(new Particle('lightning'))
    for (let i = 0; i < 80; i++) particles.push(new Particle('rain'))
    for (let i = 0; i < 3; i++) particles.push(new Particle('aurora'))
  }
}

function resize() {
  if (!canvasRef.value) return
  w = canvasRef.value.width = window.innerWidth
  h = canvasRef.value.height = window.innerHeight
}

function animate() {
  if (!ctx) return
  ctx.clearRect(0, 0, w, h)

  for (const p of particles) {
    p.update()
    p.draw(ctx)
  }

  if (props.theme === 'thunder') {
    const flash = particles.filter(p => p.type === 'lightning').reduce((max, p) => Math.max(max, p.flash), 0)
    if (flash > 0) {
      ctx.fillStyle = `rgba(255, 255, 255, ${flash})`
      ctx.fillRect(0, 0, w, h)
    }
  }

  animFrameId = requestAnimationFrame(animate)
}

function start() {
  if (!canvasRef.value) return
  ctx = canvasRef.value.getContext('2d')
  resize()
  initParticles()
  if (animFrameId) cancelAnimationFrame(animFrameId)
  animate()
}

watch(() => props.theme, () => {
  if (ctx) start()
})

onMounted(() => {
  start()
  window.addEventListener('resize', resize)
})

onBeforeUnmount(() => {
  if (animFrameId) cancelAnimationFrame(animFrameId)
  window.removeEventListener('resize', resize)
})
</script>

<style scoped>
.particle-canvas {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 0;
}
</style>
