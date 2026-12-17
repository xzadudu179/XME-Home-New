<script setup lang="ts">
import { computed } from 'vue';

interface Props {
    name: string;
    iconClass: string;
    size?: string;
    padding?: string;
}

const props = withDefaults(defineProps<Props>(), {
    size: '1',
    padding: '0.2',
});

const containerStyle = computed(() => ({ fontSize: `${props.size}em` }));
const labelStyle = computed(() => ({ paddingLeft: `${props.padding}em` }));
</script>

<template>
    <span class="icon-label" :style="containerStyle">
        <i :class="props.iconClass" />
        <span :style="labelStyle">{{ props.name }}</span>
    </span>
</template>

<style scoped>
.icon-label {
    padding: 0 5px;
}
</style>
