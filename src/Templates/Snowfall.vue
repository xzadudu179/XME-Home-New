<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import { useSnowfall } from '@/composables/useSnowfall';
import { SnowfallEngine } from '@/effects/snowfall/SnowfallEngine';

const { isSnowActive } = useSnowfall();
const canvasRef = ref<HTMLCanvasElement | null>(null);
let engine: SnowfallEngine | null = null;

const stopEngine = () => {
    engine?.stop();
    engine = null;
};

watch(
    canvasRef,
    (canvas) => {
        stopEngine();
        if (!canvas) return;
        engine = new SnowfallEngine(canvas);
        engine.start();
    },
    { flush: 'post' },
);

onBeforeUnmount(stopEngine);
</script>

<template>
    <Transition name="snowfall-fade">
        <canvas v-if="isSnowActive" ref="canvasRef" class="snowfall-canvas" aria-hidden="true" />
    </Transition>
</template>

<style scoped>
.snowfall-canvas {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 99;
}

.snowfall-fade-enter-active,
.snowfall-fade-leave-active {
    transition: opacity 1s ease;
}

.snowfall-fade-enter-from,
.snowfall-fade-leave-to {
    opacity: 0;
}
</style>
