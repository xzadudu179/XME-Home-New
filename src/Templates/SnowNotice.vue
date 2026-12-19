<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { useSnowfall } from '@/composables/useSnowfall';

const REENABLE_HINT_DURATION_MS = 4000;

const { isSnowActive, disableSnow } = useSnowfall();
const isReenableHintVisible = ref(false);
let hideHintTimer: number | undefined;

const turnOffSnow = () => {
    disableSnow();
    isReenableHintVisible.value = true;

    window.clearTimeout(hideHintTimer);
    hideHintTimer = window.setTimeout(() => {
        isReenableHintVisible.value = false;
    }, REENABLE_HINT_DURATION_MS);
};

onBeforeUnmount(() => {
    window.clearTimeout(hideHintTimer);
});
</script>

<template>
    <Transition name="snow-notice" mode="out-in">
        <div v-if="isSnowActive" key="snowing" class="snow-notice translucent">
            <i class="snow-notice-icon fa-light fa-snowflake fa-spin" />
            <span>LET IT SNOW</span>
            <button type="button" class="snow-notice-close cursor-target hover-primary active-primary" title="关闭下雪特效"
                aria-label="关闭下雪特效" @click="turnOffSnow">
                <i class="fa-regular fa-xmark" />
            </button>
        </div>
        <div v-else-if="isReenableHintVisible" key="reenable-hint" class="snow-notice translucent">
            <i class="fa-light fa-snowflake" />
            <span class="hidden md:inline">可以在页脚重新开启下雪哦</span>
            <span class="md:hidden">可以在菜单或页脚重新开启下雪哦</span>
        </div>
    </Transition>
</template>

<style scoped>
.snow-notice {
    position: fixed;
    left: 1rem;
    bottom: 1rem;
    z-index: 200;
    display: inline-flex;
    align-items: center;
    gap: 0.6em;
    padding: 0.5em 0.9em;
    border: 2px solid var(--color-dark-600);
    border-radius: 0.75rem;
    font-family: var(--font-orbitron);
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    color: var(--color-dark-200);
    user-select: none;

    @media (width >=48rem) {
        left: 1.5rem;
        bottom: 1.5rem;
        font-size: 0.875rem;
    }
}

.snow-notice-icon {
    --fa-animation-duration: 6s;
    color: var(--color-primary-200);
}

.snow-notice-close {
    padding-left: 0.6em;
    border-left: 2px solid var(--color-dark-600);
    transition: color 0.3s;
}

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
