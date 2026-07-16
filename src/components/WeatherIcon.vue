<template>
  <div class="weather-icon" :class="[main.toLowerCase(), size]" :style="iconStyle">
    <div v-if="main === 'Clear'" class="sun">
      <div class="sun-body" />
      <div v-for="i in 8" :key="'ray-'+i" class="sun-ray" :style="{ transform: `rotate(${i * 45}deg)` }" />
      <div v-for="i in 4" :key="'glow-'+i" class="sun-glow-ring" :style="{ animationDelay: `${i * 0.4}s`, transform: `scale(${1 + i * 0.3})` }" />
    </div>

    <div v-else-if="main === 'Clouds' || main === 'Cloudy'" class="cloud-single">
      <div class="cloud-main" />
      <div class="cloud-top" />
      <div class="cloud-shadow" />
      <div v-for="i in 3" :key="'cpart-'+i" class="cloud-particle" :style="{ animationDelay: `${i * 0.5}s`, top: `${20 + i * 15}%`, left: `${10 + i * 20}%` }" />
    </div>

    <div v-else-if="main === 'Rain' || main === 'Drizzle'" class="rain">
      <div class="cloud-main" />
      <div class="cloud-top" />
      <div v-for="i in 7" :key="'drop-'+i" class="rain-drop" :style="rainDropStyle(i)" />
      <div v-for="i in 3" :key="'splash-'+i" class="rain-splash-icon" :style="{ left: `${15 + i * 25}%`, animationDelay: `${i * 0.2}s` }" />
    </div>

    <div v-else-if="main === 'Thunderstorm'" class="thunder">
      <div class="cloud-main" />
      <div class="cloud-top" />
      <div class="lightning-bolt" />
      <div class="lightning-glow" />
      <div v-for="i in 3" :key="'tdrop-'+i" class="rain-drop" :style="rainDropStyle(i)" />
    </div>

    <div v-else-if="main === 'Snow'" class="snow">
      <div class="cloud-main" />
      <div class="cloud-top" />
      <div v-for="i in 6" :key="'flake-'+i" class="snow-flake-icon" :style="snowStyle(i)" />
    </div>

    <div v-else-if="main === 'Fog' || main === 'Mist' || main === 'Haze'" class="fog">
      <div v-for="i in 4" :key="'fogline-'+i" class="fog-line" :style="{ animationDelay: `${i * 0.3}s`, width: `${70 + i * 8}%` }" />
    </div>

    <div v-else-if="main === 'Night'" class="night">
      <div class="moon" />
      <div class="moon-crater" />
      <div v-for="i in 5" :key="'star-'+i" class="star" :style="starStyle(i)" />
      <div class="moon-glow" />
    </div>

    <div v-else class="fallback">
      <div class="cloud-main" />
      <div class="cloud-top" />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  main: { type: String, default: 'Clear' },
  size: { type: String, default: 'md' }
})

const iconStyle = {}

function rainDropStyle(i) {
  return {
    left: `${14 + i * 11}%`,
    animationDelay: `${i * 0.12}s`,
    animationDuration: `${0.45 + (i % 4) * 0.08}s`
  }
}

function snowStyle(i) {
  return {
    left: `${12 + i * 13}%`,
    animationDelay: `${i * 0.15}s`,
    animationDuration: `${2.5 + (i % 5) * 0.4}s`
  }
}

function starStyle(i) {
  const angle = i * 72 + 20
  const dist = 32 + i * 4
  const rad = angle * Math.PI / 180
  return {
    left: `${50 + Math.cos(rad) * dist}%`,
    top: `${50 + Math.sin(rad) * dist}%`,
    animationDelay: `${i * 0.4}s`,
    width: `${2 + (i % 3)}px`,
    height: `${2 + (i % 3)}px`
  }
}
</script>

