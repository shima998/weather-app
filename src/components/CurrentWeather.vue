<template>
  <div class="current-weather glass" ref="rootRef">
    <div class="weather-main">
      <div class="weather-primary">
        <div class="weather-icon-wrapper" ref="iconRef">
          <LottieIcon :main="store.current.main" size="lg" />
          <span class="weather-desc">{{ store.current.description }}</span>
        </div>
        <div class="weather-temp-group" ref="tempGroupRef">
          <span class="weather-temp">{{ store.tempDisplay(store.current.temp) }}</span>
          <div class="weather-feels">
            <span class="feels-label">احساسی</span>
            <span class="feels-value">{{ store.tempDisplay(store.current.feelsLike) }}</span>
          </div>
        </div>
      </div>
      <div class="weather-secondary">
        <div class="weather-location">
          <h2 class="city-name" ref="cityRef">{{ store.currentCity }}</h2>
          <span class="country-badge">{{ store.country }}</span>
        </div>
        <div class="weather-range">
          <span>▲ {{ store.tempDisplay(store.current.tempMax) }}</span>
          <span class="range-sep">|</span>
          <span>▼ {{ store.tempDisplay(store.current.tempMin) }}</span>
        </div>
      </div>
    </div>

    <div class="weather-details-grid" ref="detailsRef">
      <div class="detail-card" v-if="store.current.sunrise">
        <div class="detail-icon">☀️</div>
        <div class="detail-info">
          <span class="detail-label">طلوع آفتاب</span>
          <span class="detail-value">{{ formatTime(store.current.sunrise) }}</span>
        </div>
        <div class="detail-bar">
          <div class="bar-fill sun-progress" :style="{ width: sunProgress + '%' }" />
        </div>
      </div>

      <div class="detail-card" v-if="store.current.sunset">
        <div class="detail-icon">🌅</div>
        <div class="detail-info">
          <span class="detail-label">غروب آفتاب</span>
          <span class="detail-value">{{ formatTime(store.current.sunset) }}</span>
        </div>
        <div class="detail-bar">
          <div class="bar-fill sunset-progress" :style="{ width: (100 - sunProgress) + '%' }" />
        </div>
      </div>

      <div class="detail-card">
        <div class="detail-icon">💧</div>
        <div class="detail-info">
          <span class="detail-label">رطوبت</span>
          <span class="detail-value">{{ store.current.humidity }}%</span>
        </div>
        <div class="detail-bar">
          <div class="bar-fill humidity-fill" :style="{ width: store.current.humidity + '%' }" />
        </div>
      </div>

      <div class="detail-card" v-if="store.current.windSpeed !== undefined">
        <div class="detail-icon">💨</div>
        <div class="detail-info">
          <span class="detail-label">باد</span>
          <span class="detail-value">{{ store.current.windSpeed }} m/s</span>
        </div>
        <div class="wind-compass">
          <div class="compass-arrow" :style="{ transform: `rotate(${store.current.windDeg}deg)` }">↑</div>
          <span class="wind-dir">{{ windDir }}</span>
        </div>
      </div>

      <div class="detail-card">
        <div class="detail-icon">📊</div>
        <div class="detail-info">
          <span class="detail-label">فشار</span>
          <span class="detail-value">{{ store.current.pressure }} hPa</span>
        </div>
      </div>

      <div class="detail-card" v-if="store.current.visibility !== undefined">
        <div class="detail-icon">👁️</div>
        <div class="detail-info">
          <span class="detail-label">دید</span>
          <span class="detail-value">{{ (store.current.visibility / 1000).toFixed(1) }} km</span>
        </div>
      </div>

      <div class="detail-card" v-if="store.current.clouds !== undefined">
        <div class="detail-icon">☁️</div>
        <div class="detail-info">
          <span class="detail-label">ابری</span>
          <span class="detail-value">{{ store.current.clouds }}%</span>
        </div>
        <div class="detail-bar">
          <div class="bar-fill clouds-fill" :style="{ width: store.current.clouds + '%' }" />
        </div>
      </div>

      <div class="detail-card" v-if="store.current.windGust > 0">
        <div class="detail-icon">🌬️</div>
        <div class="detail-info">
          <span class="detail-label">وزش باد</span>
          <span class="detail-value">{{ store.current.windGust }} m/s</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, nextTick, watch } from 'vue'
import { gsap } from 'gsap'
import SplitType from 'split-type'
import { useWeatherStore } from '../stores/weatherStore.js'
import { windDegToDir } from '../utils/weatherApi.js'
import LottieIcon from './LottieIcon.vue'

const store = useWeatherStore()

const rootRef = ref(null)
const iconRef = ref(null)
const tempGroupRef = ref(null)
const cityRef = ref(null)
const detailsRef = ref(null)

onMounted(() => {
  nextTick(() => {
    animateCards()
  })
})

watch(() => store.unit, () => {
  if (tempGroupRef.value) {
    gsap.from(tempGroupRef.value, {
      scale: 1.1,
      opacity: 0.6,
      duration: 0.4,
      ease: 'power2.out'
    })
  }
})

