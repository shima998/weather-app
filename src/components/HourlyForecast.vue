<template>
  <div class="hourly glass" v-if="store.hourly.length > 0" ref="rootRef">
    <h3 class="section-title">📊 پیش‌بینی ساعتی</h3>
    <div class="hourly-scroll">
      <button
        v-for="(h, i) in store.hourly"
        :key="i"
        class="hourly-item"
        :class="{ now: i === 0 }">
        <span class="hourly-time">{{ formatHour(h.dt) }}</span>
        <LottieIcon :main="h.main" size="sm" />
        <span class="hourly-temp">{{ store.tempDisplay(h.temp) }}</span>
        <div class="hourly-bar" v-if="maxTemp > minTemp">
          <div class="hourly-bar-fill" :style="{ height: barHeight(h.temp) + '%' }" />
        </div>
        <span class="hourly-status">{{ h.description }}</span>
        <span class="hourly-pop" v-if="h.pop > 0">☔ {{ Math.round(h.pop * 100) }}%</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { gsap } from 'gsap'
import { useWeatherStore } from '../stores/weatherStore.js'
import LottieIcon from './LottieIcon.vue'

const store = useWeatherStore()

const rootRef = ref(null)

const minTemp = computed(() => Math.min(...store.hourly.map(h => h.temp)))
const maxTemp = computed(() => Math.max(...store.hourly.map(h => h.temp)))

function barHeight(temp) {
  const range = maxTemp.value - minTemp.value || 1
  return ((temp - minTemp.value) / range) * 100
}

onMounted(() => {
  nextTick(() => {
    const items = rootRef.value?.querySelectorAll('.hourly-item')
    if (items?.length) {
      gsap.from(items, {
        y: 30, opacity: 0, duration: 0.4, stagger: 0.03,
        ease: 'power2.out', clearProps: 'all'
      })
    }
  })
})

function formatHour(dt) {
  const d = new Date(dt * 1000)
  const now = new Date()
  if (d.getHours() === now.getHours() && d.getDate() === now.getDate()) return 'الان'
  return d.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
}

</script>

<style scoped>
.hourly {
  border-radius: var(--radius-lg);
  padding: 24px;
  animation: fadeIn 0.5s ease 0.1s both;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15), 0 2px 8px rgba(0, 0, 0, 0.08);
}

.section-title {
  font-size: 0.95rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.hourly-scroll {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 8px;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x mandatory;
}

.hourly-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 16px 14px;
  border-radius: var(--radius);
  background: var(--bg-card);
  min-width: 76px;
  flex-shrink: 0;
  scroll-snap-align: start;
  transition: var(--transition);
  border: none;
  color: var(--text-primary);
  font-family: inherit;
  cursor: pointer;
}

.hourly-item:hover {
  background: var(--bg-card-hover);
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.hourly-item.now {
  background: rgba(56, 189, 248, 0.1);
  border: 1px solid rgba(56, 189, 248, 0.2);
}

.hourly-item:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.hourly-time {
  font-size: 0.65rem;
  color: var(--text-muted);
  white-space: nowrap;
  font-weight: 600;
}

.hourly-temp {
  font-size: 0.95rem;
  font-weight: 800;
}

.hourly-bar {
  width: 4px;
  height: 40px;
  background: var(--border);
  border-radius: 2px;
  overflow: hidden;
}

.hourly-bar-fill {
  width: 100%;
  border-radius: 2px;
  background: linear-gradient(to top, var(--accent), var(--accent-light));
  position: relative;
  bottom: 0;
  transition: height 0.5s ease;
}

.hourly-status {
  font-size: 0.55rem;
  color: var(--text-muted);
  text-align: center;
  line-height: 1.2;
  max-width: 60px;
}

.hourly-pop {
  font-size: 0.6rem;
  color: var(--accent);
  font-weight: 600;
}

@media (max-width: 480px) {
  .hourly {
    padding: 16px;
  }

  .hourly-item {
    padding: 12px 10px;
    min-width: 66px;
  }
}
</style>
