<script setup lang="ts">
// Pure CSS/SVG 4D Obsidian Glass Apparatus — zero WebGL overhead, fast LCP, prefers-reduced-motion compliant
</script>

<template>
  <div class="op-hero-4d" aria-hidden="true">
    <div class="op-ambient-glow"></div>

    <!-- Tilted Silver Orbital Ring Back -->
    <div class="op-ring op-ring-outer"></div>
    <div class="op-ring op-ring-inner"></div>

    <!-- Liquid Glass Refraction Halo -->
    <div class="op-liquid-glass"></div>

    <!-- Core Obsidian Sphere -->
    <div class="op-obsidian-sphere">
      <div class="op-sphere-specular"></div>
      <div class="op-sphere-rim"></div>
    </div>

    <!-- Floating Micro Pearl Nodes -->
    <div class="op-pearl-node op-node-1"></div>
    <div class="op-pearl-node op-node-2"></div>
    <div class="op-pearl-node op-node-3"></div>

    <!-- Spatial Ground Shadow -->
    <div class="op-spatial-shadow"></div>
  </div>
</template>

<style scoped>
.op-hero-4d {
  position: relative;
  width: 100%;
  max-width: 440px;
  aspect-ratio: 1 / 1;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1000px;
  user-select: none;
}

.op-ambient-glow {
  position: absolute;
  width: 78%;
  height: 78%;
  border-radius: 50%;
  background: radial-gradient(circle at 42% 38%, rgba(236, 236, 236, 0.9), rgba(217, 217, 217, 0.25) 55%, transparent 75%);
  filter: blur(22px);
}

.op-obsidian-sphere {
  position: relative;
  width: 52%;
  height: 52%;
  border-radius: 50%;
  background:
    radial-gradient(circle at 32% 28%, #525252 0%, #1c1c1c 34%, #0d0d0d 68%, #050505 100%);
  box-shadow:
    0 28px 55px -14px rgba(8, 8, 8, 0.48),
    inset -14px -18px 34px rgba(255, 255, 255, 0.08),
    inset 10px 12px 26px rgba(255, 255, 255, 0.24);
  z-index: 3;
  animation: op-float 7s ease-in-out infinite;
}

.op-sphere-specular {
  position: absolute;
  top: 12%;
  left: 16%;
  width: 34%;
  height: 22%;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.06) 100%);
  transform: rotate(-28deg);
  filter: blur(1px);
}

.op-sphere-rim {
  position: absolute;
  inset: 2px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.16);
  mask-image: linear-gradient(145deg, #000 10%, transparent 65%);
}

.op-liquid-glass {
  position: absolute;
  width: 66%;
  height: 66%;
  border-radius: 44% 56% 52% 48% / 48% 44% 56% 52%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.42), rgba(236, 236, 236, 0.12) 50%, rgba(166, 166, 166, 0.22));
  border: 1px solid rgba(255, 255, 255, 0.65);
  box-shadow:
    0 18px 38px -14px rgba(23, 23, 23, 0.14),
    inset 0 1px 12px rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(8px);
  z-index: 2;
  animation: op-morph 14s ease-in-out infinite;
}

.op-ring {
  position: absolute;
  border-radius: 50%;
  border-style: solid;
  pointer-events: none;
}

.op-ring-outer {
  width: 86%;
  height: 86%;
  border-width: 1.5px;
  border-color: rgba(166, 166, 166, 0.55) rgba(217, 217, 217, 0.2) rgba(23, 23, 23, 0.35) rgba(255, 255, 255, 0.7);
  transform: rotateX(68deg) rotateY(-18deg);
  z-index: 4;
  animation: op-spin-outer 18s linear infinite;
}

.op-ring-inner {
  width: 72%;
  height: 72%;
  border-width: 1px;
  border-color: rgba(23, 23, 23, 0.28) rgba(166, 166, 166, 0.65) rgba(255, 255, 255, 0.6) rgba(217, 217, 217, 0.2);
  transform: rotateX(64deg) rotateY(24deg);
  z-index: 1;
  animation: op-spin-inner 13s linear infinite reverse;
}

.op-pearl-node {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #FFFFFF, #D9D9D9 55%, #A6A6A6 100%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 6px 14px rgba(8, 8, 8, 0.16);
  z-index: 5;
}

.op-node-1 {
  width: 14px;
  height: 14px;
  top: 18%;
  right: 16%;
  animation: op-float 5.5s ease-in-out infinite 0.5s;
}

.op-node-2 {
  width: 10px;
  height: 10px;
  bottom: 22%;
  left: 14%;
  animation: op-float 6.2s ease-in-out infinite 1.2s;
}

.op-node-3 {
  width: 8px;
  height: 8px;
  top: 64%;
  right: 12%;
  background: #171717;
  border-color: #A6A6A6;
  animation: op-float 4.8s ease-in-out infinite 0.8s;
}

.op-spatial-shadow {
  position: absolute;
  bottom: 6%;
  width: 48%;
  height: 18px;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(8, 8, 8, 0.22) 0%, transparent 72%);
  filter: blur(6px);
  z-index: 0;
}

@keyframes op-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-9px); }
}

@keyframes op-morph {
  0%, 100% {
    border-radius: 44% 56% 52% 48% / 48% 44% 56% 52%;
    transform: rotate(0deg);
  }
  50% {
    border-radius: 52% 48% 44% 56% / 44% 54% 46% 56%;
    transform: rotate(180deg);
  }
}

@keyframes op-spin-outer {
  from { transform: rotateX(68deg) rotateY(-18deg) rotateZ(0deg); }
  to { transform: rotateX(68deg) rotateY(-18deg) rotateZ(360deg); }
}

@keyframes op-spin-inner {
  from { transform: rotateX(64deg) rotateY(24deg) rotateZ(0deg); }
  to { transform: rotateX(64deg) rotateY(24deg) rotateZ(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .op-obsidian-sphere,
  .op-liquid-glass,
  .op-ring-outer,
  .op-ring-inner,
  .op-pearl-node {
    animation: none !important;
  }
}
</style>
