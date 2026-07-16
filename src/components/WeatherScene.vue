<template>
  <div class="weather-scene" :class="theme">
    <ParticleBackground :theme="theme" :intensity="1.2" />

    <template v-if="theme === 'sunny'">
      <div class="scene sunny-scene">
        <div class="sun-glow-core" />
        <div class="sun-glow-ring" />
        <div class="sun-glow-outer" />
        <div v-for="i in 6" :key="'beam-'+i" class="sun-beam" :style="{ transform: `rotate(${i * 60}deg)` }" />
      </div>
    </template>

    <template v-if="theme === 'night'">
      <div class="scene night-scene">
        <div class="moon-bg" />
        <div class="night-glow" />
        <div class="night-stars-bg" />
        <div class="night-horizon" />
      </div>
    </template>

    <template v-if="theme === 'cloudy'">
      <div class="scene cloudy-scene">
        <div class="cloud-layer cloud-layer-1" />
        <div class="cloud-layer cloud-layer-2" />
        <div class="cloud-layer cloud-layer-3" />
      </div>
    </template>

    <template v-if="theme === 'rainy'">
      <div class="scene rainy-scene">
        <div class="rain-overlay" />
        <div class="rain-mist" />
        <div class="rain-layer rain-layer-1" />
        <div class="rain-layer rain-layer-2" />
      </div>
    </template>

    <template v-if="theme === 'snow'">
      <div class="scene snow-scene">
        <div class="snow-frost" />
        <div class="snow-glow" />
        <div class="snow-layer" />
      </div>
    </template>

    <template v-if="theme === 'fog'">
      <div class="scene fog-scene">
        <div class="fog-layer fog-layer-1" />
        <div class="fog-layer fog-layer-2" />
        <div class="fog-layer fog-layer-3" />
      </div>
    </template>

    <template v-if="theme === 'thunder'">
      <div class="scene thunder-scene">
        <div class="thunder-cloud-layer" />
        <div class="thunder-cloud-layer-2" />
        <div class="thunder-cloud-layer-3" />
      </div>
    </template>
  </div>
</template>

<script setup>
import ParticleBackground from './ParticleBackground.vue'

defineProps({
  theme: { type: String, default: 'sunny' }
})
</script>

<style scoped>
.weather-scene {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
  transition: opacity 0.8s ease;
}

.scene {
  position: absolute;
  inset: 0;
}

/* ===== Sunny ===== */
.sunny-scene { }
.sun-glow-core {
  position: absolute;
  top: 3%;
  right: 8%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(251, 191, 36, 0.15) 0%, rgba(251, 191, 36, 0.05) 30%, transparent 65%);
  animation: sunPulse 5s ease-in-out infinite;
}
.sun-glow-ring {
  position: absolute;
  top: -2%;
  right: 3%;
  width: 550px;
  height: 550px;
  background: radial-gradient(circle, rgba(251, 191, 36, 0.06) 0%, transparent 50%);
  animation: sunPulse 7s ease-in-out infinite 0.5s;
}
.sun-glow-outer {
  position: absolute;
  top: -8%;
  right: -2%;
  width: 750px;
  height: 750px;
  background: radial-gradient(circle, rgba(251, 191, 36, 0.03) 0%, transparent 45%);
  animation: sunPulse 9s ease-in-out infinite 1s;
}
.sun-beam {
  position: absolute;
  top: 3%;
  right: 8%;
  width: 3px;
  height: 200px;
  background: linear-gradient(180deg, rgba(251, 191, 36, 0.08), transparent);
  transform-origin: top center;
  animation: sunBeam 4s ease-in-out infinite;
}

/* ===== Night ===== */
.night-scene { }
.moon-bg {
  position: absolute;
  top: 6%;
  left: 12%;
  width: 100px;
  height: 100px;
  background: radial-gradient(circle at 55% 45%, rgba(241, 245, 249, 0.2), rgba(203, 213, 225, 0.06));
  border-radius: 50%;
  box-shadow: 0 0 80px rgba(241, 245, 249, 0.1), 0 0 160px rgba(203, 213, 225, 0.04);
  animation: moonFloat 7s ease-in-out infinite;
}
.night-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 15% 10%, rgba(99, 102, 241, 0.04), transparent 60%);
}
.night-stars-bg {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(1px 1px at 10% 20%, rgba(255,255,255,0.4), transparent),
    radial-gradient(1px 1px at 25% 5%, rgba(255,255,255,0.3), transparent),
    radial-gradient(1.5px 1.5px at 40% 15%, rgba(255,255,255,0.5), transparent),
    radial-gradient(1px 1px at 55% 8%, rgba(255,255,255,0.3), transparent),
    radial-gradient(1px 1px at 70% 22%, rgba(255,255,255,0.4), transparent),
    radial-gradient(1.5px 1.5px at 85% 12%, rgba(255,255,255,0.5), transparent),
    radial-gradient(1px 1px at 15% 35%, rgba(255,255,255,0.3), transparent),
    radial-gradient(1px 1px at 50% 30%, rgba(255,255,255,0.2), transparent),
    radial-gradient(1px 1px at 80% 40%, rgba(255,255,255,0.3), transparent);
  animation: twinkleBg 4s ease-in-out infinite alternate;
}
.night-horizon {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 30%;
  background: linear-gradient(180deg, transparent, rgba(15, 23, 42, 0.3));
}

