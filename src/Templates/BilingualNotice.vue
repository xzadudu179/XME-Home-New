<script setup lang="ts">
import AnimatedContent from './Bit/AnimatedContent.vue';
import type { BilingualMessageLine } from '@/types/site';

interface Props {
    lines: BilingualMessageLine[];
    baseDelay?: number;
    delayStep?: number;
}

const props = withDefaults(defineProps<Props>(), {
    baseDelay: 0,
    delayStep: 0.1,
});
</script>

<template>
    <div class="bilingual-notice text-left text-lg md:text-xl text-dark-100 font-normal pb-4 pl-[1em]">
        <AnimatedContent
            v-for="(line, index) in props.lines"
            :key="line.text"
            :distance="20"
            direction="vertical"
            :reverse="false"
            :duration="1.1"
            ease="power3.out"
            :initial-opacity="0"
            :animate-opacity="true"
            :scale="1"
            :threshold="0"
            :always-play="false"
            :delay="props.baseDelay + index * props.delayStep"
        >
            <p v-if="line.isComment">
                <span class="hoverlight text-primary-200 text-sm md:text-lg">{{ line.text }}</span>
            </p>
            <p v-else class="font-normal">
                <span class="hoverlight">{{ line.text }}</span>
            </p>
        </AnimatedContent>
        <slot />
    </div>
</template>

<style scoped>
.bilingual-notice p {
    margin-top: 0.4em;
}
</style>
