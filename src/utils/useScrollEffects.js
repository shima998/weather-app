import { watch, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function getThemeColors(theme, temp) {
  const t = temp ?? 20
  switch (theme) {
    case 'sunny':
      return { r: 0.06, g: 0.10, b: 0.18, a: 1 }
    case 'cloudy':
      return { r: 0.08, g: 0.12, b: 0.18, a: 1 }
    case 'rainy':
      return { r: 0.05, g: 0.08, b: 0.16, a: 1 }
    case 'snow':
      return { r: 0.12, g: 0.16, b: 0.22, a: 1 }
    case 'thunder':
      return { r: 0.04, g: 0.04, b: 0.12, a: 1 }
    case 'fog':
      return { r: 0.10, g: 0.12, b: 0.17, a: 1 }
    default:
      return { r: 0.06, g: 0.10, b: 0.16, a: 1 }
  }
}

function lerpColor(c1, c2, t) {
  return {
    r: c1.r + (c2.r - c1.r) * t,
    g: c1.g + (c2.g - c1.g) * t,
    b: c1.b + (c2.b - c1.b) * t,
    a: c1.a + (c2.a - c1.a) * t,
  }
}

function applyColor(color) {
  document.documentElement.style.setProperty('--scroll-r', String(color.r))
  document.documentElement.style.setProperty('--scroll-g', String(color.g))
  document.documentElement.style.setProperty('--scroll-b', String(color.b))
}

export function useScrollGradient(themeRef, tempRef) {
  let currentColor = getThemeColors(themeRef?.value, tempRef?.value)
  applyColor(currentColor)

  watch([themeRef, tempRef], ([theme, temp]) => {
    const targetColor = getThemeColors(theme, temp)
    const startColor = { ...currentColor }
    const duration = 1.0
    let elapsed = 0

    function animate() {
      elapsed += 0.02
      const t = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      currentColor = lerpColor(startColor, targetColor, eased)
      applyColor(currentColor)
      if (t < 1) requestAnimationFrame(animate)
    }
    animate()
  })
}

export function useTextReveal(refs) {
  onMounted(() => {
    const validRefs = refs.filter(r => r?.value).map(r => r.value)
    validRefs.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => {
          gsap.from(el, {
            y: 40, opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'all'
          })
        },
        once: true
      })
    })
  })
}
