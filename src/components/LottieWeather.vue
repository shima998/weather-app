<template>
  <div ref="container" class="lottie-weather" :style="{ width: sizePx + 'px', height: sizePx + 'px' }" />
</template>

<script setup>
import { ref, onMounted, watch, onBeforeUnmount } from 'vue'
import lottie from 'lottie-web'

const props = defineProps({
  main: { type: String, default: 'Clear' },
  size: { type: [Number, String], default: 80 }
})

const container = ref(null)
let animInstance = null

function getLottieData(main) {
  const size = 100
  switch (main) {
    case 'Clear': return sunData(size)
    case 'Clouds':
    case 'Cloudy': return cloudData(size)
    case 'Rain':
    case 'Drizzle': return rainData(size)
    case 'Thunderstorm': return thunderData(size)
    case 'Snow': return snowData(size)
    case 'Fog':
    case 'Mist':
    case 'Haze': return fogData(size)
    default: return cloudData(size)
  }
}

function loadAnim() {
  if (!container.value) return
  if (animInstance) { animInstance.destroy(); animInstance = null }
  container.value.innerHTML = ''
  animInstance = lottie.loadAnimation({
    container: container.value,
    renderer: 'svg',
    loop: true,
    autoplay: true,
    animationData: getLottieData(props.main)
  })
}

onMounted(loadAnim)
watch(() => props.main, loadAnim)
onBeforeUnmount(() => { if (animInstance) { animInstance.destroy() } })

const sizePx = Number(props.size)

function sunData(s) {
  const cx = s / 2, cy = s / 2, r = s * 0.18, rayLen = s * 0.26
  return {
    v: '5.7.0', fr: 30, ip: 0, op: 90,
    w: s, h: s,
    layers: [{
      ddd: 0, ind: 0, ty: 4,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [{ t: 0, s: [0], o: { x: 0, y: 0 }, i: { x: 1, y: 1 } }, { t: 90, s: [360] }] },
        p: { a: 0, k: [cx, cy, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [{
        ty: 'gr',
        it: [
          { ty: 'sr', d: 1, sy: r, p: { a: 0, k: [0, 0] }, r: 0, pt: 8, ix: 1 },
          { ty: 'st', c: { a: 0, k: [1, 0.75, 0.14, 1] }, w: 2, lc: 1, lj: 1 },
          { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 } }
        ]
      }, {
        ty: 'el', s: [r * 2, r * 2], p: { a: 0, k: [0, 0] },
        ks: { o: { a: 0, k: 100 } }
      }, {
        ty: 'fl', c: { a: 0, k: [1, 0.78, 0.13, 1] }, r: 1
      }]
    }, {
      ddd: 0, ind: 1, ty: 4,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [80], o: { x: 0, y: 0 }, i: { x: 1, y: 1 } }, { t: 30, s: [30] }, { t: 60, s: [80] }, { t: 90, s: [80] }] },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [cx, cy - r - rayLen * 0.5, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [{
        ty: 'el', s: [4, rayLen], p: { a: 0, k: [0, 0] },
        ks: { o: { a: 0, k: 100 } }
      }, {
        ty: 'fl', c: { a: 0, k: [1, 0.75, 0.14, 1] }, r: 1
      }]
    }]
  }
}

function cloudData(s) {
  const cx = s / 2, cy = s / 2
  return {
    v: '5.7.0', fr: 30, ip: 0, op: 60,
    w: s, h: s,
    layers: [{
      ddd: 0, ind: 0, ty: 4,
      ks: {
        o: { a: 0, k: 100 },
        p: { a: 1, k: [{ t: 0, s: [cx, cy, 0] }, { t: 30, s: [cx + 3, cy, 0] }, { t: 60, s: [cx, cy, 0] }] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        { ty: 'el', s: [s * 0.45, s * 0.3], p: { a: 0, k: [-8, 6] }, ks: { o: { a: 0, k: 100 } } },
        { ty: 'el', s: [s * 0.35, s * 0.25], p: { a: 0, k: [16, -2] }, ks: { o: { a: 0, k: 100 } } },
        { ty: 'el', s: [s * 0.25, s * 0.2], p: { a: 0, k: [-24, -4] }, ks: { o: { a: 0, k: 100 } } },
        { ty: 'fl', c: { a: 0, k: [0.65, 0.72, 0.8, 0.55] }, r: 1 }
      ]
    }]
  }
}

function rainData(s) {
  const cx = s / 2, cy = s / 2
  return {
    v: '5.7.0', fr: 30, ip: 0, op: 45,
    w: s, h: s,
    layers: [{
      ddd: 0, ind: 0, ty: 4,
      ks: { o: { a: 0, k: 100 }, p: { a: 0, k: [cx, cy - 6, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } },
      shapes: [
        { ty: 'el', s: [s * 0.4, s * 0.26], p: { a: 0, k: [-4, 0] }, ks: { o: { a: 0, k: 100 } } },
        { ty: 'el', s: [s * 0.3, s * 0.2], p: { a: 0, k: [14, -6] }, ks: { o: { a: 0, k: 100 } } },
        { ty: 'el', s: [s * 0.2, s * 0.15], p: { a: 0, k: [-20, -6] }, ks: { o: { a: 0, k: 100 } } },
        { ty: 'fl', c: { a: 0, k: [0.5, 0.55, 0.65, 0.6] }, r: 1 }
      ]
    }, {
      ddd: 0, ind: 1, ty: 4,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [0] }, { t: 10, s: [100] }, { t: 35, s: [100] }, { t: 45, s: [0] }] },
        p: { a: 1, k: [{ t: 0, s: [cx - 15, cy + 8, 0] }, { t: 45, s: [cx - 15, cy + 30, 0] }] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        { ty: 'el', s: [2, 10], p: { a: 0, k: [0, 0] }, ks: { o: { a: 0, k: 100 } } },
        { ty: 'fl', c: { a: 0, k: [0.55, 0.6, 0.7, 0.8] }, r: 1 }
      ]
    }, {
      ddd: 0, ind: 2, ty: 4,
      ks: {
        o: { a: 1, k: [{ t: 10, s: [0] }, { t: 20, s: [100] }, { t: 40, s: [100] }, { t: 55, s: [0] }] },
        p: { a: 1, k: [{ t: 10, s: [cx + 8, cy + 6, 0] }, { t: 55, s: [cx + 8, cy + 30, 0] }] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        { ty: 'el', s: [2, 8], p: { a: 0, k: [0, 0] }, ks: { o: { a: 0, k: 100 } } },
        { ty: 'fl', c: { a: 0, k: [0.55, 0.6, 0.7, 0.8] }, r: 1 }
      ]
    }]
  }
}

