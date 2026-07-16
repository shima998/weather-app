<template>
  <Teleport to="body">
    <div class="detail-overlay" ref="overlayRef" @click.self="handleOverlayClick">
      <div class="detail-modal" ref="modalRef" @click.stop>
        <button class="detail-close" @click.stop="close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>

        <div class="detail-header">
          <div class="detail-icon-frame">
            <LottieIcon :main="item.main" size="lg" />
          </div>
          <div class="detail-title-group">
            <span class="detail-label-top">پیش‌بینی</span>
            <h2 class="detail-title">{{ title }}</h2>
            <span class="detail-subtitle">{{ item.description }}</span>
          </div>
          <div class="detail-temp-block">
            <span class="detail-temp-main">{{ store.tempDisplayFull(item.temp) }}</span>
            <span class="detail-feels">احساسی {{ store.tempDisplayFull(item.feelsLike) }}</span>
          </div>
        </div>

        <div class="detail-stats">
          <div class="stat-card">
            <span class="stat-icon">🌡️</span>
            <div class="stat-info">
              <span class="stat-label">حداکثر</span>
              <span class="stat-value">{{ store.tempDisplayFull(item.tempMax) }}</span>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">❄️</span>
            <div class="stat-info">
              <span class="stat-label">حداقل</span>
              <span class="stat-value">{{ store.tempDisplayFull(item.tempMin) }}</span>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">💧</span>
            <div class="stat-info">
              <span class="stat-label">رطوبت</span>
              <span class="stat-value">{{ item.humidity }}%</span>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">📊</span>
            <div class="stat-info">
              <span class="stat-label">فشار</span>
              <span class="stat-value">{{ item.pressure }} hPa</span>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">💨</span>
            <div class="stat-info">
              <span class="stat-label">باد</span>
              <span class="stat-value">{{ item.windSpeed }} m/s</span>
            </div>
          </div>
          <div class="stat-card" v-if="item.clouds !== undefined">
            <span class="stat-icon">☁️</span>
            <div class="stat-info">
              <span class="stat-label">ابری</span>
              <span class="stat-value">{{ item.clouds }}%</span>
            </div>
          </div>
          <div class="stat-card" v-if="item.pop !== undefined">
            <span class="stat-icon">☔</span>
            <div class="stat-info">
              <span class="stat-label">بارش</span>
              <span class="stat-value">{{ Math.round(item.pop * 100) }}%</span>
            </div>
          </div>
          <div class="stat-card" v-if="item.visibility !== undefined && item.visibility > 0">
            <span class="stat-icon">👁️</span>
            <div class="stat-info">
              <span class="stat-label">دید</span>
              <span class="stat-value">{{ (item.visibility / 1000).toFixed(1) }} km</span>
            </div>
          </div>
        </div>

        <div class="detail-bars">
          <div class="bar-item" v-if="item.humidity !== undefined">
            <div class="bar-header"><span>💧 رطوبت</span><span>{{ item.humidity }}%</span></div>
            <div class="bar-track"><div class="bar-fill bar-humidity" :style="{ width: item.humidity + '%' }" /></div>
          </div>
          <div class="bar-item" v-if="item.clouds !== undefined">
            <div class="bar-header"><span>☁️ ابری</span><span>{{ item.clouds }}%</span></div>
            <div class="bar-track"><div class="bar-fill bar-clouds" :style="{ width: item.clouds + '%' }" /></div>
          </div>
          <div class="bar-item" v-if="item.pop !== undefined">
            <div class="bar-header"><span>☔ احتمال بارش</span><span>{{ Math.round(item.pop * 100) }}%</span></div>
            <div class="bar-track"><div class="bar-fill bar-pop" :style="{ width: Math.round(item.pop * 100) + '%' }" /></div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap } from 'gsap'
import { useWeatherStore } from '../stores/weatherStore.js'
import LottieIcon from './LottieIcon.vue'

const store = useWeatherStore()

const modalRef = ref(null)
const overlayRef = ref(null)
let canCloseByOverlay = false

function close() {
  if (overlayRef.value && modalRef.value) {
    gsap.to([overlayRef.value, modalRef.value], {
      opacity: 0, duration: 0.2, ease: 'power2.out',
      onComplete: () => store.closeDetail()
    })
  } else {
    store.closeDetail()
  }
}

function handleOverlayClick() {
  if (!canCloseByOverlay) return
  close()
}

