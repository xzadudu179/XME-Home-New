<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { Waline } from '@waline/client/component';
import type { WalineEmojiPresets } from '@waline/client';
import '@waline/client/style';
import '@/styles/waline.css';
import FadeContent from './Bit/FadeContent.vue';

interface Props {
    path?: string;
    serverURL?: string;
}

const props = withDefaults(defineProps<Props>(), {
    path: '',
    serverURL: 'https://xmehome.comment.179.life/',
});

const WALINE_EMOJIS: WalineEmojiPresets[] = [
    'https://image.179.life/deon-emoji',
    'https://image.179.life/179-emoji',
];

const WALINE_LOCALE = {
    placeholder: 'Message here...',
    admin: 'ADMIN',
    sticky: 'PINNED',
    hottest: 'Popular',
    latest: 'Latest',
    unsticky: 'UNPINNED',
    word: '',
};

const INTERACTIVE_SELECTOR = '.wl-action, .wl-btn, .wl-login-nick, .wl-logout-btn, .wl-sort li';

const route = useRoute();
const resolvedPath = computed(() => props.path || window.location.hostname + route.path);

const markAsCursorTargets = (elements: NodeListOf<Element>) => {
    elements.forEach((element) => {
        element.classList.add('cursor-target');
    });
};

const refreshSortCursorTargets = () => {
    markAsCursorTargets(document.querySelectorAll('.wl-sort li'));
};

let sortContainers: NodeListOf<Element> | null = null;

onMounted(() => {
    markAsCursorTargets(document.querySelectorAll(INTERACTIVE_SELECTOR));
    document.querySelector('[title="GIF"]')?.remove();
    document.querySelector('.wl-gif-popup')?.remove();

    sortContainers = document.querySelectorAll('.wl-sort');
    sortContainers.forEach((container) => {
        container.addEventListener('click', refreshSortCursorTargets);
    });
});

onUnmounted(() => {
    sortContainers?.forEach((container) => {
        container.removeEventListener('click', refreshSortCursorTargets);
    });
});
</script>

<template>
    <FadeContent
        :blur="true"
        :duration="1000"
        :delay="100"
        :threshold="0"
        :always-play="false"
        :initial-opacity="0"
        easing="ease-out"
    >
        <Waline
            :serverURL="props.serverURL"
            :path="resolvedPath"
            lang="en"
            :emoji="WALINE_EMOJIS"
            :wordLimit="500"
            class="waline font-normal hg:w-[90%] m-auto"
            :locale="WALINE_LOCALE"
        />
    </FadeContent>
</template>
