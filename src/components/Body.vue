<template>
  <div class="tech-section py-5">
    <div class="section-divider">
      <span class="divider-text">Technical Stack</span>
    </div>

    <div v-for="group in marqueeGroups" :key="group.label" class="marquee-wrapper mb-5">
      <div class="d-flex justify-content-between align-items-center mb-2 px-4">
        <span class="tech-label-pro">{{ group.label }}</span>
      </div>
      
      <div class="marquee-container" :class="{ 'rev': group.reverse }">
        <div class="marquee-track">
          <div v-for="(item, i) in [...group.data, ...group.data]" :key="i" class="tech-capsule">
            <img :src="item.src" :alt="item.alt" class="tech-icon">
            <span class="tech-name">{{ item.alt }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="section-divider mt-5">
      <span class="divider-text">Academic Records</span>
    </div>

    <div class="gpa-card p-4 rounded-4 shadow-lg border-glass">
      <div class="row g-4 align-items-center">
        <div class="col-lg-4">
          <div class="p-3">
            <h4 class="text-white fw-bold mb-1">Semester Performance</h4>
            <p class="text-secondary small mb-4">Select a semester to view verified results.</p>
            
            <div class="custom-select-wrapper mb-4">
              <select v-model="selectedSemId" class="gpa-select">
                <option v-for="sem in GPA" :key="sem.id" :value="sem.id">
                  {{ sem.semester }}
                </option>
              </select>
              <i class="bi bi-chevron-down select-icon"></i>
            </div>

            <div class="gpa-display mt-4">
              <label class="text-info tiny-text fw-bold ls-2">SEMESTER GPA</label>
              <div class="d-flex align-items-baseline">
                <h2 class="gpa-number mb-0">{{ activeSem.score }}</h2>
                <span class="text-secondary ms-2 fw-bold">/ 4.0</span>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-8">
          <div class="transcript-box">
            <transition name="zoom-fade" mode="out-in">
              <img 
                :src="activeSem.image" 
                :key="activeSem.id" 
                class="img-fluid transcript-img"
                alt="Transcript Preview"
              >
            </transition>
            <div class="glass-overlay">
              <span class="badge rounded-pill bg-info text-dark shadow-sm px-3">
                <i class="bi bi-patch-check-fill me-1"></i> Verified Result
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { frameworks, languages, ideTools, GPA } from "../assets/data/portfolio";

// Configuration for Marquee animations
const marqueeGroups = [
  { label: "Core Frameworks", data: frameworks, reverse: false },
  { label: "Programming Languages", data: languages, reverse: true },
  { label: "Engineering Tools", data: ideTools, reverse: false }
];

// Reactive state for GPA selection
const selectedSemId = ref(GPA[0]?.id || 1);

// Computed property to derive the active semester data
const activeSem = computed(() => {
  return GPA.find(s => s.id === selectedSemId.value) || GPA[0];
});
</script>

<style scoped>
/* Common Utility Styles */
.ls-2 { letter-spacing: 2px; }
.tiny-text { font-size: 0.65rem; text-transform: uppercase; }

/* Section Dividers */
.section-divider {
  display: flex;
  align-items: center;
  margin: 60px 0 40px;
}

.divider-text {
  color: #fff;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 4px;
  font-size: 0.8rem;
  padding-right: 20px;
}

.section-divider::after {
  content: "";
  flex-grow: 1;
  height: 1px;
  background: linear-gradient(90deg, rgba(13, 202, 240, 0.4), transparent);
}

/* Marquee Logic */
.tech-label-pro {
  font-size: 0.7rem;
  font-weight: 700;
  color: #0dcaf0;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.marquee-container {
  display: flex;
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, #000 15%, #000 85%, transparent);
  padding: 15px 0;
}

.marquee-track {
  display: flex;
  gap: 3rem;
  animation: scroll 40s linear infinite;
}

.rev .marquee-track {
  animation: scroll-reverse 40s linear infinite;
}

.tech-capsule {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.03);
  padding: 10px 25px;
  border-radius: 50px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
  white-space: nowrap;
}

.tech-capsule:hover {
  background: rgba(13, 202, 240, 0.1);
  border-color: #0dcaf0;
  transform: translateY(-5px);
}

.tech-icon {
  width: 28px;
  height: 28px;
  filter: grayscale(1) brightness(1.2);
  transition: 0.3s;
}

.tech-capsule:hover .tech-icon {
  filter: grayscale(0) drop-shadow(0 0 5px #0dcaf0);
}

.tech-name {
  color: #aaa;
  font-size: 0.85rem;
  font-weight: 600;
}


.tech-capsule:hover .tech-name { color: #fff; }

/* GPA Dashboard Styles */
.border-glass {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
}

.custom-select-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.gpa-select {
  width: 100%;
  appearance: none;
  background: #000;
  color: #fff;
  border: 1px solid rgba(13, 202, 240, 0.2);
  padding: 14px 20px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
}

.select-icon {
  position: absolute;
  right: 15px;
  color: #0dcaf0;
  pointer-events: none;
}

.gpa-number {
  font-size: 4rem;
  font-weight: 900;
  background: linear-gradient(135deg, #0dcaf0, #42b883);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 5px 15px rgba(13, 202, 240, 0.2));
}

.transcript-box {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #000;
  box-shadow: 0 20px 50px rgba(0,0,0,0.5);
}

.transcript-img {
  padding: 10px;
  width: 100%;
  height: 350px;
  transition: 0.6s cubic-bezier(0.23, 1, 0.32, 1);
}

.transcript-box:hover .transcript-img {
  transform: scale(1.01);
}

.glass-overlay {
  position: absolute;
  top: 20px;
  right: 20px;
}

/* Animation Keyframes */
@keyframes scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes scroll-reverse {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}
@media (max-width: 768px) {
  .transcript-img {
    height: 300px; 
    padding: 5px;
  }
  .transcript-box {
    margin: 0 -10px; 
    border-radius: 12px;
  }

  .gpa-number {
    font-size: 3rem;
  }
}
/* Vue Transitions */
.zoom-fade-enter-active, .zoom-fade-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.zoom-fade-enter-from {
  opacity: 0;
  transform: scale(0.95);
}
.zoom-fade-leave-to {
  opacity: 0;
  transform: scale(1.05);
}
</style>