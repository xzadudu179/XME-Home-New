<script setup lang="ts">
import DotGrid from "./Templates/Bit/DotGrid.vue";
import { MorphIcon } from "morphicons/vue";
import { Menu, X } from "lucide";
import NavBlock from "./Templates/NavBlock.vue";
import TargetCursor from "./Templates/Bit/TargetCursor.vue";
import Loading from "./Templates/Loading.vue";
import SwitchCursorBtn from "./Templates/SwitchCursorBtn.vue";
import MobileNavBlock from "./Templates/MobileNavBlock.vue";
console.log(`
   ____________________________________________________________________________________________________
  /   ______     ______     ______   ______     ______     __            ______     ______     ______  \\
 /   /\\  __ \\   /\\  ___\\   /\\__  _\\ /\\  == \\   /\\  __ \\   /\\ \\          /\\  ___\\   /\\  __ \\   /\\__  _\\  \\
 \\   \\ \\  __ \\  \\ \\___  \\  \\/_/\\ \\/ \\ \\  __<   \\ \\  __ \\  \\ \\ \\____     \\ \\ \\____  \\ \\  __ \\  \\/_/\\ \\/   \\
  \\   \\ \\_\\ \\_\\  \\/\\_____\\    \\ \\_\\  \\ \\_\\ \\_\\  \\ \\_\\ \\_\\  \\ \\_____\\     \\ \\_____\\  \\ \\_\\ \\_\\    \\ \\_\\    \\
   \\   \\/_/\\/_/   \\/_____/     \\/_/   \\/_/ /_/   \\/_/\\/_/   \\/_____/      \\/_____/   \\/_/\\/_/     \\/_/    /
    \\____________________________________________________________________________________________________/
`);

import { provide, watch, ref, onMounted, onBeforeUnmount } from 'vue'
import { VueLenis, useLenis } from 'lenis/vue' // Also available as global imports, no need to import them manually
const lenisOptions = {
    // lenis options (optional)
}

const lenis = useLenis((lenis) => {
    // called every scroll
})

provide('lenis', lenis)
watch(
    lenis,
    (lenis) => {
        // lenis instance
    },
    { immediate: true }
)



// ---------------------- //



onBeforeUnmount(() => {
})

const switchClass = (id: string, className: string) => {
    const el = document.getElementById(id)
    if (el?.classList.contains(className)) {
        el.classList.remove(className)
    } else {
        el?.classList.add(className)
    }
}

let observer

onMounted(() => {
    const el = document.getElementById('mobile-nav')!;
    observer = new MutationObserver(() => {
        mobileOpen.value = el.classList.contains('left')
    })

    observer.observe(el, {
        attributes: true,
        attributeFilter: ['class']
    })
    mobileOpen.value = el.classList.contains('left')
    // console.log(`om ${mobileOpen.value}`);
})

const mobileOpen = ref(false);
const beleft = () => {
    switchClass('mobile-nav', 'left')
}
</script>

<template>
    <div class="scanlines"></div>
    <Loading ref="loading"></Loading>
    <!-- Lenis -->
    <VueLenis root :options="lenisOptions" />
    <!-- Background -->
    <div class="cursor">
        <TargetCursor :spin-duration="2" :hide-default-cursor="false" />
    </div>
    <div class="w-full h-full fixed overflow-hidden z-[-10] bg-dots">
        <DotGrid :dot-size="10" :gap="64" base-color="#020211" active-color="#272e43" :proximity="500"
            :speed-trigger="1000" :shock-radius="150" :shock-strength="-5" :max-speed="5000" :resistance="750"
            :return-duration="1.3" class-name="custom-dot-grid" />
    </div>
    <!-- Nav -->
    <div
        class="nav-container w-[100vw] lg:w-[100vw] top-0 text-dark-100 hidden md:block fixed z-[1000] border-dark-500 pointer-events-none">
        <NavBlock
            :navItems="[{ text: 'Home', href: '/' }, { text: 'About', href: '/about' }, { text: 'Links', href: '/links' }, { text: 'Notes', href: 'https://blog.xzadudu179.top' }]" />
    </div>
    <!-- switch cursor btn -->
    <!-- <SwitchCursorBtn></SwitchCursorBtn> -->
    <!-- Mobile Nav -->
    <div
        class="overflow-hidden md:hidden text-dark-100 font-orbitron items-center text-2xl pl-4 pr-5 p-3 fixed bg-dark-900 border-b-2 w-full z-101 flex flex-row  justify-between">
        <p><i class="fa-regular fa-planet-ringed"></i> XME-HOME</p>
        <p>
            <MorphIcon class=" transition-all relative top-[0.1em] active:text-primary-300 min-h-[35px]" @click="beleft"
                :icon="mobileOpen ? X : Menu" :size="mobileOpen ? 35 : 30" :spring="{
                    stiffness: 392,
                    damping: 40
                }"></MorphIcon>
        </p>
        <!-- <div class="w-[1.3rem] h-[1rem] mr-2" id="menu-mark" @click="beleft">
      <div class="xmark border-b-2 mb-1.5 relative" id="x1"></div>
      <div class="xmark border-b-2 mb-1.5" id="x2"></div>
      <div class="xmark border-b-2 mb-1.5 relative" id="x3"></div>
    </div> -->

    </div>
    <div id="mobile-nav"
        class="fixed w-[100vw] h-[100vh] overflow-hidden bg-dark-900 z-100 left-[100vw] mobile-nav-item md:hidden">
        <MobileNavBlock
            :navItems="[{ text: 'Home', href: '/' }, { text: 'About', href: '/about' }, { text: 'Links', href: '/links' }, { text: 'Notes', href: 'https://blog.xzadudu179.top' }]" />
        <p
            class="text-dark-300 font-orbitron absolute bottom-0 w-full p-5 pb-3 text-center pointer-events-none tracking-[0.08em]">
            CREATING
            <i class="fa-regular fa-star fa-spin"></i>
            DESIGNING
        </p>
    </div>
    <!-- 关于一个黑乎乎的效果 -->
    <!-- <div class="pointer-events-none h-[100vh] w-[100vw] overflow-y-auto fixed">
    <div class="pointer-events-none black-gradient">

    </div>
  </div> -->
    <!-- Main -->
    <div class="overflow-hidden hide-scrollbar">
        <router-view class=""></router-view>
    </div>

</template>

<style scoped>
.mobile-nav-item {
    transition-property: text-shadow, color, background;
    transition: 0.7s cubic-bezier(0.215, 0.610, 0.355, 1);
}

.scanlines {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to bottom, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0) 50%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0.4));
    mix-blend-mode: multiply;
    background-size: 100% 4px;
    pointer-events: none;
    z-index: 100000;
    opacity: 0.15;
}

/* .xmark {
    transition: all 0.5s;
} */

.rt {
    rotate: 45deg;
    position: relative;
    transform: translateY(50%);
    left: 0%;
    /* transform: translate(0, -50%); */
    margin-bottom: 0;
}

.nav-container {
    background: linear-gradient(to top, #0000, #030718cb);
}

.black-gradient {

    height: 80px;
    width: 100%;
    bottom: 0;
    position: sticky;
    z-index: 100;
    background: linear-gradient(to bottom, #0000, #080a16dd);
    /* background: red; */
}

.rl {
    position: relative;
    /* top: 30%; */
    left: 0%;
    rotate: -45deg;
}

.left {
    left: 0 !important
}


.cursor {
    display: block;

    @media (pointer: coarse) {
        display: none;
    }

    @media (pointer: fine) {
        display: block;
    }
}
</style>