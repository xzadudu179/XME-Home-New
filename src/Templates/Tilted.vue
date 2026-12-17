<script setup lang="ts">
import { computed, onUnmounted, reactive, ref } from 'vue';
import { throttle } from 'lodash';

interface Props {
    width?: string;
    height?: string;
    rotateAmplitude?: number;
    cardClass?: string;
    scale?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    width: undefined,
    height: undefined,
    rotateAmplitude: 2,
    cardClass: '',
    scale: true,
});

const containerRef = ref<HTMLElement | null>(null);

const tiltState = reactive({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
});

const updateTiltAngles = (event: MouseEvent) => {
    if (!containerRef.value) return;

    const rect = containerRef.value.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;

    tiltState.rotateX = (-offsetY / (rect.height / 2)) * props.rotateAmplitude;
    tiltState.rotateY = (offsetX / (rect.width / 2)) * props.rotateAmplitude;
};

const handleMouseMove = throttle(updateTiltAngles, 32);

const handleMouseEnter = () => {
    if (props.scale) {
        tiltState.scale = 1.02;
    }
};

const handleMouseLeave = () => {
    handleMouseMove.cancel();
    tiltState.rotateX = 0;
    tiltState.rotateY = 0;
    tiltState.scale = 1;
};

onUnmounted(() => {
    handleMouseMove.cancel();
});

const containerStyle = computed(() => ({
    transform: `perspective(800px) rotateX(${tiltState.rotateX}deg) rotateY(${tiltState.rotateY}deg) scale(${tiltState.scale})`,
    transition: tiltState.scale === 1 ? 'transform 0.5s ease' : 'transform 0.2s ease',
    ...(props.height ? { height: props.height } : {}),
    ...(props.width ? { width: props.width } : {}),
}));
</script>

<template>
    <div
        ref="containerRef"
        :class="['tilted-container', props.cardClass]"
        :style="containerStyle"
        @mousemove="handleMouseMove"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
    >
        <slot />
    </div>
</template>

<style scoped>
.tilted-container {
    will-change: transform;
}
</style>
