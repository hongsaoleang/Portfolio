<template>
  <div class="col-md-6 mb-4">
    <div class="project-glass-card p-4 h-100">
      <div class="d-flex justify-content-between align-items-start mb-3">
        <h3 class="project-title">{{ project.name }}</h3>
        <i class="bi bi-arrow-up-right-circle text-info fs-4"></i>
      </div>
      
      <div class="tech-stack mb-4">
        <span v-for="tag in project.tech" :key="tag" class="custom-badge">
          {{ tag }}
        </span>
      </div>
      
      <p class="project-desc">{{ project.desc }}</p>

      <a
        v-if="hasRepository"
        class="repository-link"
        :href="project.repository"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`Open ${project.name} GitHub repository`"
      >
        <i class="bi bi-github"></i>
        <span>View Repository</span>
        <i class="bi bi-arrow-up-right"></i>
      </a>
      <button v-else class="repository-link repository-link-disabled" type="button" disabled>
        <i class="bi bi-github"></i>
        <span>Add Repository</span>
      </button>
      
      <div class="card-footer-glow"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps(['project']);

const hasRepository = computed(() => {
  return props.project.repository && props.project.repository !== "#";
});
</script>

<style scoped>
.project-glass-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.018)),
    rgba(8, 12, 18, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.project-glass-card:hover {
  transform: translateY(-10px);
  background:
    linear-gradient(180deg, rgba(13, 202, 240, 0.08), rgba(255, 255, 255, 0.026)),
    rgba(8, 12, 18, 0.82);
  border-color: rgba(13, 202, 240, 0.38);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.44), 0 0 34px rgba(13, 202, 240, 0.12);
}

.project-title {
  color: #fff;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.custom-badge {
  background: rgba(13, 202, 240, 0.1);
  color: #0dcaf0;
  padding: 5px 12px;
  border-radius: 100px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-right: 8px;
  border: 1px solid rgba(13, 202, 240, 0.2);
}

.project-desc {
  color: #9aa8bb;
  line-height: 1.6;
  font-size: 0.95rem;
  margin-bottom: 22px;
}

.repository-link {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: fit-content;
  margin-top: auto;
  color: #061015;
  background: #0dcaf0;
  border: 1px solid rgba(13, 202, 240, 0.55);
  border-radius: 999px;
  padding: 9px 15px;
  font-size: 0.78rem;
  font-weight: 800;
  text-decoration: none;
  transition: 0.25s ease;
  box-shadow: 0 12px 24px rgba(13, 202, 240, 0.18);
}

.repository-link:hover,
.repository-link:focus-visible {
  color: #000;
  background: #7de3ff;
  transform: translateY(-2px);
  box-shadow: 0 16px 30px rgba(13, 202, 240, 0.26);
}

.repository-link:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.75);
  outline-offset: 3px;
}

.repository-link-disabled {
  color: #8090a3;
  background: rgba(255, 255, 255, 0.045);
  border-color: rgba(255, 255, 255, 0.08);
  cursor: not-allowed;
  box-shadow: none;
}

.card-footer-glow {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, transparent, #0dcaf0, transparent);
  opacity: 0;
  transition: 0.3s;
}

.project-glass-card:hover .card-footer-glow {
  opacity: 1;
}
</style>
