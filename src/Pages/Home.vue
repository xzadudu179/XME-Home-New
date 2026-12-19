<script setup lang="ts">
import { easeInOut } from 'motion-v';
import AnimatedContent from '@/Templates/Bit/AnimatedContent.vue';
import FadeContent from '@/Templates/Bit/FadeContent.vue';
import FallingText from '@/Templates/Bit/FallingText.vue';
import Particles from '@/Templates/Bit/Particles.vue';
import Footer from '@/Templates/Footer.vue';
import PersonalCard from '@/Templates/PersonalCard.vue';
import ProjectCard from '@/Templates/ProjectCard.vue';
import SectionMarquee from '@/Templates/SectionMarquee.vue';
import { usePageLifecycle } from '@/composables/usePageLifecycle';
import {
    HOME_CONTACT_LINKS,
    HOME_HIGHLIGHTED_TECH,
    HOME_PROFILE_FIELDS,
    HOME_PROJECTS,
    HOME_QR_CONTACTS,
    HOME_ROLES,
    HOME_TECH_STACK_TEXT,
} from '@/data/home';

const { lenis } = usePageLifecycle();

const scrollToAboutSection = () => {
    lenis?.value?.scrollTo(window.innerHeight, {
        offset: 0,
        easing: easeInOut,
        duration: 0.8,
    });
};
</script>

