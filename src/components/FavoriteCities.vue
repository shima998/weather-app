<template>
  <div class="favorites glass" v-if="store.favorites.length > 0">
    <h3 class="section-title">⭐ مکان‌های محبوب</h3>
    <div class="fav-list">
      <button
        v-for="(f, i) in store.favorites"
        :key="i"
        class="fav-item"
        :class="{ active: store.currentCity && store.lat === f.lat && store.lon === f.lon }"
        @click="store.selectCity(f)"
      >
        <span class="fav-name">{{ f.name }}</span>
        <span class="fav-country">{{ f.country }}</span>
        <button class="fav-remove" @click.stop="store.removeFavorite(f)" title="حذف">✕</button>
      </button>
    </div>
  </div>
</template>

<script setup>
import { useWeatherStore } from '../stores/weatherStore.js'
const store = useWeatherStore()
</script>

<style scoped>
.favorites {
  border-radius: var(--radius-lg);
  padding: 20px 24px;
  animation: fadeIn 0.5s ease 0.15s both;
}

.section-title {
  font-size: 0.9rem;
  font-weight: 700;
  margin-bottom: 12px;
}

.fav-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.fav-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.8rem;
  cursor: pointer;
  transition: var(--transition);
}

.fav-item:hover {
  border-color: var(--accent);
  background: rgba(56, 189, 248, 0.06);
}

.fav-item.active {
  border-color: var(--accent);
  background: rgba(56, 189, 248, 0.1);
}

.fav-name { font-weight: 600; }
.fav-country { font-size: 0.7rem; color: var(--text-muted); }

.fav-remove {
  background: none; border: none;
  color: var(--text-muted);
  font-size: 0.8rem;
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 4px;
  transition: var(--transition);
}

.fav-remove:hover {
  color: var(--danger);
  background: rgba(248, 113, 113, 0.15);
}
</style>
