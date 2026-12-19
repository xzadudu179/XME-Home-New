<script setup lang="ts">
import { provide, ref } from 'vue';
import { VueLenis, useLenis } from 'lenis/vue';
import { MorphIcon } from 'morphicons/vue';
import { Menu, X } from 'lucide';
import DotGrid from './Templates/Bit/DotGrid.vue';
import TargetCursor from './Templates/Bit/TargetCursor.vue';
import Loading from './Templates/Loading.vue';
import NavBlock from './Templates/NavBlock.vue';
import MobileNavBlock from './Templates/MobileNavBlock.vue';
import Snowfall from './Templates/Snowfall.vue';
import SnowNotice from './Templates/SnowNotice.vue';
import SnowToggle from './Templates/SnowToggle.vue';
import { SITE_NAV_ITEMS } from './data/navigation';
import { LENIS_INJECTION_KEY } from './composables/usePageLifecycle';
import { logAstralCatBanner } from './utils/branding';

logAstralCatBanner();

const lenis = useLenis();
provide(LENIS_INJECTION_KEY, lenis);

const isMobileNavOpen = ref(false);

const toggleMobileNav = () => {
    isMobileNavOpen.value = !isMobileNavOpen.value;
};

const closeMobileNav = () => {
    isMobileNavOpen.value = false;
};
</script>

<template>
    <div class="scanlines" />
    <Loading />
    <VueLenis root />
    <Snowfall />
    <!-- <SnowNotice v-if="!isMobileNavOpen" /> -->

    <div class="custom-cursor">
        <TargetCursor :spin-duration="2" :hide-default-cursor="false" />
    </div>

    <div class="w-full h-full fixed overflow-hidden z-[-10] bg-dots">
        <DotGrid
            :dot-size="10"
            :gap="64"
            base-color="#020211"
            active-color="#272e43"
            :proximity="500"
            :speed-trigger="1000"
            :shock-radius="150"
            :shock-strength="-5"
            :max-speed="5000"
            :resistance="750"
            :return-duration="1.3"
            class-name="custom-dot-grid"
        />
    </div>

    <header
        class="desktop-nav-bar w-[100vw] top-0 text-dark-100 hidden md:block fixed z-[1000] border-dark-500"
    >
        <NavBlock :nav-items="SITE_NAV_ITEMS" />
    </header>

    <header
        class="overflow-hidden md:hidden text-dark-100 font-orbitron items-center text-2xl pl-4 pr-5 p-3 fixed bg-dark-900 border-b-2 w-full z-101 flex flex-row justify-between"
    >
        <p><i class="fa-regular fa-planet-ringed" /> XME-HOME</p>
        <p>
            <MorphIcon
                class="transition-all relative top-[0.1em] active:text-primary-300 min-h-[35px]"
                @click="toggleMobileNav"
                :icon="isMobileNavOpen ? X : Menu"
                :size="isMobileNavOpen ? 35 : 30"
                :spring="{ stiffness: 392, damping: 40 }"
            />
        </p>
    </header>

    <aside
        class="mobile-nav-drawer fixed w-[100vw] h-[100vh] overflow-hidden bg-dark-900 z-100 md:hidden"
        :class="isMobileNavOpen ? 'left-0' : 'left-[100vw]'"
    >
        <MobileNavBlock :nav-items="SITE_NAV_ITEMS" @navigate="closeMobileNav" />
        <SnowToggle
            class="absolute bottom-14 left-1/2 -translate-x-1/2 text-dark-200 font-orbitron tracking-[0.08em]"
        />
        <p
            class="text-dark-300 font-orbitron absolute bottom-0 w-full p-5 pb-3 text-center pointer-events-none tracking-[0.08em]"
        >
            CREATING
            <i class="fa-regular fa-star fa-spin" />
            DESIGNING
        </p>
    </aside>

    <div class="overflow-hidden hide-scrollbar">
        <router-view />
    </div>
</template>

<style scoped>
.mobile-nav-drawer {
    transition: left 0.7s cubic-bezier(0.215, 0.610, 0.355, 1);
}

.scanlines {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
        to bottom,
        rgba(255, 255, 255, 0),
        rgba(255, 255, 255, 0) 50%,
        rgba(0, 0, 0, 0.4) 50%,
        rgba(0, 0, 0, 0.4)
    );
    mix-blend-mode: multiply;
    background-size: 100% 4px;
    pointer-events: none;
    z-index: 100000;
    opacity: 0.15;
}

.desktop-nav-bar {
    background: linear-gradient(to top, #0000, #030718cb);
}

.custom-cursor {
    display: block;

    @media (pointer: coarse) {
        display: none;
    }
}
</style>