/* ===== Cloudy ===== */
.cloudy-scene { }
.cloud-layer {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(148, 163, 184, 0.06), transparent 70%);
}
.cloud-layer-1 {
  top: 5%;
  left: -10%;
  width: 120%;
  height: 30%;
  animation: cloudDriftBg 25s linear infinite;
}
.cloud-layer-2 {
  top: 15%;
  left: -20%;
  width: 140%;
  height: 25%;
  animation: cloudDriftBg 35s linear infinite 5s;
  opacity: 0.6;
}
.cloud-layer-3 {
  top: 25%;
  left: -5%;
  width: 110%;
  height: 20%;
  animation: cloudDriftBg 20s linear infinite 10s;
  opacity: 0.4;
}

/* ===== Rainy ===== */
.rainy-scene { }
.rain-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(15, 27, 51, 0.15) 40%, rgba(12, 18, 34, 0.3) 100%);
}
.rain-mist {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40%;
  background: linear-gradient(0deg, rgba(148, 163, 184, 0.05), transparent);
  animation: fogPulse 6s ease-in-out infinite alternate;
}
.rain-layer {
  position: absolute;
  width: 200%;
  height: 2px;
  border-radius: 50%;
  opacity: 0.3;
}
.rain-layer-1 {
  top: 15%;
  left: -20%;
  height: 3px;
  background: linear-gradient(90deg, transparent, rgba(148, 163, 184, 0.04), transparent);
  animation: rainDrift 8s linear infinite;
}
.rain-layer-2 {
  top: 45%;
  left: -30%;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(148, 163, 184, 0.03), transparent);
  animation: rainDrift 12s linear infinite 3s;
}

/* ===== Snow ===== */
.snow-scene { }
.snow-frost {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 0%, rgba(226, 232, 240, 0.04), transparent 60%);
}
.snow-glow {
  position: absolute;
  top: 5%;
  left: 50%;
  transform: translateX(-50%);
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(226, 232, 240, 0.03), transparent 70%);
  animation: sunPulse 8s ease-in-out infinite alternate;
}
.snow-layer {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 10%, rgba(226, 232, 240, 0.02), transparent),
    radial-gradient(ellipse at 80% 20%, rgba(226, 232, 240, 0.015), transparent);
  animation: snowShimmer 5s ease-in-out infinite alternate;
}

/* ===== Fog ===== */
.fog-scene { }
.fog-layer {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(148, 163, 184, 0.04), transparent 60%);
}
.fog-layer-1 {
  top: 20%;
  left: -15%;
  width: 130%;
  height: 25%;
  animation: cloudDriftBg 30s linear infinite;
}
.fog-layer-2 {
  bottom: 15%;
  left: -25%;
  width: 150%;
  height: 35%;
  animation: cloudDriftBg 40s linear infinite 8s;
  opacity: 0.5;
}
.fog-layer-3 {
  top: 50%;
  left: -5%;
  width: 110%;
  height: 20%;
  animation: cloudDriftBg 25s linear infinite 16s;
  opacity: 0.3;
}

/* ===== Thunder ===== */
.thunder-scene { }
.thunder-cloud-layer {
  position: absolute;
  top: -8%;
  left: -15%;
  width: 130%;
  height: 40%;
  background: linear-gradient(180deg, rgba(55, 65, 81, 0.2), transparent);
  border-radius: 0 0 50% 50%;
  animation: thunderCloudPulse 4s ease-in-out infinite;
}
.thunder-cloud-layer-2 {
  position: absolute;
  top: -3%;
  left: -5%;
  width: 110%;
  height: 30%;
  background: linear-gradient(180deg, rgba(75, 85, 99, 0.12), transparent);
  border-radius: 0 0 40% 40%;
  animation: thunderCloudPulse 6s ease-in-out infinite 0.5s;
}
.thunder-cloud-layer-3 {
  position: absolute;
  top: 2%;
  left: -25%;
  width: 150%;
  height: 25%;
  background: linear-gradient(180deg, rgba(55, 65, 81, 0.08), transparent);
  border-radius: 0 0 60% 60%;
  animation: thunderCloudPulse 5s ease-in-out infinite 1s;
}

@keyframes sunPulse {
  0%, 100% { transform: scale(1); opacity: 0.6; }
  50% { transform: scale(1.12); opacity: 1; }
}

@keyframes sunBeam {
  0%, 100% { opacity: 0; }
  25%, 75% { opacity: 0.6; }
  50% { opacity: 0.3; }
}

@keyframes moonFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes twinkleBg {
  0% { opacity: 0.6; }
  100% { opacity: 1; }
}

@keyframes cloudDriftBg {
  0% { transform: translateX(-10%); }
  100% { transform: translateX(10%); }
}

@keyframes fogPulse {
  0% { opacity: 0.2; }
  100% { opacity: 0.5; }
}

@keyframes rainDrift {
  0% { transform: translateX(-30%); }
  100% { transform: translateX(30%); }
}

@keyframes snowShimmer {
  0% { opacity: 0.4; }
  100% { opacity: 0.8; }
}

@keyframes thunderCloudPulse {
  0%, 100% { opacity: 0.8; }
  50% { opacity: 1; }
}
</style>