function animateCards() {
  const cards = rootRef.value?.querySelectorAll('.detail-card')
  if (cards?.length) {
    gsap.from(cards, {
      y: 20,
      opacity: 0,
      duration: 0.4,
      stagger: 0.04,
      ease: 'power2.out',
      clearProps: 'all'
    })
  }
  animateTempText()
}

function animateTempText() {
  const el = rootRef.value?.querySelector('.weather-temp')
  if (!el) return
  const split = new SplitType(el, { types: 'chars' })
  gsap.from(split.chars, {
    y: 60,
    rotateX: -90,
    opacity: 0,
    duration: 0.5,
    stagger: 0.03,
    ease: 'back.out(1.2)',
    clearProps: 'all'
  })
}

const windDir = computed(() => {
  if (!store.current?.windDeg) return ''
  return windDegToDir(store.current.windDeg)
})

const sunProgress = computed(() => {
  if (!store.current?.sunrise || !store.current?.sunset) return 0
  const now = Date.now() / 1000
  const total = store.current.sunset - store.current.sunrise
  const elapsed = now - store.current.sunrise
  if (total <= 0) return 0
  return Math.min(100, Math.max(0, (elapsed / total) * 100))
})

function formatTime(dt) {
  return new Date(dt * 1000).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
}
</script>

<style scoped>
.current-weather {
  border-radius: var(--radius-lg);
  padding: 28px;
  animation: scaleIn 0.5s ease;
  overflow: hidden;
  transform: translateZ(20px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2), 0 2px 8px rgba(0, 0, 0, 0.1);
}

.weather-main {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 28px;
  gap: 20px;
}

.weather-primary {
  display: flex;
  align-items: center;
  gap: 20px;
}

.weather-icon-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 18px;
  border-radius: var(--radius-lg);
  background: radial-gradient(circle at 50% 30%, rgba(255, 255, 255, 0.04), transparent 70%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    0 4px 20px rgba(0, 0, 0, 0.15);
  position: relative;
  transition: var(--transition);
}

.weather-icon-wrapper::before {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: calc(var(--radius-lg) + 2px);
  background: linear-gradient(135deg, var(--accent-glow), transparent 40%, transparent 60%, var(--accent-glow));
  opacity: 0.3;
  z-index: -1;
}

.weather-icon-wrapper:hover {
  border-color: rgba(255, 255, 255, 0.15);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 6px 24px rgba(0, 0, 0, 0.2),
    0 0 30px var(--accent-glow);
  transform: translateY(-2px);
}

.weather-desc {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-align: center;
}

.weather-temp-group {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.weather-temp {
  font-size: 4.5rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -2px;
  background: linear-gradient(135deg, var(--text-primary), var(--accent-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  transform: translateZ(30px);
  display: inline-block;
}

.weather-feels {
  display: flex;
  gap: 4px;
  align-items: center;
  margin-top: 4px;
}

.feels-label {
  font-size: 0.7rem;
  color: var(--text-muted);
}

.feels-value {
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: 600;
}

.weather-secondary {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  transform: translateZ(10px);
}

.weather-location {
  display: flex;
  align-items: center;
  gap: 8px;
}

.city-name {
  font-size: 1.2rem;
  font-weight: 800;
}

.country-badge {
  font-size: 0.65rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--accent);
  color: #0b1120;
}

.weather-range {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: 600;
}

.range-sep {
  color: var(--text-muted);
  font-weight: 300;
}

.weather-details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px;
  transform: translateZ(5px);
}

.detail-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border);
  transition: var(--transition);
}

.detail-card:hover {
  background: var(--bg-card-hover);
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.detail-icon {
  font-size: 1.4rem;
  flex-shrink: 0;
}

.detail-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.detail-label {
  font-size: 0.65rem;
  color: var(--text-muted);
  font-weight: 500;
}

.detail-value {
  font-size: 0.85rem;
  font-weight: 700;
}

.detail-bar {
  width: 60px;
  height: 4px;
  background: var(--border);
  border-radius: 2px;
  overflow: hidden;
  flex-shrink: 0;
}

.bar-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 1s ease;
}

.sun-progress {
  background: linear-gradient(90deg, #fbbf24, #f97316);
}

.sunset-progress {
  background: linear-gradient(90deg, #f97316, #ef4444);
}

.humidity-fill {
  background: linear-gradient(90deg, #60a5fa, #38bdf8);
}

.clouds-fill {
  background: linear-gradient(90deg, #94a3b8, #cbd5e1);
}

.wind-compass {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.compass-arrow {
  font-size: 1rem;
  transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  color: var(--accent);
}

.wind-dir {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--text-secondary);
}

@media (max-width: 480px) {
  .current-weather {
    padding: 20px;
  }

  .weather-main {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
    margin-bottom: 20px;
  }

  .weather-primary {
    justify-content: center;
  }

  .weather-secondary {
    align-items: center;
  }

  .weather-temp {
    font-size: 3.5rem;
  }

  .weather-details-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  }
}
</style>
