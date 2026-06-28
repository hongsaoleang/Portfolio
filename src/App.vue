<template>
  <div class="portfolio-root">
    <div class="bg-glow"></div>

    <div class="container py-5 position-relative">
      <header class="row align-items-center py-5 min-vh-75">
        <div class="col-lg-7 order-2 order-lg-1 text-center text-lg-start">
          <div class="badge bg-info text-dark mb-3 px-3 py-2 rounded-pill fw-bold">
            AVAILABLE FOR PROJECTS
          </div>
          <h1 class="display-1 fw-black text-white main-title">
            {{ myInfo.name }}
          </h1>
          <h2 class="h3 text-info-gradient mb-4">{{ myInfo.title }}</h2>
          <p class="about-text mb-5">
            {{ myInfo.about }}
          </p>
        </div>

        <div class="col-lg-5 order-1 order-lg-2 mb-5 mb-lg-0 d-flex justify-content-center">
          <div class="profile-image-container">
            <img src="/images/photo.jpg" alt="Saoleang" class="profile-img shadow-2xl">
          </div>
        </div>
      </header>

      <section class="mt-5">
        <h2 class="section-title mb-5">Selected Works</h2>
        <div class="row">
          <ProjectCard v-for="item in myProjects" :key="item.id" :project="item" />
        </div>
      </section>

      <Body />
      <Bottom />
    </div>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap');

body {
  background:
    radial-gradient(circle at 50% -20%, rgba(125, 211, 252, 0.14), transparent 36%),
    linear-gradient(180deg, #080b12 0%, #050608 45%, #030405 100%);
  font-family: 'Plus Jakarta Sans', sans-serif;
  color: #fff;
  overflow-x: hidden;
}

.portfolio-root {
  position: relative;
  min-height: 100vh;
  isolation: isolate;
  overflow: hidden;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.025), transparent 18%),
    linear-gradient(180deg, #080b12 0%, #050608 42%, #030405 100%);
}

.portfolio-root > .container {
  z-index: 1;
}

.portfolio-root::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 72px 72px;
  -webkit-mask-image: radial-gradient(ellipse at top, #000 0%, rgba(0, 0, 0, 0.72) 34%, transparent 72%);
  mask-image: radial-gradient(ellipse at top, #000 0%, rgba(0, 0, 0, 0.72) 34%, transparent 72%);
  opacity: 0.28;
}

.portfolio-root::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse at center, transparent 0%, transparent 48%, rgba(0, 0, 0, 0.68) 100%),
    linear-gradient(180deg, transparent 0%, rgba(3, 4, 5, 0.78) 86%);
}

.bg-glow {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 68% 34% at 50% -8%, rgba(148, 225, 255, 0.28) 0%, rgba(13, 202, 240, 0.12) 34%, transparent 72%),
    radial-gradient(ellipse 44% 28% at 50% 9%, rgba(66, 184, 131, 0.1) 0%, transparent 62%);
}

.bg-glow::before {
  content: "";
  position: absolute;
  top: -34vh;
  left: 50%;
  width: 128vw;
  height: 98vh;
  transform: translateX(-50%);
  background:
    linear-gradient(102deg, transparent 17%, rgba(13, 202, 240, 0.13) 34%, transparent 49%),
    linear-gradient(78deg, transparent 25%, rgba(255, 255, 255, 0.1) 48%, transparent 62%),
    linear-gradient(122deg, transparent 42%, rgba(66, 184, 131, 0.09) 58%, transparent 73%);
  filter: blur(34px);
  opacity: 0.88;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.86) 50%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, 0.86) 50%, transparent 100%);
}

.bg-glow::after {
  content: "";
  position: absolute;
  top: -16vh;
  left: 50%;
  width: min(980px, 112vw);
  height: 420px;
  transform: translateX(-50%);
  background: radial-gradient(ellipse at top, rgba(255, 255, 255, 0.32), rgba(13, 202, 240, 0.14) 38%, transparent 74%);
  filter: blur(18px);
  opacity: 0.72;
}

.main-title {
  font-weight: 800;
  letter-spacing: -3px;
  line-height: 0.9;
}

.text-info-gradient {
  background: linear-gradient(90deg, #0dcaf0, #42b883);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 700;
}

.about-text {
  color: #a4b2c5;
  font-size: 1.1rem;
  line-height: 1.8;
  max-width: 600px;
}

.profile-image-container {
  position: relative;
  padding: 15px;
}

.profile-img {
  width: 350px;
  height: 350px;
  object-fit: cover;
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow:
    0 0 0 8px rgba(255, 255, 255, 0.025),
    0 28px 80px rgba(0, 0, 0, 0.52),
    0 0 60px rgba(13, 202, 240, 0.16);
  animation: morph 8s ease-in-out infinite;
}

.status-orb {
  position: absolute;
  bottom: 40px;
  right: 40px;
  width: 25px;
  height: 25px;
  background: #42b883;
  border-radius: 50%;
  border: 4px solid #050505;
  box-shadow: 0 0 20px #42b883;
}

@keyframes morph {
  0%, 100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
  50% { border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%; }
}

.btn-primary-glow {
  background: #0dcaf0;
  color: #000;
  border: none;
  padding: 12px 30px;
  border-radius: 12px;
  font-weight: 800;
  box-shadow: 0 10px 20px rgba(13, 202, 240, 0.3);
  transition: 0.3s;
}

.btn-primary-glow:hover {
  transform: scale(1.05);
  box-shadow: 0 15px 30px rgba(13, 202, 240, 0.5);
}
</style>
<script setup>
import { myInfo, myProjects } from "./assets/data/portfolio";
import ProjectCard from "./components/ProjectCard.vue";
import Body from "./components/Body.vue";
import Bottom from "./components/Bottom.vue";
</script>
