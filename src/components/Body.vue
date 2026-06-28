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
      <span class="divider-text">Study Journey</span>
    </div>

    <div class="journey-card p-4 p-lg-5 rounded-4 shadow-lg border-glass">
      <div class="row g-4 align-items-start mb-4">
        <div class="col-lg-5">
          <span class="journey-kicker">From first line of code to production systems</span>
          <h3 class="journey-title mt-3 mb-3">A focused path into full-stack engineering</h3>
          <p class="journey-intro">
            My growth has moved from academic discipline to real IT support, specialized software training, and hands-on payment system engineering for local financial workflows.
          </p>
        </div>

        <div class="col-lg-7">
          <div class="journey-summary-grid">
            <div class="journey-summary">
              <strong>7</strong>
              <span>major milestones</span>
            </div>
            <div class="journey-summary">
              <strong>3</strong>
              <span>spoken languages in progress</span>
            </div>
            <div class="journey-summary">
              <strong>Full-stack</strong>
              <span>web, mobile, backend, and payments</span>
            </div>
          </div>
        </div>
      </div>

      <div class="timeline">
        <article v-for="item in studyJourney" :key="item.date + item.title" class="timeline-item">
          <div class="timeline-marker"></div>
          <div class="timeline-content">
            <div class="d-flex flex-column flex-md-row justify-content-between gap-2 mb-2">
              <span class="timeline-date">{{ item.date }}</span>
              <span class="timeline-highlight">{{ item.highlight }}</span>
            </div>
            <h4 class="timeline-title">{{ item.title }}</h4>
            <p class="timeline-desc">{{ item.desc }}</p>
            <div class="timeline-skills">
              <span v-for="skill in item.skills" :key="skill" class="timeline-skill">{{ skill }}</span>
            </div>
          </div>
        </article>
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
import { frameworks, languages, ideTools, GPA, studyJourney } from "../assets/data/portfolio";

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
  background: rgba(8, 12, 18, 0.62);
  padding: 10px 25px;
  border-radius: 50px;
  border: 1px solid rgba(255, 255, 255, 0.075);
  transition: all 0.3s ease;
  white-space: nowrap;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035);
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

/* Study Journey */
.journey-card {
  position: relative;
  overflow: hidden;
}

.journey-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.045), transparent 34%),
    radial-gradient(ellipse at top, rgba(13, 202, 240, 0.12), transparent 48%);
  pointer-events: none;
}

.journey-card > * {
  position: relative;
  z-index: 1;
}

.journey-kicker {
  color: #0dcaf0;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.journey-title {
  color: #fff;
  font-size: 2rem;
  font-weight: 900;
  line-height: 1.15;
}

.journey-intro {
  color: #94a3b8;
  line-height: 1.8;
  max-width: 620px;
}

.journey-summary-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.journey-summary {
  min-height: 110px;
  padding: 18px;
  border-radius: 16px;
  background: rgba(5, 8, 13, 0.54);
  border: 1px solid rgba(255, 255, 255, 0.075);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035);
}

.journey-summary strong {
  display: block;
  color: #fff;
  font-size: 1.55rem;
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 10px;
}

.journey-summary span {
  color: #8ea0b7;
  font-size: 0.78rem;
  font-weight: 700;
  line-height: 1.5;
  text-transform: uppercase;
}

.timeline {
  position: relative;
  display: grid;
  gap: 22px;
  margin-top: 32px;
}

.timeline::before {
  content: "";
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: 10px;
  width: 1px;
  background: linear-gradient(180deg, #0dcaf0, rgba(66, 184, 131, 0.45), transparent);
}

.timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 18px;
}

.timeline-marker {
  position: relative;
  width: 21px;
  height: 21px;
  margin-top: 18px;
  border-radius: 50%;
  background: #050505;
  border: 2px solid #0dcaf0;
  box-shadow: 0 0 0 6px rgba(13, 202, 240, 0.09), 0 0 20px rgba(13, 202, 240, 0.35);
  z-index: 1;
}

.timeline-content {
  padding: 22px;
  border-radius: 18px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.035), rgba(255, 255, 255, 0.015)),
    rgba(5, 8, 13, 0.68);
  border: 1px solid rgba(255, 255, 255, 0.075);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.2);
}

.timeline-date {
  color: #0dcaf0;
  font-size: 0.76rem;
  font-weight: 900;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.timeline-highlight {
  color: #42b883;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
}

.timeline-title {
  color: #fff;
  font-size: 1.15rem;
  font-weight: 850;
  margin-bottom: 10px;
}

.timeline-desc {
  color: #9ca3af;
  line-height: 1.75;
  margin-bottom: 16px;
}

.timeline-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.timeline-skill {
  color: #d8f8ff;
  font-size: 0.72rem;
  font-weight: 750;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(13, 202, 240, 0.08);
  border: 1px solid rgba(13, 202, 240, 0.18);
}

/* GPA Dashboard Styles */
.border-glass {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.016)),
    rgba(8, 12, 18, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.085);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.34);
}

.custom-select-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.gpa-select {
  width: 100%;
  appearance: none;
  background: rgba(3, 5, 8, 0.88);
  color: #fff;
  border: 1px solid rgba(13, 202, 240, 0.26);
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
  border: 1px solid rgba(255, 255, 255, 0.095);
  background: rgba(3, 5, 8, 0.92);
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
  .journey-title {
    font-size: 1.55rem;
  }

  .journey-summary-grid {
    grid-template-columns: 1fr;
  }

  .timeline-content {
    padding: 18px;
  }

  .timeline-highlight {
    line-height: 1.45;
  }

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