<style scoped>
.weather-icon {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.weather-icon.sm { width: 40px; height: 40px; }
.weather-icon.md { width: 80px; height: 80px; }
.weather-icon.lg { width: 120px; height: 120px; }

.sun {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sun-body {
  width: 42%;
  height: 42%;
  background: radial-gradient(circle at 40% 35%, #fbbf24, #f97316);
  border-radius: 50%;
  box-shadow: 0 0 30px rgba(251, 191, 36, 0.5), 0 0 60px rgba(251, 191, 36, 0.2);
  animation: sunPulse 3s ease-in-out infinite;
  position: relative;
  z-index: 2;
}

.sun-ray {
  position: absolute;
  width: 2.5px;
  height: 28%;
  background: linear-gradient(to top, rgba(251, 191, 36, 0.7), transparent);
  top: 2%;
  left: 50%;
  margin-left: -1.25px;
  transform-origin: bottom center;
  border-radius: 2px;
  opacity: 0;
  animation: rayFade 2.5s ease-in-out infinite;
}

.sun-ray:nth-child(odd) { animation-delay: 0.3s; height: 32%; }

.sun-glow-ring {
  position: absolute;
  width: 50%;
  height: 50%;
  border: 1.5px solid rgba(251, 191, 36, 0.12);
  border-radius: 50%;
  animation: ringExpand 3s ease-out infinite;
}

.cloud-main {
  position: absolute;
  width: 72%;
  height: 48%;
  background: linear-gradient(135deg, rgba(200, 210, 220, 0.35), rgba(255,255,255,0.12));
  border-radius: 50%;
  top: 32%;
  left: 14%;
  animation: cloudFloat 4s ease-in-out infinite;
}

.cloud-top {
  position: absolute;
  width: 48%;
  height: 34%;
  background: linear-gradient(135deg, rgba(210, 220, 230, 0.3), rgba(255,255,255,0.1));
  border-radius: 50%;
  top: 18%;
  left: 28%;
  animation: cloudFloat 4.5s ease-in-out infinite 0.3s;
}

.cloud-shadow {
  position: absolute;
  width: 65%;
  height: 20%;
  background: rgba(0,0,0,0.06);
  border-radius: 50%;
  top: 68%;
  left: 18%;
  filter: blur(4px);
  animation: cloudFloat 4s ease-in-out infinite 0.1s;
}

.cloud-particle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: rgba(255,255,255,0.2);
  border-radius: 50%;
  animation: particleFloat 3s ease-in-out infinite;
}

.cloud-single .cloud-main { background: linear-gradient(135deg, rgba(180, 195, 210, 0.4), rgba(255,255,255,0.12)); }
.cloud-single .cloud-top { background: linear-gradient(135deg, rgba(180, 195, 210, 0.35), rgba(255,255,255,0.1)); }

.rain .cloud-main { background: linear-gradient(135deg, rgba(130, 145, 165, 0.5), rgba(100, 116, 139, 0.2)); }
.rain .cloud-top { background: linear-gradient(135deg, rgba(130, 145, 165, 0.4), rgba(100, 116, 139, 0.15)); }

.rain-drop {
  position: absolute;
  bottom: 6%;
  width: 2px;
  height: 18%;
  background: linear-gradient(to bottom, transparent, rgba(148, 163, 184, 0.7));
  border-radius: 1px;
  animation: rainFall 0.55s linear infinite;
}

.rain-splash-icon {
  position: absolute;
  bottom: 2%;
  width: 6px;
  height: 6px;
  border: 1.5px solid rgba(148, 163, 184, 0.3);
  border-radius: 50%;
  animation: splashBurst 0.8s ease-out infinite;
}

.thunder .cloud-main { background: linear-gradient(135deg, rgba(90, 105, 125, 0.6), rgba(71, 85, 105, 0.3)); }
.thunder .cloud-top { background: linear-gradient(135deg, rgba(90, 105, 125, 0.5), rgba(71, 85, 105, 0.2)); }

.lightning-bolt {
  position: absolute;
  top: 52%;
  left: 44%;
  width: 5px;
  height: 32%;
  background: #fbbf24;
  clip-path: polygon(50% 0%, 10% 55%, 42% 50%, 25% 100%, 58% 42%, 35% 42%);
  animation: lightningFlash 2s ease infinite;
  z-index: 3;
  filter: drop-shadow(0 0 6px rgba(251, 191, 36, 0.6));
}

.lightning-glow {
  position: absolute;
  top: 45%;
  left: 35%;
  width: 30%;
  height: 30%;
  background: radial-gradient(circle, rgba(251, 191, 36, 0.15), transparent);
  animation: lightningGlow 2s ease infinite;
  z-index: 2;
}

.thunder .rain-drop { background: linear-gradient(to bottom, transparent, rgba(180, 180, 200, 0.5)); }

.snow .cloud-main { background: linear-gradient(135deg, rgba(220, 230, 240, 0.5), rgba(248, 250, 252, 0.2)); }
.snow .cloud-top { background: linear-gradient(135deg, rgba(220, 230, 240, 0.4), rgba(248, 250, 252, 0.15)); }

.snow-flake-icon {
  position: absolute;
  bottom: 4%;
  width: 5px;
  height: 5px;
  background: rgba(255, 255, 255, 0.85);
  border-radius: 50%;
  box-shadow: 0 0 4px rgba(255, 255, 255, 0.4);
  animation: snowFloat 3s linear infinite;
}

.snow-flake-icon::after {
  content: '';
  position: absolute;
  top: -2px;
  left: 2px;
  width: 3px;
  height: 3px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 50%;
}

.fog {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8%;
  height: 100%;
  width: 100%;
}

.fog-line {
  height: 10%;
  background: linear-gradient(90deg, transparent, rgba(148, 163, 184, 0.25), transparent);
  border-radius: 50%;
  animation: fogWave 3.5s ease-in-out infinite;
}

.night {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.moon {
  width: 38%;
  height: 38%;
  border-radius: 50%;
  background: radial-gradient(circle at 60% 40%, #f1f5f9, #cbd5e1);
  box-shadow: 0 0 20px rgba(241, 245, 249, 0.3), 0 0 40px rgba(203, 213, 225, 0.15);
  position: relative;
  animation: moonGlow 4s ease-in-out infinite;
  z-index: 1;
}

.moon-crater {
  position: absolute;
  width: 12%;
  height: 12%;
  background: rgba(0,0,0,0.08);
  border-radius: 50%;
  top: 25%;
  left: 22%;
  z-index: 2;
}

.moon-glow {
  position: absolute;
  width: 60%;
  height: 60%;
  background: radial-gradient(circle, rgba(203, 213, 225, 0.08), transparent);
  border-radius: 50%;
  animation: moonGlowPulse 4s ease-in-out infinite;
}

.star {
  position: absolute;
  background: #f1f5f9;
  border-radius: 50%;
  box-shadow: 0 0 4px rgba(241, 245, 249, 0.5);
  animation: twinkle 2s ease-in-out infinite;
}

@keyframes sunPulse {
  0%, 100% { transform: scale(1); box-shadow: 0 0 30px rgba(251, 191, 36, 0.5), 0 0 60px rgba(251, 191, 36, 0.2); }
  50% { transform: scale(1.06); box-shadow: 0 0 45px rgba(251, 191, 36, 0.6), 0 0 80px rgba(251, 191, 36, 0.3); }
}

@keyframes rayFade {
  0%, 100% { opacity: 0.3; transform-origin: bottom center; }
  50% { opacity: 0.9; }
}

@keyframes ringExpand {
  0% { transform: scale(0.8); opacity: 0.5; }
  100% { transform: scale(1.8); opacity: 0; }
}

@keyframes cloudFloat {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(5px); }
}

@keyframes particleFloat {
  0%, 100% { transform: translateY(0) scale(1); opacity: 0.2; }
  50% { transform: translateY(-8px) scale(1.5); opacity: 0.6; }
}

@keyframes rainFall {
  0% { transform: translateY(0); opacity: 0; }
  15% { opacity: 0.8; }
  85% { opacity: 0.8; }
  100% { transform: translateY(28px); opacity: 0; }
}

@keyframes splashBurst {
  0% { transform: scale(0.5); opacity: 0.5; }
  100% { transform: scale(2); opacity: 0; }
}

@keyframes lightningFlash {
  0%, 88%, 94%, 98% { opacity: 0; transform: scaleY(0.8); }
  90% { opacity: 1; transform: scaleY(1); }
  92% { opacity: 0.3; transform: scaleY(1.1); }
  96% { opacity: 0.7; transform: scaleY(0.9); }
  100% { opacity: 0; }
}

@keyframes lightningGlow {
  0%, 88%, 94%, 98% { opacity: 0; }
  90% { opacity: 1; }
  92% { opacity: 0.2; }
  96% { opacity: 0.5; }
}

@keyframes snowFloat {
  0% { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0; }
  15% { opacity: 1; }
  85% { opacity: 1; }
  100% { transform: translateY(35px) translateX(8px) rotate(180deg); opacity: 0; }
}

@keyframes fogWave {
  0%, 100% { transform: scaleX(1) translateX(0); opacity: 0.2; }
  50% { transform: scaleX(1.15) translateX(5px); opacity: 0.5; }
}

@keyframes moonGlow {
  0%, 100% { box-shadow: 0 0 20px rgba(241, 245, 249, 0.3), 0 0 40px rgba(203, 213, 225, 0.15); }
  50% { box-shadow: 0 0 30px rgba(241, 245, 249, 0.4), 0 0 50px rgba(203, 213, 225, 0.2); }
}

@keyframes moonGlowPulse {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.2); opacity: 0.8; }
}

@keyframes twinkle {
  0%, 100% { opacity: 0.2; transform: scale(0.8); }
  50% { opacity: 0.9; transform: scale(1.3); }
}
</style>