<template>
    <div class="particles-container">
        <Particles :particle-count="200" :particle-spread="13" :speed="0.2" :particle-colors="['#97DAFF', '#E7ECFF']"
            :move-particles-on-hover="false" :particle-hover-factor="0.5" :alpha-particles="true"
            :particle-base-size="100" :size-randomness="1" :camera-distance="20" :disable-rotation="true"
            class="w-full h-full" />
    </div>

    <main class="home-page text-dark-50 hide-scrollbar">
        <section class="hero-section w-full h-[100vh] font-electrolize pb-[100px] md:text-2xl">
            <div translate="no" class="flex-col flex justify-center content-center items-center h-full select-none">
                <AnimatedContent :distance="100" direction="vertical" :duration="1.1" ease="power3.out" :scale="1.1"
                    :threshold="0.1" :delay="0.5">
                    <p><span class="hoverlight">CREATING</span> <i class="fa-light fa-sparkles hoverlight" /> <span
                            class="text-primary-200 hoverlight">DREAMS</span><span class="hoverlight">,</span></p>
                </AnimatedContent>
                <AnimatedContent :distance="100" direction="vertical" :duration="1.5" ease="power3.out" :scale="1.2"
                    :threshold="0.1" :delay="0.9">
                    <p><span class="hoverlight">ACROSS</span> <span class="hoverlight">THE</span> <span
                            class="text-primary-200 hoverlight">W<i
                                class="fa-light fa-earth-asia text-[0.8em] relative bottom-[0.05em]" />RLD</span></p>
                </AnimatedContent>
            </div>
            <FadeContent :blur="true" :duration="1000" :delay="200" :threshold="0.1" easing="ease-out">
                <div class="w-full text-center h-0">
                    <i class="fa-fade fa-regular fa-chevron-down active:text-dark-300 hover:text-dark-50 transition-all text-[50px] relative bottom-[5vh] cursor-target text-dark-400"
                        style="--fa-animation-duration: 1.5s; --fa-fade-opacity: 0.2;" @click="scrollToAboutSection" />
                </div>
            </FadeContent>
        </section>

        <div class="mt-40">
            <SectionMarquee :texts="['CREATING // DESIGNING', 'EXPLORING \\\\ DISCOVERING']" />
        </div>

        <section class="font-electrolize">
            <div class="hg:w-[95vw] m-auto mt-[100px] md:mt-[200px] rounded-[4em]">
                <div class="showcase-section about-section">
                    <AnimatedContent class="showcase-heading" :distance="50" direction="vertical" :duration="1.1"
                        ease="power3.out" :scale="1.1" :threshold="0.1" :delay="0.1">
                        <h1 translate="no" class="section-heading">
                            <span class="hoverlight">
                                - AB<i class="fa-light fa-planet-ringed text-[0.9em]" />UT -
                            </span>
                        </h1>
                    </AnimatedContent>

                    <FadeContent class="showcase-media font-orbitron" :blur="true" :duration="1000" :delay="200"
                        :threshold="0.1" easing="ease-out">
                        <PersonalCard />
                    </FadeContent>

                    <div class="showcase-details font-orbitron max-w-[800px]">
                        <div class="profile-fields font-light">
                            <AnimatedContent v-for="(field, index) in HOME_PROFILE_FIELDS" :key="field.label"
                                :distance="50" direction="vertical" :duration="1.1" ease="power3.out" :scale="1.1"
                                :threshold="0" :delay="(index + 1) * 0.1">
                                <p class="hoverlight">
                                    {{ field.label }}: <span>{{ field.value }}</span>
                                </p>
                            </AnimatedContent>
                        </div>
                    </div>
                </div>

                <div class="showcase-section tech-stack-section">
                    <AnimatedContent class="showcase-heading" :distance="50" direction="vertical" :duration="1.1"
                        ease="power3.out" :scale="1.1" :threshold="0.1" :delay="0.1">
                        <h1 translate="no" class="section-heading tech-stack-heading hoverlight">
                            <span class="hoverlight">
                                -TECH ST<i class="fa-light fa-cubes text-[0.8em] relative bottom-[0.06em]" />CK -
                            </span>
                        </h1>
                    </AnimatedContent>

                    <div class="showcase-details font-orbitron max-w-[800px] text-center">
                        <div class="role-list font-light">
                            <AnimatedContent v-for="(role, index) in HOME_ROLES" :key="role.label" :distance="50"
                                direction="vertical" :duration="1.1" ease="power3.out" :scale="1.1" :threshold="0"
                                :delay="(index + 1) * 0.1">
                                <p class="hoverlight"
                                    :class="{ 'mb-[0.8em] hg:mb-0': index === HOME_ROLES.length - 1 }">
                                    <span v-if="role.highlighted">{{ role.label }}</span>
                                    <template v-else>{{ role.label }}</template>
                                </p>
                            </AnimatedContent>
                        </div>
                    </div>

                    <FadeContent class="showcase-media font-orbitron" :blur="true" :duration="1000" :delay="200"
                        :threshold="0.1" easing="ease-out">
                        <div data-snow-surface data-snow-depth="10"
                            class="physics-skill-box max-w-[800px] w-[90vw] lg:w-[50vw] h-[400px] border-2 rounded-3xl hover:scale-[1.01]">
                            <FallingText :text="HOME_TECH_STACK_TEXT" :highlight-words="HOME_HIGHLIGHTED_TECH"
                                trigger="scroll" :gravity="0.4" font-size="1.8rem" :mouse-constraint-stiffness="1" />
                        </div>
                    </FadeContent>
                </div>
            </div>
        </section>

        <div class="lg:mt-60 mt-[10vw]">
            <SectionMarquee :texts="['PROJEC\u200ATS //', '\\\\ PROJEC\u200ATS']" />
        </div>

        <section class="projects-section text-5xl font-orbitron text-dark-200 text-center pt-[10rem]">
            <ProjectCard v-for="(project, index) in HOME_PROJECTS" :key="project.title"
                :class="index % 2 === 0 ? 'ml-0 hg:ml-[8vw]' : 'mr-0 hg:mr-[8vw]'"
                :reverse-animation-direction="index % 2 === 1" :image-src="project.imageSrc" :title="project.title"
                :href="project.href" :descs="project.descs" :date="project.date" />
        </section>

        <div class="mt-[10rem]">
            <SectionMarquee :texts="[' CONNEC\u200ATION //', '\\\\ CONNEC\u200ATION ']" />
        </div>

        <section class="max-w-[1280px] w-full m-auto mt-60 font-orbitron select-none">
            <AnimatedContent :distance="50" direction="vertical" :duration="1.1" ease="power3.out" :scale="1.1"
                :threshold="0.1" :delay="0.1">
                <h1 translate="no" class="section-heading font-electrolize hoverlight">
                    - CONT<i class="fa-light fa-paper-plane text-[0.85em] relative bottom-[0.05em] pr-[0.03em]" /><span
                        class="pr-2">C</span>T -
                </h1>
            </AnimatedContent>

            <div class="contact-layout flex flex-col md:w-full m-auto justify-center lg:flex-row lg:justify-evenly">
                <div class="flex justify-around lg:justify-between self-center mb-8">
                    <div v-for="qr in HOME_QR_CONTACTS" :key="qr.label" class="flex flex-col items-center">
                        <div class="qr-card image-tint-overlay">
                            <img :src="qr.imageSrc" :alt="qr.label" />
                        </div>
                        <p class="qr-label">{{ qr.label }}</p>
                    </div>
                </div>

                <div
                    class="w-0 h-[18em] border-r-2 border-dark-200 hidden lg:flex place-self-center mb-4 relative right-[4px]" />

                <div
                    class="contact-links-panel no-cursor justify-around self-center px-5 lg:justify-center flex-row-reverse lg:flex-row text-[2.5rem] font-light flex text-center md:text-left mb-5 p-5 lg:px-0">
                    <div class="contact-links-list flex flex-col justify-center text-left">
                        <AnimatedContent v-for="(item, index) in HOME_CONTACT_LINKS" :key="item.label" :distance="30"
                            direction="vertical" :duration="1.1" ease="power3.out" :scale="1.1" :threshold="0.1"
                            :delay="(index + 1) * 0.1">
                            <p :translate="item.noTranslate ? 'no' : undefined">
                                <a :href="item.href" :target="item.isExternal ? '_blank' : undefined"
                                    :class="item.linkClass">
                                    <i :class="item.iconClass" />{{ item.label }}
                                </a>
                            </p>
                        </AnimatedContent>
                    </div>
                    <div class="image-tint-overlay brand-mascot lg:mx-5 hidden md:flex place-self-center">
                        <img src="https://image.179.life/images/xzadudu179-line.webp" class="max-w-[200px]" alt="" />
                    </div>
                </div>
            </div>
        </section>

        <Footer />
    </main>
