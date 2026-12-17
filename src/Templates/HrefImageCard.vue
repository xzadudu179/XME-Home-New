<script setup lang="ts">
import FadeContent from './Bit/FadeContent.vue';
import TiltedCard from './Bit/TiltedCard.vue';

interface Props {
    name?: string;
    image: string;
    href: string;
    delay?: number;
    alwaysPlay?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    name: '',
    delay: 300,
    alwaysPlay: false,
});
</script>

<template>
    <FadeContent
        :blur="true"
        :duration="1000"
        :delay="props.delay"
        :threshold="0"
        :initial-opacity="0"
        :always-play="props.alwaysPlay"
        easing="ease-out"
    >
        <TiltedCard
            :image-src="props.image"
            :alt-text="props.name"
            caption-text="Click to visit"
            container-height="280px"
            container-width="280px"
            image-height="280px"
            image-width="280px"
            :rotate-amplitude="7"
            :scale-on-hover="1.05"
            :show-mobile-warning="false"
            :show-tooltip="false"
            class="m-auto mt-10 color-on-hover select-none md:mx-5"
            :display-overlay-content="true"
            :overlay-content="true"
        >
            <template #overlay>
                <div class="m-5 w-[300px] h-full">
                    <p class="overlay-badge shadow-2xs rounded-xl text-[0.9rem] p-2 inline-block">
                        {{ props.name }}
                    </p>
                </div>
                <div>
                    <a
                        :href="props.href"
                        class="overlay-badge hoverlight hover-primary active-primary shadow-2xs rounded-xl text-[0.9rem] p-2 absolute top-56 left-45 cursor-target no-cursor"
                    >
                        visit &gt;&gt;
                    </a>
                </div>
            </template>
        </TiltedCard>
    </FadeContent>
</template>

<style scoped>
.overlay-badge {
    background-color: #1C1F37DD;
    transition: color 0.3s;
}
</style>
