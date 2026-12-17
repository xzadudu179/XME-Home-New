<script setup lang="ts">
import ScrollVelocity from './Bit/ScrollVelocity.vue';

const props = defineProps<{
    texts: string[];
}>();
</script>

<template>
    <ScrollVelocity
        :texts="props.texts"
        :velocity="100"
        :damping="50"
        :stiffness="400"
        :velocity-mapping="{ input: [0, 1000], output: [0, 5] }"
        class-name="font-electrolize font-light text-[4rem] lg:text-[8rem]/40 select-none text-dark-200"
        parallax-class-name="custom-parallax"
        scroller-class-name="custom-scroller"
    />
</template>