</template>

<style scoped>
.home-page {
    overflow-x: hidden;
}

.hero-section {
    font-size: min(3.5em, 13vw);
    text-align: center;

    @media (width >=64rem) {
        font-size: min(8rem, 5.5vw);
        margin: auto;
    }

    @media (max-height: 64rem) {
        padding: 5vw;
    }
}

.section-heading {
    font-size: min(14vw, 5.5rem);
    text-align: center;

    @media (width >=64rem) {
        margin-bottom: 50px;
        font-size: 7em;
        line-height: 1;
    }
}

.tech-stack-heading {
    font-size: min(11.5vw, 10vh);

    @media (width >=64rem) {
        font-size: 7em;
    }
}

.showcase-section {
    display: grid;
    grid-template-columns: 1fr;
    grid-template-areas:
        "heading"
        "media"
        "details";
    justify-items: center;
    align-items: center;
    row-gap: min(40px, 4vw);
    width: 100%;
    max-width: 1700px;
    margin: 0 auto 4vw;

    @media (width > 640px) {
        margin-bottom: 5vw;
    }

    @media (width >=64rem) {
        row-gap: 50px;
        margin-bottom: 140px;
    }

    @media (width >=1680px) {
        grid-template-columns: auto auto;
        justify-content: space-around;
        row-gap: 100px;
        width: 80%;
        min-width: 1580px;
        margin-bottom: 300px;
    }
}

.about-section {
    @media (width >=1680px) {
        grid-template-areas:
            "heading ."
            "media details";
    }
}

.tech-stack-section {
    margin-top: 40px;

    @media (width >=64rem) {
        margin-top: 0;
    }

    @media (width >=1680px) {
        grid-template-areas:
            ". heading"
            "details media";
    }
}

.showcase-heading {
    grid-area: heading;
}

.showcase-heading .section-heading {
    margin: 0;
    white-space: nowrap;
}

.showcase-media {
    grid-area: media;
}

.showcase-details {
    grid-area: details;
}

.profile-fields {
    text-align: center;
    font-size: min(48px, 6vw);

    @media (width >=1680px) {
        text-align: left;
        font-size: max(min(3em, 2.2vw), 2.3em);
    }
}

.profile-fields p {
    line-height: 1.8em;
    letter-spacing: 0.2em;

    @media (width <=64rem) {
        font-size: min(max(1.2rem, 5vw), 55px);
    }
}

.profile-fields p span,
.role-list p span {
    color: var(--color-primary-200);
}

.role-list {
    font-size: min(48px, 8vw);
    margin-top: 0;

    @media (width >=1680px) {
        font-size: max(min(3em, 2.2vw), 2.7em);
    }
}

.role-list p {
    line-height: 1.6em;

    @media (width <=64rem) {
        font-size: min(max(1.5rem, 7vw), 50px);
    }
}

.physics-skill-box {
    transition: box-shadow 0.3s;
}

.physics-skill-box:hover {
    box-shadow: 0 0 15px;
}

.projects-section {
    letter-spacing: 0.03em;
}

.contact-layout {
    min-width: 300px;
}

.qr-card {
    max-width: 240px;
    width: 80%;
    min-width: 140px;
    padding: 44px 10px 13px;

    @media (width > 64rem) {
        padding: 44px 0 13px;
    }
}

.qr-card img {
    display: block;
    width: 20vw;
    min-width: 120px;
    margin: auto;
}

.qr-label {
    font-size: min(2rem, 4vw);
}

.image-tint-overlay {
    position: relative;
}

.image-tint-overlay::after {
    content: "";
    z-index: 1;
    position: absolute;
    inset: 0;
    background: var(--color-dark-100);
    mix-blend-mode: multiply;
}

.contact-links-panel {
    letter-spacing: 0.08em;
}

.contact-links-list {
    padding-left: max(0.5em, 6vw);

    @media (width > 64rem) {
        padding-left: 0;
    }
}

.contact-links-panel p {
    margin-top: 0.2em;
    font-size: min(max(2rem, 6vw), 2.5rem);

    @media (width > 48rem) {
        font-size: max(1rem, min(2.5rem, 2.8vw));
    }
}

.contact-links-panel p:first-child {
    margin-top: 0;
}

.contact-links-panel a {
    display: inline-block;
    padding: 0 1rem;
}

.contact-links-panel a:hover,
.contact-links-panel a:active {
    color: var(--color-primary-200);
}

.brand-mascot {
    pointer-events: none;
}

.brand-mascot img {
    width: 15vw;
    min-width: 100px;
    margin-left: 4vw;

    @media (width > 64rem) {
        margin-left: 0;
    }
}

.brand-mascot img:hover {
    filter: drop-shadow(0 0 5px);
}
</style>
