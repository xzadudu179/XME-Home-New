<script setup lang="ts">
import { computed } from 'vue';
import { isInChristmas } from '@/utils/datetool';
import { useSnowfall } from '@/composables/useSnowfall';
import SnowToggle from './SnowToggle.vue';

const { isSnowSeason } = useSnowfall();

interface Props {
    marginTop?: string;
}

const props = withDefaults(defineProps<Props>(), {
    marginTop: '20vh',
});

const footerMessage = computed(() => {
    let text = "你好哇~ 欢迎来到我的个人主页";
    if (isInChristmas()) {
        text = "圣诞节快乐~ Merry Christmas!";
    }
    return text;
})

const currentYear = new Date().getFullYear();
</script>

<template>
    <footer data-snow-surface data-snow-depth="14"
        class="site-footer font-orbitron font-normal md:text-xl text-[3vw] bg-dark-900 flex text-center flex-col items-center border-t-2 py-[2vw] md:py-5 justify-between relative w-full bottom-0 border-dark-600"
        :style="{ marginTop: props.marginTop }">
        <p class="w-full">
            © 2025 - {{ currentYear }}
            <i class="fa-regular fa-star fa-spin" />
            xzadudu179 All rights reserved
        </p>
        <p class="w-full">
            {{ footerMessage }}
            <span v-if="isSnowSeason">
                <SnowToggle />
            </span>
        </p>
        <p>
            <a href="https://icp.gov.moe/?keyword=20251790" class="hover-primary" target="_blank">
                萌ICP备20251790号
            </a>
            <a class="hover-primary" target="_blank" href="https://travel.moe/go.html?travel=on">
                <i class="fa-light fa-meteor" />
                MoeTravel
                <i class="fa-regular fa-chevron-right" />
                <i class="fa-regular fa-chevron-right" />
            </a>
        </p>
        <!-- <p v-if="isSnowSeason">
            <SnowToggle />
        </p> -->
    </footer>
</template>

<style scoped>
.site-footer {
    z-index: 50;
}

.site-footer a {
    transition: color 0.3s;
}

.hover-primary {
    margin: 0 10px;
}

.site-footer p {
    padding: 0.3rem 0;
    color: var(--color-dark-300);
}
</style>
