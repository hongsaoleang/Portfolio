<template>
  <footer class="mt-5 pt-5 pb-5">
    <div class="glass-footer p-5 rounded-5 text-center border-glass shadow-lg">
      <h3 class="footer-title mb-3">Let's build something together</h3>
      <p class="text-secondary mb-5 mx-auto subtitle">
        Based in Phnom Penh, Cambodia. Available for software development, full-stack projects, and innovative collaborations.
      </p>

      <div class="contact-grid mb-5">
        <a href="https://github.com/hongsaoleang" target="_blank" class="contact-card">
          <i class="bi bi-github mb-2 fs-3"></i>
          <span class="label">GitHub</span>
        </a>
        
        <a href="mailto:hongsaoleang@gmail.com" class="contact-card">
          <i class="bi bi-envelope-at mb-2 fs-3"></i>
          <span class="label">Email</span>
        </a>
        <a href="tel:+85593779991" class="contact-card">
          <i class="bi bi-telephone-outbound mb-2 fs-3"></i>
          <span class="label">093 779 991</span>
        </a>

        <a href="https://www.facebook.com/hong.saoleang.1/" target="_blank" class="contact-card">
          <i class="bi bi-facebook mb-2 fs-3"></i>
          <span class="label">Hong Saoleang</span>
        </a>
      </div>

      <div class="divider mb-4"></div>

      <div class="d-flex flex-column flex-md-row justify-content-between align-items-center px-2">
        <p class="text-secondary small mb-2 mb-md-0">
          &copy; {{ new Date().getFullYear() }} <span class="text-white fw-bold">{{ name }}</span>
        </p>
        <div class="tech-badges d-flex gap-3">
          <span class="badge-custom">Vue.js 3</span>
          <span class="badge-custom">Vite</span>
          <span class="badge-custom">Bootstrap 5</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
defineProps({
  name: {
    type: String,
    default: 'Hong Saoleang'
  }
});
</script>

<style scoped>
.glass-footer {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.016)),
    rgba(8, 12, 18, 0.74);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 28px 90px rgba(0, 0, 0, 0.34);
}

.border-glass {
  border: 1px solid rgba(255, 255, 255, 0.085);
}

.footer-title {
  font-weight: 800;
  letter-spacing: -1px;
  background: linear-gradient(to right, #fff, #0dcaf0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.subtitle {
  max-width: 500px;
  font-size: 0.95rem;
  line-height: 1.6;
}

/* Contact Cards Grid */
.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.contact-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  text-decoration: none;
  color: #888;
  background: rgba(5, 8, 13, 0.58);
  border: 1px solid rgba(255, 255, 255, 0.075);
  border-radius: 16px;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035);
}

.contact-card .label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.contact-card:hover {
  background: rgba(13, 202, 240, 0.1);
  border-color: #0dcaf0;
  color: #fff;
  transform: translateY(-10px);
  box-shadow: 0 10px 20px rgba(13, 202, 240, 0.15);
}

.divider {
  height: 1px;
  width: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
}

.badge-custom {
  font-size: 0.7rem;
  color: #888;
  padding: 4px 10px;
  border-radius: 6px;
  background: rgba(5, 8, 13, 0.64);
  border: 1px solid rgba(255,255,255,0.09);
}

@media (max-width: 576px) {
  .contact-grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
