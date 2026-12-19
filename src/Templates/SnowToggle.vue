<script setup lang="ts">
import { useSnowfall } from '@/composables/useSnowfall';

const { isSnowSeason, isSnowEnabled, toggleSnow } = useSnowfall();
</script>

<template>
    <button
        v-if="isSnowSeason"
        type="button"
        class="snow-toggle cursor-target hover-primary active-primary"
        :aria-pressed="isSnowEnabled"
        @click="toggleSnow"
    >
        <i class="fa-light fa-snowflake" />
        {{ isSnowEnabled ? '关闭下雪' : '开启下雪' }}
    </button>
</template>

<style scoped>
.snow-toggle {
    transition: color 0.3s;
}
</style>
