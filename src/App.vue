<template>
  <div class="app" :class="store.theme" ref="appRef">
    <div class="bg-orbs">
      <div class="orb orb-1" /><div class="orb orb-2" /><div class="orb orb-3" />
    </div>
    <WeatherScene :theme="store.theme" />

    <div class="container" ref="containerRef">
      <header class="app-header" ref="headerRef">
        <div class="header-left">
          <h1 class="app-logo" ref="logoRef">آب‌وهوا</h1>
        </div>
        <div class="header-center">
          <SearchBar />
        </div>
        <div class="header-right">
          <button class="btn-icon unit-toggle" @click="store.toggleUnit()" title="تغییر واحد">
            <span>{{ store.unitSymbol }}</span>
          </button>
          <button v-if="store.currentCity" class="btn-icon" @click="store.refresh()" title="به‌روزرسانی" :class="{ spinning: store.refreshing }">
            <span class="refresh-icon">🔄</span>
          </button>
        </div>
      </header>

      <Transition name="fade" mode="out-in">
        <div v-if="store.error" key="error" class="error-banner">
          <span>{{ store.error }}</span>
          <button class="error-dismiss" @click="store.clearError()">&times;</button>
        </div>
      </Transition>

      <Transition name="fade" mode="out-in">
        <main v-if="store.current" key="weather" class="main-content" ref="mainRef">
          <div class="hero-section" ref="heroRef">
            <p class="hero-subtitle" ref="subtitleRef">پیش‌بینی آب و هوای</p>
            <h2 class="hero-city" ref="cityRef">{{ store.currentCity }}</h2>
          </div>
          <FavoriteCities />
          <div class="tilt-card glass-card" ref="currentRef">
            <CurrentWeather />
          </div>
          <div class="tilt-card glass-card" ref="hourlyRef">
            <HourlyForecast />
          </div>
          <div class="tilt-card glass-card" ref="weeklyRef">
            <WeeklyForecast />
          </div>
        </main>
        <div v-else-if="store.loading" key="loading" class="loading-state">
          <div class="loader" />
          <p class="loading-text" ref="loadingRef">☁️ در حال دریافت اطلاعات آب و هوا...</p>
        </div>
      </Transition>

      <footer class="app-footer">
        <p>آب و هوای ایران</p>
      </footer>
    </div>

    <button v-if="store.currentCity && !store.favorites.some(f => f.lat === store.lat && f.lon === store.lon)" class="fav-fab" @click="store.addFavorite()" title="افزودن به محبوب‌ها">
      <span>🤍</span>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick, computed } from 'vue'
import { gsap } from 'gsap'
import SplitType from 'split-type'
import { useWeatherStore } from './stores/weatherStore.js'
import { useScrollGradient, useTextReveal } from './utils/useScrollEffects.js'
import SearchBar from './components/SearchBar.vue'
import CurrentWeather from './components/CurrentWeather.vue'
import HourlyForecast from './components/HourlyForecast.vue'
import WeeklyForecast from './components/WeeklyForecast.vue'
import FavoriteCities from './components/FavoriteCities.vue'
import WeatherScene from './components/WeatherScene.vue'

const store = useWeatherStore()

const appRef = ref(null)
const containerRef = ref(null)
const headerRef = ref(null)
const logoRef = ref(null)
const mainRef = ref(null)
const heroRef = ref(null)
const subtitleRef = ref(null)
const cityRef = ref(null)
const currentRef = ref(null)
const hourlyRef = ref(null)
const weeklyRef = ref(null)
const loadingRef = ref(null)

const currentTemp = computed(() => store.current?.temp ?? null)
const currentTheme = computed(() => store.theme)

onMounted(() => {
  store.init()
  nextTick(() => {
    animateEntrance()
    initTilt()
    animateHeroText()
  })
})

useScrollGradient(currentTheme, currentTemp)
useTextReveal([currentRef, hourlyRef, weeklyRef])

watch(() => store.current, (val) => {
  if (val) {
    nextTick(() => {
      animateContentReveal()
      animateHeroText()
    })
  }
})

watch(() => store.currentCity, () => {
  nextTick(() => animateHeroText())
})

function animateEntrance() {
  gsap.from(headerRef.value, { y: -30, opacity: 0, duration: 0.6, ease: 'power3.out' })
}

function animateHeroText() {
  if (cityRef.value) {
    const split = new SplitType(cityRef.value, { types: 'words' })
    gsap.from(split.words, {
      y: 50, opacity: 0, rotateX: -60,
      duration: 0.55, stagger: { each: 0.07, from: 'start' },
      ease: 'back.out(1.2)',
      clearProps: 'all'
    })
  }
  if (subtitleRef.value) {
    const split = new SplitType(subtitleRef.value, { types: 'words' })
    gsap.from(split.words, {
      y: 25, opacity: 0,
      duration: 0.4, stagger: { each: 0.05, from: 'start' },
      ease: 'power3.out',
      clearProps: 'all',
      delay: 0.1
    })
  }
}

function animateContentReveal() {
  const cards = [currentRef.value, hourlyRef.value, weeklyRef.value].filter(Boolean)
  if (!cards.length) return
  gsap.from(cards, {
    y: 50, opacity: 0, duration: 0.6, stagger: 0.15,
    ease: 'power3.out', clearProps: 'all'
  })
}

