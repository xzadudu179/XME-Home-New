<script setup lang="ts">
import { useRouter } from 'vue-router';
import FadeContent from '@/Templates/Bit/FadeContent.vue';
import Galaxy from '@/Templates/Bit/Galaxy.vue';
import { usePageLifecycle } from '@/composables/usePageLifecycle';

const router = useRouter();
usePageLifecycle({ scrollToTop: false });

const returnHome = () => {
    router.push('/');
};
</script>

<template>
    <div class="fixed w-full h-full z-[-5]">
        <Galaxy
            :mouse-repulsion="false"
            :mouse-interaction="true"
            :density="1.3"
            :glow-intensity="0.3"
            :saturation="0.3"
            :hue-shift="240"
            :transparent="false"
            :star-speed="0.3"
            :rotation-speed="0.05"
            :twinkle-intensity="0.3"
        />
    </div>

    <div
        class="pointer-events-none font-orbitron font-light text-dark-50 w-full lg:w-[1000px] text-[max(7vw,30px)] sm:text-[5vw] lg:text-4xl text-center justify-center flex flex-col absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
    >
        <FadeContent :blur="true" :duration="500" :delay="600" :threshold="0.1" easing="ease-out">
            <p class="lg:text-5xl mb-6">
                <span>NOTHING HERE...</span> <span>ONLY STARS...</span>
            </p>
            <p
                class="back-home-button pointer-events-auto text-[max(6vw,20px)] sm:text-[3.5vw] lg:text-3xl border-2 w-[80%] sm:w-[300px] p-5 rounded-2xl text-primary-200 hover:text-primary-100 cursor-target m-auto"
                @click="returnHome"
            >
                BACK HOME
            </p>
        </FadeContent>
        <FadeContent :blur="true" :duration="1000" :delay="1000" :threshold="0.1" easing="ease-out">
            <p class="text-2xl hovertrans mt-6">[ 404 NOT FOUND ]</p>
        </FadeContent>
    </div>
</template>

<style scoped>
.back-home-button {
    transition: color 0.3s, background-color 0.3s, border-color 0.3s, text-shadow 0.3s, box-shadow 0.3s;
}

.back-home-button:hover {
    box-shadow: 0 0 5px;
    text-shadow: 0 0 5px;
}
</style>