function thunderData(s) {
  const cx = s / 2, cy = s / 2
  return {
    v: '5.7.0', fr: 30, ip: 0, op: 90,
    w: s, h: s,
    layers: [{
      ddd: 0, ind: 0, ty: 4,
      ks: { o: { a: 0, k: 100 }, p: { a: 0, k: [cx, cy - 6, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } },
      shapes: [{ ty: 'el', s: [s * 0.4, s * 0.26], p: { a: 0, k: [-4, 0] }, ks: { o: { a: 0, k: 100 } } }, { ty: 'el', s: [s * 0.3, s * 0.2], p: { a: 0, k: [14, -6] }, ks: { o: { a: 0, k: 100 } } }, { ty: 'el', s: [s * 0.2, s * 0.15], p: { a: 0, k: [-20, -6] }, ks: { o: { a: 0, k: 100 } } }, { ty: 'fl', c: { a: 0, k: [0.3, 0.35, 0.45, 0.7] }, r: 1 }]
    }, {
      ddd: 0, ind: 1, ty: 4,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [0] }, { t: 5, s: [100] }, { t: 10, s: [0] }, { t: 30, s: [0] }, { t: 35, s: [100] }, { t: 40, s: [0] }] },
        p: { a: 1, k: [{ t: 0, s: [cx + 4, cy + 4, 0] }, { t: 40, s: [cx + 4, cy + 4, 0] }] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [{
        ty: 'sh',
        ks: { a: 0, k: { v: [[-4, -8], [0, -2], [-2, 0], [4, 8], [0, 2], [2, 0]], i: [[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]], o: [[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]] } }
      }, { ty: 'fl', c: { a: 0, k: [0.98, 0.75, 0.14, 1] }, r: 1 }]
    }]
  }
}

function snowData(s) {
  const cx = s / 2, cy = s / 2
  return {
    v: '5.7.0', fr: 30, ip: 0, op: 60,
    w: s, h: s,
    layers: [{
      ddd: 0, ind: 0, ty: 4,
      ks: { o: { a: 0, k: 100 }, p: { a: 0, k: [cx, cy - 6, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } },
      shapes: [{ ty: 'el', s: [s * 0.4, s * 0.26], p: { a: 0, k: [-4, 0] }, ks: { o: { a: 0, k: 100 } } }, { ty: 'el', s: [s * 0.3, s * 0.2], p: { a: 0, k: [14, -6] }, ks: { o: { a: 0, k: 100 } } }, { ty: 'el', s: [s * 0.2, s * 0.15], p: { a: 0, k: [-20, -6] }, ks: { o: { a: 0, k: 100 } } }, { ty: 'fl', c: { a: 0, k: [0.88, 0.92, 0.96, 0.6] }, r: 1 }]
    }, {
      ddd: 0, ind: 1, ty: 4,
      ks: {
        o: { a: 1, k: [{ t: 0, s: [0] }, { t: 15, s: [100] }, { t: 50, s: [100] }, { t: 60, s: [0] }] },
        p: { a: 1, k: [{ t: 0, s: [cx - 12, cy + 6, 0] }, { t: 60, s: [cx - 12, cy + 32, 0] }] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
        r: { a: 1, k: [{ t: 0, s: [0] }, { t: 60, s: [360] }] }
      },
      shapes: [{ ty: 'el', s: [4, 4], p: { a: 0, k: [0, 0] }, ks: { o: { a: 0, k: 100 } } }, { ty: 'fl', c: { a: 0, k: [1, 1, 1, 1] }, r: 1 }]
    }]
  }
}

function fogData(s) {
  const cx = s / 2, cy = s / 2
  return {
    v: '5.7.0', fr: 30, ip: 0, op: 90,
    w: s, h: s,
    layers: [1,2,3].map(i => ({
      ddd: 0, ind: i, ty: 4,
      ks: {
        o: { a: 0, k: 60 },
        p: { a: 1, k: [{ t: 0, s: [cx - 20, cy - 10 + i * 10, 0] }, { t: 45, s: [cx + 20, cy - 10 + i * 10, 0] }, { t: 90, s: [cx - 20, cy - 10 + i * 10, 0] }] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        { ty: 'el', s: [60, 8], p: { a: 0, k: [0, 0] }, ks: { o: { a: 0, k: 100 } } },
        { ty: 'fl', c: { a: 0, k: [0.7, 0.74, 0.8, 0.3] }, r: 1 }
      ]
    }))
  }
}
</script>

<style scoped>
.lottie-weather {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.lottie-weather :deep(svg) {
  width: 100% !important;
  height: 100% !important;
}
</style>
