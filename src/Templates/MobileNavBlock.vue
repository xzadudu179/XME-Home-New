<script setup lang="ts">
import { useRouter } from 'vue-router';
import type { NavItem } from '@/types/site';
import { isExternalUrl, navigateToHref } from '@/utils/navigation';

const props = defineProps<{
    navItems: NavItem[];
}>();

const emit = defineEmits<{
    navigate: [];
}>();

const router = useRouter();

const handleSelectItem = (href: string) => {
    emit('navigate');
    navigateToHref(router, href);
};
</script>

<template>
    <ul
        class="mobile-nav-list pt-[58px] text-dark-50 font-orbitron font-light select-none text-[1.4em] flex flex-col justify-center items-center"
    >
        <li v-for="item in props.navItems" :key="item.href" class="w-full h-full">
            <a
                v-if="isExternalUrl(item.href)"
                :href="item.href"
                @click="emit('navigate')"
                class="mobile-nav-link active:bg-dark-600 flex justify-between items-center pr-6 w-full cursor-target border-b-1 border-dark-400 p-4.5 mx-[2vw] active:text-dark-200 transition-all hover:text-shadow-dark-100"
            >
                <p>
                    {{ item.text }}
                    <i class="fa-regular fa-arrow-up-right-from-square" />
                </p>
            </a>
            <p
                v-else
                @click="handleSelectItem(item.href)"
                class="mobile-nav-link active:bg-dark-600 flex justify-between items-center pr-6 w-full cursor-target border-b-1 border-dark-400 p-4.5 mx-[2vw] active:text-dark-200 transition-all hover:text-shadow-dark-100"
            >
                {{ item.text }}
            </p>
        </li>
    </ul>
</template>

<style scoped>
.mobile-nav-list {
    letter-spacing: 0.06em;
}

.mobile-nav-link:hover {
    text-shadow: 0 0 8px;
}
</style>
