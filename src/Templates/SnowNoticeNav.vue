<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { useSnowfall } from '@/composables/useSnowfall';

// const REENABLE_HINT_DURATION_MS = 4000;
const { isSnowSeason, isSnowEnabled, toggleSnow } = useSnowfall();
// const { isSnowActive, disableSnow } = useSnowfall();
// const isReenableHintVisible = ref(false);
let hideHintTimer: number | undefined;

// const turnOffSnow = () => {
//     disableSnow();
//     isReenableHintVisible.value = true;

//     window.clearTimeout(hideHintTimer);
//     hideHintTimer = window.setTimeout(() => {
//         isReenableHintVisible.value = false;
//     }, REENABLE_HINT_DURATION_MS);
// };

onBeforeUnmount(() => {
    window.clearTimeout(hideHintTimer);
});
</script>

<template>
    <Transition name="snow-notice" mode="out-in">
        <div key="snowing" class="snow-notice">
            <button type="button" class=" cursor-target hoverlight active-primary" title="切换下雪特效" aria-label="切换下雪特效"
                @click="toggleSnow">
                <i :class="isSnowEnabled ? 'snow-notice-icon-open' : 'snow-notice-close'"
                    class="fa-light fa-snowflake" />
                <!-- <i v-else class="fa-light snow-notice-close fa-snowflake" /> -->
            </button>
        </div>
    </Transition>
</template>

<style scoped>
.snow-notice {
    z-index: 200;
    /* display: inline-flex; */
    /* align-items: center;
    gap: 0.6em; */
    /* padding: 0.5em 0.9em; */
    /* border: 2px solid var(--color-dark-600); */
    /* border-radius: 0.75rem; */
    font-family: var(--font-orbitron);
    font-size: 1.8rem;
    letter-spacing: 0.08em;
    color: var(--color-dark-200);
    user-select: none;

    /*
    @media (width >=48rem) {
        left: 1.5rem;
        bottom: 1.5rem;
    } */
}

.snow-notice-close {
    /* width: calc(1em / 1.1547);
    height: 1em; */
    text-align: center;
    line-height: 1;
    transition: color 0.3s, text-shadow 0.3s;
    /* transform-origin: 48% 50%; */
}

.snow-notice-icon-open {
    /* width: calc(1em / 1.1547);
    height: 1em; */
    text-align: center !important;
    color: var(--color-primary-200);
    text-shadow: 0 0 5px;
    transition: color 0.3s, text-shadow 0.3s;
    line-height: 1;
    /* transform-origin: 48% 50%; */
}


/*
.snow-notice-close {
    padding-left: 0.6em;
    border-left: 2px solid var(--color-dark-600);
    transition: color 0.3s;
} */

.snow-notice-enter-active,
.snow-notice-leave-active {
    transition: opacity 0.4s ease, transform 0.4s ease;
}

.snow-notice-enter-from,
.snow-notice-leave-to {
    opacity: 0;
    transform: translateY(0.75rem);
}
</style>
