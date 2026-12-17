import { inject, onMounted, type ComputedRef } from 'vue';
import { useRoute } from 'vue-router';
import { easeOut } from 'motion-v';
import type Lenis from 'lenis';
import { eventBus } from '@/router/eventbus';

export const LENIS_INJECTION_KEY = 'lenis';

interface PageLifecycleOptions {
    scrollToTop?: boolean;
}

export function usePageLifecycle(options: PageLifecycleOptions = {}) {
    const { scrollToTop = true } = options;
    const route = useRoute();
    const lenis = inject<ComputedRef<Lenis | undefined>>(LENIS_INJECTION_KEY);

    if (scrollToTop) {
        lenis?.value?.scrollTo(0, { offset: 0, easing: easeOut, duration: 0.3 });
    }

    onMounted(() => {
        eventBus.emit('page-ready', route.fullPath);
    });

    return { lenis, route };
}