onMounted(() => {
  document.body.style.overflow = 'hidden'

  if (overlayRef.value) {
    gsap.set(overlayRef.value, { opacity: 0 })
    gsap.to(overlayRef.value, { opacity: 1, duration: 0.25, ease: 'power2.out' })
  }

  if (modalRef.value) {
    gsap.from(modalRef.value, {
      y: 40, opacity: 0, duration: 0.35, delay: 0.05,
      ease: 'power3.out'
    })
    const cards = modalRef.value.querySelectorAll('.stat-card')
    if (cards.length) {
      gsap.from(cards, {
        y: 20, opacity: 0, duration: 0.3, stagger: 0.04,
        ease: 'power2.out'
      })
    }
    const bars = modalRef.value.querySelectorAll('.bar-item')
    if (bars.length) {
      gsap.from(bars, {
        scaleX: 0, opacity: 0, duration: 0.4, stagger: 0.06,
        ease: 'power2.out',
        transformOrigin: 'right center'
      })
    }
  }

  setTimeout(() => { canCloseByOverlay = true }, 350)
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})

const item = store.detailItem
const title = store.detailTitle
</script>

<style scoped>
.detail-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  z-index: 3000;
  padding: 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.detail-modal {
  width: 100%;
  max-width: 680px;
  margin: 20px auto;
  border-radius: 24px;
  padding: 28px 32px 32px;
  position: relative;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(32px) saturate(1.8);
  -webkit-backdrop-filter: blur(32px) saturate(1.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow:
    0 24px 80px rgba(0, 0, 0, 0.4),
    0 8px 32px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.detail-modal::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: 25px;
  padding: 1px;
  background: linear-gradient(135deg, rgba(255,255,255,0.08), transparent 30%, transparent 70%, rgba(255,255,255,0.04));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

.detail-close {
  position: absolute;
  top: 16px;
  left: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-muted);
  cursor: pointer;
  transition: var(--transition);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
  backdrop-filter: blur(8px);
}

.detail-close:hover {
  background: rgba(248, 113, 113, 0.15);
  border-color: rgba(248, 113, 113, 0.3);
  color: var(--danger);
  transform: scale(1.1);
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 24px;
  padding-left: 40px;
  padding-top: 4px;
}

.detail-icon-frame {
  flex-shrink: 0;
  padding: 14px;
  border-radius: 20px;
  background: radial-gradient(circle at 50% 30%, rgba(255, 255, 255, 0.05), transparent 70%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 4px 20px rgba(0, 0, 0, 0.15);
}

.detail-title-group {
  flex: 1;
  min-width: 0;
}

.detail-label-top {
  font-size: 0.6rem;
  font-weight: 600;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 1px;
  display: block;
  margin-bottom: 2px;
}

.detail-title {
  font-size: 1.25rem;
  font-weight: 800;
  line-height: 1.2;
  margin: 0;
}

.detail-subtitle {
  font-size: 0.75rem;
  color: var(--text-muted);
  display: block;
  margin-top: 2px;
}

.detail-temp-block {
  text-align: left;
  flex-shrink: 0;
}

.detail-temp-main {
  font-size: 2.8rem;
  font-weight: 900;
  line-height: 1;
  display: block;
  background: linear-gradient(135deg, var(--text-primary), var(--accent-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.detail-feels {
  font-size: 0.65rem;
  color: var(--text-muted);
  display: block;
  margin-top: 4px;
  text-align: center;
}

.detail-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 20px;
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 8px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition: var(--transition);
}

.stat-card:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-1px);
}

.stat-icon {
  font-size: 1.2rem;
  line-height: 1;
}

.stat-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
}

.stat-label {
  font-size: 0.55rem;
  color: var(--text-muted);
  font-weight: 500;
}

.stat-value {
  font-size: 0.85rem;
  font-weight: 800;
}

.detail-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bar-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bar-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.bar-track {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 3px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.bar-humidity { background: linear-gradient(90deg, #60a5fa, #38bdf8); }
.bar-clouds { background: linear-gradient(90deg, #94a3b8, #cbd5e1); }
.bar-pop { background: linear-gradient(90deg, #fbbf24, #f97316); }

@media (max-width: 600px) {
  .detail-overlay {
    padding: 12px;
    align-items: center;
  }

  .detail-modal {
    padding: 22px 20px 24px;
    border-radius: 20px;
    margin: 0;
  }

  .detail-header {
    flex-wrap: wrap;
    gap: 12px;
    padding-left: 36px;
  }

  .detail-icon-frame {
    padding: 10px;
  }

  .detail-temp-main {
    font-size: 2.2rem;
  }

  .detail-stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .stat-card {
    padding: 10px 6px;
  }
}

@media (max-width: 400px) {
  .detail-stats {
    grid-template-columns: repeat(2, 1fr);
    gap: 6px;
  }

  .detail-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .detail-temp-block {
    text-align: right;
    width: 100%;
  }
}
</style>
