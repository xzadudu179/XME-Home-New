import { computed, readonly, ref, watch } from 'vue';
import { isInChristmas } from '@/utils/datetool';
import { readStoredFlag, writeStoredFlag } from '@/utils/storage';

const SNOW_PREFERENCE_STORAGE_KEY = 'xme-home:snowfall-enabled';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isSnowSeason = isInChristmas();
const isSnowEnabled = ref(readStoredFlag(SNOW_PREFERENCE_STORAGE_KEY, !prefersReducedMotion));
const isSnowActive = computed(() => isSnowSeason && isSnowEnabled.value);

watch(isSnowEnabled, (enabled) => {
    writeStoredFlag(SNOW_PREFERENCE_STORAGE_KEY, enabled);
});

const enableSnow = () => {
    isSnowEnabled.value = true;
};

const disableSnow = () => {
    isSnowEnabled.value = false;
};

const toggleSnow = () => {
    isSnowEnabled.value = !isSnowEnabled.value;
};

export function useSnowfall() {
    return {
        isSnowSeason,
        isSnowEnabled: readonly(isSnowEnabled),
        isSnowActive,
        enableSnow,
        disableSnow,
        toggleSnow,
    };
}
