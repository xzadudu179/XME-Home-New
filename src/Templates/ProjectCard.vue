<script setup lang="ts">
import SpotlightCard from '@/Templates/Bit/SpotlightCard.vue';
import Magnet from '@/Templates/Bit/Magnet.vue';
import AnimatedContent from './Bit/AnimatedContent.vue';
import LoadingImg from './LoadingImg.vue';

interface Props {
    imageSrc?: string;
    href?: string;
    title?: string;
    descs?: string[];
    date?: string;
    reverseAnimationDirection?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    imageSrc: '#',
    title: 'TITLE',
    href: '#',
    descs: () => ['DESC'],
    date: '0000.00.00',
    reverseAnimationDirection: false,
});

const openProjectLink = () => {
    window.open(props.href, '_blank');
};
</script>

<template>
    <AnimatedContent
        :distance="50"
        direction="horizontal"
        :reverse="props.reverseAnimationDirection"
        :duration="1.1"
        ease="power3.out"
        :initial-opacity="0"
        :animate-opacity="true"
        :scale="1"
        :threshold="0.1"
        :delay="0.1"
    >
        <Magnet
            class="my-[3vh] md:my-[4vw] lg:my-[5vw]"
            :padding="200"
            :disabled="false"
            :magnet-strength="30"
            active-transition="transform 0.6s ease-out"
            inactive-transition="transform 0.6s ease-in-out"
            wrapper-class-name="custom-wrapper"
            inner-class-name="project-magnet-inner"
        >
            <SpotlightCard
                data-snow-surface
                data-snow-depth="10"
                class-name="project-card h-auto min-h-[8.5em] md:h-[30vw] lg:h-auto w-[90vw] lg:w-[85vw] hg:w-[75vw] flex-col md:flex-row md:justify-between color-on-hover bg-dark-850 md:max-h-[630px] text-[70%]"
                spotlight-color="#3D78F232"
            >
                <div class="project-cover">
                    <LoadingImg
                        :src="props.imageSrc"
                        :alt="props.title"
                        img-class="w-full md:w-auto md:h-full overflow-hidden max-w-max select-none flex-none"
                        class="w-full h-full overflow-hidden max-w-max flex relative items-center justify-center"
                    />
                </div>
                <div
                    class="w-full p-3 pt-5 md:pt-8 border-t-8 md:border-t-0 md:border-l-8 border-dark-700 z-5 md:flex flex-col"
                >
                    <div>
                        <p class="hoverlight text-[1.8rem] project-title pb-5 md:pb-8 md:font-light">
                            {{ props.title }}
                        </p>
                        <div class="pt-4 border-t-2 border-dark-600">
                            <p v-for="desc in props.descs" :key="desc" class="project-desc">
                                {{ desc }}
                            </p>
                        </div>
                        <p class="md:hidden text-[0.7rem] pt-3 text-right">
                            Started in {{ props.date }}
                        </p>
                    </div>
                    <div class="hidden md:flex justify-between mt-auto items-end w-full pr-4 self-center">
                        <p class="project-arrow hoverlight font-light text-dark-500 pt-4 pb-[0.3em]">
                            <a :href="props.href" class="no-cursor cursor-target inline-block h-[1em]">
                                <i class="fa-light fa-angle-left" /><i class="fa-light fa-angle-left" /><i
                                    class="fa-light fa-angle-left"
                                />
                            </a>
                        </p>
                        <p class="project-date pb-3 text-dark-500">Started on {{ props.date }}</p>
                    </div>
                </div>
                <div>
                    <button
                        class="project-mobile-btn md:hidden border-2 w-[80vw] h-20 mb-[3vw] text-2xl cursor-target"
                        @click="openProjectLink"
                    >
                        VIEW
                    </button>
                </div>
            </SpotlightCard>
        </Magnet>
    </AnimatedContent>
</template>

<style scoped>
.project-card {
    padding: 0;
    display: flex;
    z-index: 5;
    max-width: 400px;
    border: max(0.2vw, 2px) solid var(--color-dark-200);
    transition: border-color 0.5s, box-shadow 0.5s, background-color 0.5s, color 0.5s;

    @media (pointer: fine) {
        border: max(0.2vw, 2px) solid var(--color-dark-400);
        color: var(--color-dark-300);
    }

    @media (width >= 48rem) {
        max-width: 2000px;
    }
}

.project-card:hover {
    box-shadow: 0 0 2vw #D6DCFC33;
    border-color: var(--color-dark-200);
    color: var(--color-dark-200);
}

.project-cover {
    position: relative;
    z-index: 2;
    overflow: hidden;
    transition: transform 0.7s cubic-bezier(0.215, 0.610, 0.355, 1);

    @media (width >= 48rem) {
        aspect-ratio: 1 / 1;
        width: min(32vw, 800px);
        min-width: 280px;
        display: flex;
    }
}

.project-title {
    @media (width >= 48rem) {
        font-size: min(3.8vw, 2.5em);
    }
}

.project-desc {
    line-height: 1.5em;
    font-size: max(1rem, min(1.5em, 2vw));
    padding-left: min(1em, 1.5vw);
    text-align: left;
}

.project-date {
    font-size: max(0.8rem, min(1em, 1vw));
}

.project-arrow {
    font-size: max(3rem, min(3em, 3vw));
    padding-left: min(1em, 1.5vw);
    transition: color 0.5s ease, text-shadow 0.5s ease;
}

.project-arrow:hover {
    color: var(--color-primary-300);
}

.project-mobile-btn {
    max-width: 360px;
    margin: 0 1rem 1rem;
    border-radius: calc(1.5rem - 1rem);
    cursor: default;
    transition: background-color 0.3s cubic-bezier(0.215, 0.610, 0.355, 1),
        color 0.3s cubic-bezier(0.215, 0.610, 0.355, 1),
        border-color 0.3s cubic-bezier(0.215, 0.610, 0.355, 1),
        text-shadow 0.3s cubic-bezier(0.215, 0.610, 0.355, 1),
        box-shadow 0.3s cubic-bezier(0.215, 0.610, 0.355, 1);

    @media (pointer: fine) {
        cursor: none;
    }
}

.project-mobile-btn:active,
.project-mobile-btn:hover {
    background-color: var(--color-dark-750);
    border-color: var(--color-primary-300);
    color: var(--color-primary-200);
}

.project-magnet-inner * {
    will-change: transform;
}
</style>
