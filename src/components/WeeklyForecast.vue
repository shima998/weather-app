<template>
  <div class="weekly glass" v-if="store.daily.length > 0" ref="rootRef">
    <h3 class="section-title">📅 پیش‌بینی ۵ روزه</h3>
    <div class="weekly-list">
      <button
        v-for="(d, i) in store.daily"
        :key="i"
        class="day-row"
        :class="{ today: i === 0 }">
        <span class="day-name">{{ formatDay(d.dt, i) }}</span>
        <LottieIcon :main="d.main" size="sm" />
        <span class="day-desc">{{ d.description }}</span>
        <div class="temp-bar-wrap">
          <div
            class="temp-bar"
            :style="{ left: tempLeft(d), width: tempWidth(d) }"
          />
        </div>
        <span class="day-temp-min">{{ store.tempDisplay(d.tempMin) }}</span>
        <span class="day-temp-max">{{ store.tempDisplay(d.tempMax) }}</span>
        <span class="day-pop" v-if="d.pop > 0">{{ Math.round(d.pop * 100) }}%</span>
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

onMounted(() => {
  nextTick(() => {
    const rows = rootRef.value?.querySelectorAll('.day-row')
    if (rows?.length) {
      gsap.from(rows, {
        y: 20, opacity: 0, duration: 0.4, stagger: 0.05,
        ease: 'power2.out', clearProps: 'all'
      })
    }
  })
})

const allTemps = computed(() => {
  const mins = store.daily.map(d => d.tempMin)
  const maxs = store.daily.map(d => d.tempMax)
  return { min: Math.min(...mins), max: Math.max(...maxs) }
})

function tempLeft(d) {
  const range = allTemps.value.max - allTemps.value.min || 1
  return ((d.tempMin - allTemps.value.min) / range) * 100 + '%'
}

function tempWidth(d) {
  const range = allTemps.value.max - allTemps.value.min || 1
  return ((d.tempMax - d.tempMin) / range) * 100 + '%'
}

function formatDay(dt, idx) {
  if (idx === 0) return 'امروز'
  const date = new Date(dt * 1000)
  return date.toLocaleDateString('fa-IR', { weekday: 'long' })
}

</script>

<style scoped>
.weekly {
  border-radius: var(--radius-lg);
  padding: 24px;
  animation: fadeIn 0.5s ease 0.2s both;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15), 0 2px 8px rgba(0, 0, 0, 0.08);
}

.section-title {
  font-size: 0.95rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.weekly-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.day-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: var(--radius);
  transition: var(--transition);
  border: none;
  background: transparent;
  color: var(--text-primary);
  font-family: inherit;
  font-size: inherit;
  cursor: pointer;
  width: 100%;
  text-align: right;
}

.day-row:hover {
  background: var(--bg-card-hover);
}

.day-row:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.day-row.today {
  background: rgba(56, 189, 248, 0.06);
  border: 1px solid rgba(56, 189, 248, 0.1);
}

.day-name {
  width: 70px;
  font-size: 0.8rem;
  font-weight: 700;
  flex-shrink: 0;
}

.day-desc {
  font-size: 0.7rem;
  color: var(--text-muted);
  width: 70px;
  flex-shrink: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.temp-bar-wrap {
  flex: 1;
  height: 6px;
  background: var(--bg-card);
  border-radius: 3px;
  position: relative;
  overflow: hidden;
  min-width: 80px;
}

.temp-bar {
  position: absolute;
  top: 0;
  height: 100%;
  border-radius: 3px;
  background: linear-gradient(90deg, var(--accent), var(--accent-light));
  transition: all 0.5s ease;
}

.day-temp-min,
.day-temp-max {
  font-size: 0.8rem;
  font-weight: 700;
  width: 36px;
  text-align: center;
  flex-shrink: 0;
}

.day-temp-min {
  color: var(--text-muted);
}

.day-temp-max {
  color: var(--text-primary);
}

.day-pop {
  font-size: 0.65rem;
  color: var(--accent);
  font-weight: 700;
  width: 36px;
  text-align: center;
  flex-shrink: 0;
}

@media (max-width: 480px) {
  .weekly {
    padding: 16px;
  }

  .day-row {
    gap: 8px;
    padding: 10px 8px;
    flex-wrap: wrap;
  }

  .day-name {
    width: 60px;
    font-size: 0.75rem;
  }

  .day-desc {
    display: none;
  }

  .day-temp-min,
  .day-temp-max {
    width: 30px;
    font-size: 0.75rem;
  }
}
</style>
