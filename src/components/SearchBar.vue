<template>
  <div class="search-container" ref="container">
    <div class="search-box glass" :class="{ focused: showResults }">
      <span class="search-icon">🔍</span>
      <input
        v-model="query"
        @input="onInput"
        @focus="showResults = true"
        @keydown.enter="onEnter"
        @keydown.down.prevent="focusedIdx = Math.min(focusedIdx + 1, store.searchResults.length - 1)"
        @keydown.up.prevent="focusedIdx = Math.max(focusedIdx - 1, 0)"
        placeholder="شهر یا استان را جستجو کنید..."
        class="search-input"
      />
      <button v-if="query" class="clear-btn" @click="clear" title="پاک کردن">&times;</button>
      <button class="search-btn" @click="onEnter" title="جستجو" :disabled="!query.trim()">🔍</button>
      <span v-if="store.searching" class="search-spinner" />
    </div>

    <Transition name="fade">
      <div v-if="showResults && store.searchResults.length > 0" class="results glass">
        <button
          v-for="(r, i) in store.searchResults"
          :key="i"
          :class="['result-item', { focused: i === focusedIdx }]"
          @click="selectResult(r)"
          @mouseenter="focusedIdx = i"
        >
          <span class="result-name">{{ r.name }}</span>
          <span class="result-country">
            <template v-if="r._isProvince">
              <span class="province-badge">استان</span>
              {{ r.nameEn }}
            </template>
            <template v-else>{{ r.state || r.country }}</template>
          </span>
        </button>
      </div>
    </Transition>

    <Transition name="fade">
      <div v-if="showResults && query && store.searchResults.length === 0 && !store.searching && query.length > 1" class="results glass no-result">
        <span>😅 شهری با این اسم پیدا نکردم! اسم استان رو هم می‌تونی جستجو کنی.</span>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useWeatherStore } from '../stores/weatherStore.js'
import { IRAN_PROVINCES } from '../data/cities.js'

const store = useWeatherStore()
const query = ref('')
const showResults = ref(false)
const focusedIdx = ref(-1)

let debounceTimer = null

function onInput() {
  showResults.value = true
  focusedIdx.value = -1
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => store.searchCity(query.value), 300)
}

function onEnter() {
  if (!query.value.trim()) return
  showResults.value = false

  const prov = IRAN_PROVINCES.find(p => p.name.includes(query.value.trim()))
  if (prov) {
    store.selectProvince(prov.name)
    query.value = ''
    return
  }

  if (store.searchResults.length > 0) {
    selectResult(store.searchResults[0])
  }
}

function selectResult(r) {
  query.value = ''
  showResults.value = false
  store.selectCity(r)
}

function clear() {
  query.value = ''
  store.searchResults = []
  showResults.value = false
}

watch(() => store.currentCity, () => { query.value = '' })
</script>

<style scoped>
.search-container {
  position: relative;
  width: 100%;
  max-width: 480px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  transition: var(--transition);
}

.search-box:focus-within,
.search-box.focused {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-glow);
}

.search-icon { font-size: 0.9rem; color: var(--text-muted); }

.search-input {
  flex: 1;
  background: none;
  border: none;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.85rem;
  outline: none;
  direction: rtl;
  min-width: 60px;
}

.search-input::placeholder { color: var(--text-muted); }

.clear-btn {
  background: none; border: none;
  color: var(--text-muted);
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0 3px;
  line-height: 1;
  transition: var(--transition);
}

.clear-btn:hover { color: var(--text-primary); }

.search-btn {
  background: var(--accent);
  border: none;
  color: #0b1120;
  font-size: 0.8rem;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  font-weight: 700;
  transition: var(--transition);
  line-height: 1;
}

.search-btn:hover {
  background: var(--accent-light);
  transform: scale(1.05);
}

.search-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  transform: none;
}

.search-spinner {
  width: 14px;
  height: 14px;
  border: 2px solid var(--border);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  flex-shrink: 0;
}

.results {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  max-height: 260px;
  overflow-y: auto;
  z-index: 100;
  padding: 6px;
}

.result-item {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  width: 100%;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  border: none;
  background: transparent;
  color: var(--text-primary);
  font-family: inherit;
  cursor: pointer;
  transition: var(--transition);
  text-align: right;
}

.result-item:hover,
.result-item.focused {
  background: rgba(56, 189, 248, 0.1);
}

.result-name { font-size: 0.85rem; font-weight: 600; }
.result-country { font-size: 0.65rem; color: var(--text-muted); display: flex; align-items: center; gap: 6px; }
.province-badge { font-size: 0.55rem; background: var(--accent); color: #0b1120; padding: 1px 6px; border-radius: 4px; font-weight: 700; }

.no-result {
  text-align: center;
  padding: 20px;
  color: var(--text-secondary);
  font-size: 0.8rem;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
