<script setup lang="ts">
import SpotlightCard from './Bit/SpotlightCard.vue';
import Magnet from './Bit/Magnet.vue';
import AnimatedContent from './Bit/AnimatedContent.vue';
import LoadingImg from './LoadingImg.vue';

interface Props {
    name: string;
    desc?: string;
    avatar: string;
    customPosition?: string;
    thumbnail?: string;
    pinned?: boolean;
    disableMagnet?: boolean;
    href: string;
    delay?: number;
    alwaysPlay?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    desc: '',
    customPosition: 'center',
    thumbnail: '',
    pinned: false,
    disableMagnet: false,
    delay: 0.2,
    alwaysPlay: false,
});
</script>

<template>
    <AnimatedContent
        :distance="50"
        direction="vertical"
        :reverse="false"
        :duration="1.1"
        ease="power3.out"
        :initial-opacity="0"
        :animate-opacity="true"
        :scale="1.05"
        :threshold="0"
        :always-play="props.alwaysPlay"
        :delay="props.delay"
    >
        <Magnet
            :padding="200"
            :disabled="props.disableMagnet"
            :magnet-strength="60"
            active-transition="transform 0.6s ease-out"
            inactive-transition="transform 0.6s ease-in-out"
            wrapper-class-name="custom-wrapper"
            inner-class-name="custom-inner"
        >
            <SpotlightCard
                data-snow-surface
                data-snow-depth="8"
                class-name="link-card color-on-hover rounded-[2vw] md:rounded-[1vw] lg:rounded-[15px] overflow-hidden border-2 md:border-[0.4vw] lg:border-4 border-dark-600 hover:border-dark-500"
                spotlight-color="#3D78F232"
            >
                <div
                    v-if="props.pinned && props.thumbnail !== ''"
                    class="link-thumbnail h-[30vw] md:h-[15vw] max-h-[270px] min-h-[100px] border-b-3 border-dark-700"
                    :style="{
                        backgroundImage: `url(${props.thumbnail})`,
                        backgroundPosition: `center ${props.customPosition}`,
                    }"
                />
                <div
                    class="max-h-[300px] w-[90vw] md:w-[40vw] max-w-[800px] justify-between flex text-[5vw] bg-dark-850 md:text-4xl"
                >
                    <div class="link-avatar-frame">
                        <LoadingImg
                            :src="props.avatar"
                            :alt="props.name"
                            img-class="w-full md:w-auto md:h-full overflow-hidden max-w-max select-none flex-none"
                            class="link-avatar-image max-h-[20vw] h-[20vw] max-w-[20vw] w-[20vw] select-none overflow-hidden flex items-center justify-center"
                        />
                    </div>
                    <div class="link-text-column ml-[3vw] flex flex-col justify-evenly">
                        <p
                            class="link-name text-[3.5vw] min-h-[10vw] md:min-h-0 flex flex-col justify-center font-light"
                        >
                            <span><span class="hoverlight">{{ props.name }}</span></span>
                        </p>
                        <hr class="border-dark-600 border-t-1 md:border-t-2 lg:border-t-3" />
                        <div class="h-[9vw] md:h-auto flex flex-col justify-center">
                            <p class="link-desc text-[3vw] text-dark-200">
                                {{ props.desc }}
                            </p>
                        </div>
                    </div>
                    <div class="justify-center items-center text-center m-auto flex flex-col">
                        <p class="text-dark-400">
                            <a
                                :href="props.href"
                                class="link-visit-arrow no-cursor text-[9vw] active-primary hover-primary"
                                target="_blank"
                            >
                                <span class="hidden md:inline">
                                    <i class="fa-light fa-angle-right" />
                                </span>
                                <i class="fa-light fa-angle-right" />
                                <i class="fa-light fa-angle-right" />
                            </a>
                        </p>
                    </div>
                </div>
            </SpotlightCard>
        </Magnet>
    </AnimatedContent>
</template>

<style scoped>
.link-card {
    padding: 0;
    letter-spacing: 0.04em;
    transition: transform 0.3s, background-color 0.3s, color 0.3s, border-color 0.3s, text-shadow 0.3s;
}

.link-card:hover {
    transform: scale(1.01);
}

.link-thumbnail {
    background-size: cover;
}

.link-avatar-frame {
    border-right: 3px solid var(--color-dark-700);
    overflow: hidden;
}

.link-avatar-image {
    transition: transform 0.7s cubic-bezier(0.215, 0.610, 0.355, 1);
    z-index: 5;
    object-fit: cover;

    @media (width >= 48rem) {
        height: min(180px, 10vw);
        max-height: min(180px, 10vw);
        width: min(180px, 10vw);
        max-width: min(180px, 10vw);
    }
}

.link-avatar-frame:hover .link-avatar-image {
    transform: scale(1.05) rotate(2deg);
}

.link-text-column {
    width: 9.9em;

    @media (width >= 48rem) {
        margin-left: min(calc(var(--spacing) * 10), 1.8vw);
        width: min(9.9em, 17vw);
    }
}

.link-name {
    @media (width >= 48rem) {
        font-size: min(2.1rem, 1.7vw);
    }
}

.link-desc {
    @media (width >= 48rem) {
        font-size: min(1.27rem, 1.2vw);
    }
}

.link-visit-arrow {
    transition: color 0.3s, background-color 0.3s, text-shadow 0.3s;

    @media (width >= 48rem) {
        font-size: min(6rem, 4.5vw);
    }
}

.link-visit-arrow:hover {
    text-shadow: 0 0 10px;
}
</style>
