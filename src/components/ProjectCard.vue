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
      
      <div class="card-footer-glow"></div>
    </div>
  </div>
</template>

<script setup>
defineProps(['project']);
</script>

<style scoped>
.project-glass-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: pointer;
}

.project-glass-card:hover {
  transform: translateY(-10px);
  background: rgba(255, 255, 255, 0.07);
  border-color: rgba(13, 202, 240, 0.5);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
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
  color: #a0a0a0;
  line-height: 1.6;
  font-size: 0.95rem;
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