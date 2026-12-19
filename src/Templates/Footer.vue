<script setup lang="ts">
import { isInChristmas } from '@/utils/datetool';
import { computed } from 'vue';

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
    <footer
        class="site-footer font-orbitron font-light md:text-xl text-[3vw] bg-dark-900 flex text-center flex-col items-center border-t-2 py-[2vw] md:py-5 justify-between relative w-full bottom-0 border-dark-600"
        :style="{ marginTop: props.marginTop }">
        <p class="w-full">
            © 2025 - {{ currentYear }}
            <i class="fa-regular fa-star fa-spin" />
            xzadudu179 All rights reserved
        </p>
        <p class="w-full">
            {{ footerMessage }}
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
        <p>

        </p>
    </footer>
</template>

<style scoped>
.site-footer {
    z-index: 150;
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
