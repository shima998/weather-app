<template>
  <span ref="textRef" class="animated-text" :class="animation">
    <slot />
  </span>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { gsap } from 'gsap'

const props = defineProps({
  animation: { type: String, default: 'fade-up' },
  delay: { type: Number, default: 0 },
  duration: { type: Number, default: 0.5 },
  stagger: { type: Number, default: 0.04 }
})

const textRef = ref(null)

onMounted(() => {
  nextTick(() => {
    const el = textRef.value
    if (!el) return

    const text = el.textContent || ''
    el.textContent = ''
    const chars = text.split('')
    el.textContent = text

    switch (props.animation) {
      case 'fade-up':
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: props.duration,
          delay: props.delay,
          ease: 'power3.out'
        })
        break
      case 'sticky':
        el.innerHTML = ''
        const words = text.split(/(\s+)/)
        const wordSpans = words.map((w) => {
          const span = document.createElement('span')
          span.textContent = w
          span.style.display = 'inline-block'
          span.style.whiteSpace = 'pre-wrap'
          el.appendChild(span)
          return span
        })
        gsap.from(wordSpans, {
          y: 40, opacity: 0,
          duration: props.duration * 1.2,
          stagger: { each: 0.08, from: 'start' },
          delay: props.delay,
          ease: 'back.out(1.2)',
          clearProps: 'all'
        })
        break
      case 'split':
        el.innerHTML = ''
        const spans = chars.map(c => {
          const span = document.createElement('span')
          span.textContent = c === ' ' ? '\u00A0' : c
          span.style.display = 'inline-block'
          el.appendChild(span)
          return span
        })
        gsap.from(spans, {
          y: 30,
          rotateX: -90,
          opacity: 0,
          duration: props.duration,
          stagger: props.stagger,
          delay: props.delay,
          ease: 'back.out(1.7)'
        })
        break
      case 'typewriter':
        el.textContent = ''
        let i = 0
        const typeInterval = setInterval(() => {
          if (i < chars.length) {
            el.textContent += chars[i]
            i++
          } else {
            clearInterval(typeInterval)
          }
        }, 40 + props.delay * 1000)
        break
      case 'glow':
        gsap.from(el, {
          opacity: 0,
          textShadow: '0 0 0px rgba(56,189,248,0)',
          duration: props.duration,
          delay: props.delay,
          ease: 'power2.out'
        })
        break
      default:
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: props.duration,
          delay: props.delay,
          ease: 'power3.out'
        })
    }
  })
})
</script>

<style scoped>
.animated-text {
  display: inline-block;
}
</style>
