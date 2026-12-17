<script setup lang="ts">
import { ref } from 'vue';

interface Props {
    src: string;
    imgClass?: string;
    alt?: string;
}

const props = defineProps<Props>();
const isLoaded = ref(false);

const markAsLoaded = () => {
    isLoaded.value = true;
};
</script>

<template>
    <div class="loading-image-wrapper">
        <img
            v-if="!isLoaded"
            src="../assets/img/img-loading.webp"
            :class="props.imgClass"
            draggable="false"
        />
        <img
            v-show="isLoaded"
            :src="props.src"
            :alt="props.alt"
            :class="props.imgClass"
            draggable="false"
            @load="markAsLoaded"
        />
    </div>
</template>

<style scoped>
.loading-image-wrapper {
    position: relative;
}
</style>