function initTilt() {
  const cards = document.querySelectorAll('.tilt-card')
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect()
      gsap.to(card, {
        rotateX: ((e.clientY - rect.top) / rect.height - 0.5) * -8,
        rotateY: ((e.clientX - rect.left) / rect.width - 0.5) * 8,
        duration: 0.4, ease: 'power2.out', transformPerspective: 1200
      })
    })
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0, rotateY: 0, duration: 0.6,
        ease: 'elastic.out(1, 0.4)', transformPerspective: 1200
      })
    })
  })
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  transition: background 0.8s ease;
  background: rgba(var(--scroll-r, 0.08), var(--scroll-g, 0.12), var(--scroll-b, 0.18), 1);
}

.bg-orbs {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.15;
  will-change: transform;
  animation: orbFloat 20s ease-in-out infinite;
}

.orb-1 {
  width: 500px; height: 500px;
  background: var(--accent);
  top: -10%; left: -10%;
  animation-delay: 0s;
}

.orb-2 {
  width: 400px; height: 400px;
  background: var(--accent-secondary);
  bottom: -5%; right: -5%;
  animation-delay: -7s;
  opacity: 0.1;
}

.orb-3 {
  width: 350px; height: 350px;
  background: var(--accent-tertiary);
  top: 40%; right: 20%;
  animation-delay: -14s;
  opacity: 0.08;
}

@keyframes orbFloat {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(30px, -40px) scale(1.1); }
  50% { transform: translate(-20px, 20px) scale(0.95); }
  75% { transform: translate(40px, 30px) scale(1.05); }
}

.container {
  position: relative;
  z-index: 1;
  max-width: 720px;
  margin: 0 auto;
  padding: 20px 16px 60px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-height: 100vh;
}

.app-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
}

.header-left { flex-shrink: 0; }

.app-logo {
  font-size: 1.05rem;
  font-weight: 800;
  white-space: nowrap;
  background: linear-gradient(135deg, var(--accent), var(--accent-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: inline-block;
}

.header-center { flex: 1; min-width: 0; }
.header-right { display: flex; gap: 6px; flex-shrink: 0; }

.btn-icon {
  width: 40px; height: 40px; border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--bg-card); backdrop-filter: blur(12px);
  color: var(--text-primary); font-size: 1.1rem;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  transition: var(--transition);
}

.btn-icon:hover {
  background: var(--bg-card-hover);
  border-color: var(--accent);
  box-shadow: 0 0 12px var(--accent-glow);
}

.btn-icon.spinning .refresh-icon { display: inline-block; animation: spin 0.8s linear infinite; }
.unit-toggle { font-size: 0.8rem; font-weight: 800; letter-spacing: 0.5px; }

.hero-section {
  text-align: center;
  padding: 10px 0 5px;
}

.hero-subtitle {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 400;
  margin-bottom: 4px;
}

.hero-city {
  font-size: 2.2rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, var(--text-primary), var(--accent-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: inline-block;
}

.error-banner {
  background: rgba(248, 113, 113, 0.12);
  border: 1px solid rgba(248, 113, 113, 0.25);
  border-radius: var(--radius);
  padding: 14px 20px;
  color: var(--danger);
  font-size: 0.85rem;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  animation: fadeIn 0.3s ease;
}

.error-dismiss {
  background: none; border: none;
  color: var(--danger); font-size: 1.4rem;
  cursor: pointer; padding: 0 4px; line-height: 1;
  opacity: 0.7; transition: var(--transition); flex-shrink: 0;
}

.error-dismiss:hover { opacity: 1; }

.main-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
}

.glass-card {
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(24px) saturate(1.6);
  -webkit-backdrop-filter: blur(24px) saturate(1.6);
  border: 1px solid var(--border);
  position: relative;
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.15),
    0 2px 8px rgba(0, 0, 0, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  transition: box-shadow 0.4s ease, border-color 0.4s ease;
}

.glass-card::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(135deg, var(--accent-glow), transparent 40%, transparent 60%, var(--accent-glow));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.6s ease;
  pointer-events: none;
}

.glass-card:hover::before {
  opacity: 1;
}

.glass-card:hover {
  box-shadow:
    0 12px 48px rgba(0, 0, 0, 0.25),
    0 4px 16px var(--accent-glow),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
}

.tilt-card {
  transform-style: preserve-3d;
  transition: transform 0.1s ease;
}

.loading-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.loader {
  width: 48px; height: 48px;
  border: 3px solid var(--border);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.app-footer {
  text-align: center;
  padding: 30px 0 10px;
  color: var(--text-muted);
  font-size: 0.7rem;
  opacity: 0.6;
}

.fav-fab {
  position: fixed;
  bottom: 24px; left: 24px;
  width: 52px; height: 52px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(20px) saturate(1.5);
  -webkit-backdrop-filter: blur(20px) saturate(1.5);
  color: var(--text-primary);
  font-size: 1.4rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  transition: var(--transition);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3);
}

.fav-fab:hover {
  border-color: var(--accent);
  background: rgba(56, 189, 248, 0.1);
  transform: scale(1.1) translateY(-2px);
  box-shadow: 0 6px 28px var(--accent-glow);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 480px) {
  .app-header { flex-wrap: wrap; gap: 10px; }
  .header-left { order: 1; }
  .header-center { order: 3; flex-basis: 100%; }
  .header-right { order: 2; }
  .app-logo { font-size: 1rem; }
  .container { padding: 12px 10px 40px; gap: 14px; }
  .btn-icon { width: 36px; height: 36px; font-size: 1rem; }
  .fav-fab { width: 46px; height: 46px; font-size: 1.2rem; bottom: 16px; left: 16px; }
  .hero-city { font-size: 1.7rem; }
}
</style>
