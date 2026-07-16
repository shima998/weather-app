<template>
  <div class="lottie-icon" :style="containerStyle" ref="containerRef">
    <div ref="playerRef" class="lottie-player" />
    <div v-if="!loaded" class="lottie-fallback">
      <WeatherIcon :main="main" :size="size" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, computed } from 'vue'
import lottie from 'lottie-web'
import WeatherIcon from './WeatherIcon.vue'

const props = defineProps({
  main: { type: String, default: 'Clear' },
  size: { type: String, default: 'md' },
  autoplay: { type: Boolean, default: true },
  loop: { type: Boolean, default: true },
})

const containerRef = ref(null)
const playerRef = ref(null)
const loaded = ref(false)
let animInstance = null

const LOTTIE_URLS = {
  'Clear': 'https://assets1.lottiefiles.com/packages/lf20_jcikwtux.json',
  'Clouds': 'https://assets9.lottiefiles.com/packages/lf20_ma0pvhhd.json',
  'Rain': 'https://assets8.lottiefiles.com/packages/lf20_zbkih2vb.json',
  'Drizzle': 'https://assets8.lottiefiles.com/packages/lf20_zbkih2vb.json',
  'Snow': 'https://assets7.lottiefiles.com/packages/lf20_wmlkpmqj.json',
  'Thunderstorm': 'https://assets6.lottiefiles.com/packages/lf20_yyy9kf5t.json',
  'Night': 'https://assets5.lottiefiles.com/packages/lf20_abxozkzr.json',
  'Fog': 'https://assets4.lottiefiles.com/packages/lf20_abxozkzr.json',
  'Mist': 'https://assets4.lottiefiles.com/packages/lf20_abxozkzr.json',
  'Haze': 'https://assets4.lottiefiles.com/packages/lf20_abxozkzr.json',
}

const containerStyle = computed(() => {
  const sizes = { sm: 40, md: 80, lg: 120 }
  const px = sizes[props.size] || 80
  return { width: `${px}px`, height: `${px}px` }
})

async function loadAnimation() {
  const url = LOTTIE_URLS[props.main]
  if (!url || !playerRef.value) { loaded.value = false; return }

  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error('Failed to load Lottie')

    const animationData = await response.json()
    if (animInstance) animInstance.destroy()

    animInstance = lottie.loadAnimation({
      container: playerRef.value,
      renderer: 'svg',
      loop: props.loop,
      autoplay: props.autoplay,
      animationData,
    })
    loaded.value = true
  } catch {
    loaded.value = false
  }
}

watch(() => props.main, () => { loadAnimation() })

onMounted(() => { loadAnimation() })

onBeforeUnmount(() => {
  if (animInstance) animInstance.destroy()
})
</script>

<style scoped>
.lottie-icon {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.lottie-player {
  width: 100%;
  height: 100%;
}

.lottie-fallback {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
