<script setup lang="ts">
import { useRouter } from 'vue-router';
import type { NavItem } from '@/types/site';
import { isExternalUrl, navigateToHref } from '@/utils/navigation';
import SnowNoticeNav from './SnowNoticeNav.vue';
import { useSnowfall } from '@/composables/useSnowfall.ts';
const { isSnowSeason } = useSnowfall();


const props = defineProps<{
    navItems: NavItem[];
}>();

const router = useRouter();

const handleNavigate = (href: string) => {
    navigateToHref(router, href);
};
</script>

<template>
    <section class="w-full mt-2">
        <div class="flex justify-between">
            <div class="flex items-center z-200">
                <p
                    class="text-dark-50 font-orbitron select-none flex justify-center lg:justify-normal items-center ml-10 font-normal text-[min(30px,3vw)]">
                    <i class="fa-regular fa-planet-ringed mr-2" />
                    XME-HOME
                </p>
                <SnowNoticeNav v-if="isSnowSeason" class=" ml-1 pl-2" />
            </div>

            <ul
                class="text-dark-50 font-orbitron font-light select-none text-[1.3em] flex justify-center lg:justify-normal items-center mr-5">
                <li v-for="item in props.navItems" :key="item.href"
                    class="nav-link pointer-events-auto inline-block my-5 lg:m-3 mx-[2vw] active:text-dark-200 transition-all hover:text-shadow-dark-100">
                    <a v-if="isExternalUrl(item.href)" :href="item.href" class="block lg:p-2 p-[0.6vw] py-1">
                        {{ item.text }}
                        <i class="fa-regular fa-arrow-up-right-from-square" />
                    </a>
                    <p v-else class="cursor-target lg:p-2 p-0 py-1" @click="handleNavigate(item.href)">
                        {{ item.text }}
                    </p>
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped>
.nav-link {
    letter-spacing: 0.05em;
}

.nav-link:hover {
    text-shadow: 0 0 8px;
}
</style>
