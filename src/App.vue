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
  background-color: #050505;
  font-family: 'Plus Jakarta Sans', sans-serif;
  color: #fff;
  overflow-x: hidden;
}

.bg-glow {
  position: fixed;
  top: -10%;
  right: -10%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(13, 202, 240, 0.15) 0%, transparent 70%);
  z-index: -1;
  filter: blur(80px);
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
  color: #94a3b8;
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
  border: 4px solid rgba(13, 202, 240, 0.3);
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