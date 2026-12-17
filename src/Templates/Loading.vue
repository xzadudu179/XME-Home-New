<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { useRouter, type NavigationGuardNext, type RouteLocationNormalizedGeneric } from 'vue-router';
import { gsap } from 'gsap';
import { eventBus } from '@/router/eventbus';
import { isSafariBrowser } from '@/utils/browser';

const SVG_NS = 'http://www.w3.org/2000/svg';
const STROKE_BASE_COLOR = '#3D78F2';
const STROKE_HIGHLIGHT_COLOR = '#78B9FF';
const WIDE_ASPECT_THRESHOLD = 2;

const svgContainerRef = ref<SVGSVGElement | null>(null);
const hexagonTemplateRef = ref<SVGPolygonElement | null>(null);

const isSafari = isSafariBrowser();
const router = useRouter();

const pulseTimeline = gsap.timeline({ yoyo: true, repeat: -1 });
let hexagonBlocks: SVGUseElement[] = [];
let hasBuiltGrid = false;
let lastViewportWidth = window.innerWidth;
let lastViewportHeight = window.innerHeight;
let currentHexRatio = 1;

let targetPath = '';
let isAnimatingIn = false;
let isOverlayVisible = false;
let isAnimatingOut = false;

const calculateHexRatio = (): number => {
    const aspectRatio = window.innerWidth / window.innerHeight;
    return aspectRatio > WIDE_ASPECT_THRESHOLD ? 1.1 : 1.5;
};

const buildHexagonPoints = (ratio: number): string =>
    `0,${-50 * ratio} ${43.3 * ratio},${-25 * ratio} ${43.3 * ratio},${25 * ratio} 0,${50 * ratio} ${-43.3 * ratio},${25 * ratio} ${-43.3 * ratio},${-25 * ratio}`;

const calculateGridDimensions = (ratio: number) => {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const scale = Math.max(screenWidth, screenHeight) / 1000;
    const hexWidth = 86.6 * ratio * scale;
    const hexHeight = 100 * ratio * scale;

    return {
        columns: Math.ceil(screenWidth / hexWidth) + 1,
        rows: Math.ceil(screenHeight / (hexHeight * 0.75)) + 1,
    };
};

const ensureHexagonGrid = () => {
    const container = svgContainerRef.value;
    const polygon = hexagonTemplateRef.value;
    if (!container || !polygon) return;

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    if (hasBuiltGrid && lastViewportWidth === screenWidth && lastViewportHeight === screenHeight) {
        return;
    }

    lastViewportWidth = screenWidth;
    lastViewportHeight = screenHeight;

    while (container.lastChild && container.lastChild.nodeName !== 'defs') {
        container.removeChild(container.lastChild);
    }

    hexagonBlocks = [];
    currentHexRatio = calculateHexRatio();
    polygon.setAttribute('points', buildHexagonPoints(currentHexRatio));

    const { columns, rows } = calculateGridDimensions(currentHexRatio);
    for (let rowIndex = 0; rowIndex < rows; rowIndex++) {
        const rowGroup = document.createElementNS(SVG_NS, 'g');
        const rowHorizontalOffset = rowIndex % 2 === 0 ? 43.3 * currentHexRatio : 0;

        for (let colIndex = 0; colIndex < columns; colIndex++) {
            const tile = document.createElementNS(SVG_NS, 'use');
            tile.setAttribute('class', 'loading_block');
            tile.setAttribute('href', '#loading_hexagon');
            tile.setAttribute('x', `${86.5 * currentHexRatio * colIndex + rowHorizontalOffset}`);
            tile.setAttribute('y', `${74.5 * currentHexRatio * rowIndex}`);
            tile.setAttribute('transform-origin', '50 50');
            rowGroup.appendChild(tile);
            hexagonBlocks.push(tile);
        }
        container.appendChild(rowGroup);
    }

    hasBuiltGrid = true;
};

const ensureDefaultStrokeColor = () => {
    hexagonBlocks.forEach((block) => {
        const currentStroke = gsap.getProperty(block, 'stroke') as string;
        if (!currentStroke || currentStroke === 'none' || currentStroke === 'transparent') {
            gsap.set(block, { stroke: STROKE_BASE_COLOR });
        }
    });
};

const showTransition = (
    to: RouteLocationNormalizedGeneric,
    next: NavigationGuardNext,
    instant = true,
) => {
    ensureHexagonGrid();
    targetPath = to.fullPath;

    let shouldInterrupt = false;
    if (isOverlayVisible) {
        shouldInterrupt = true;
        next();
        return;
    }
    if (isAnimatingIn) {
        return;
    }

    pulseTimeline.clear();
    const enterTimeline = gsap.timeline();

    if (!isAnimatingIn && !isAnimatingOut) {
        enterTimeline.set(hexagonBlocks, {
            'stroke-dashoffset': () => Math.random() * 600 * currentHexRatio - 300 * currentHexRatio,
            stroke: STROKE_BASE_COLOR,
            scale: isSafari ? 1 : 0,
            autoAlpha: 0,
        });
    }

    isAnimatingIn = true;
    const enterTween = enterTimeline.to(hexagonBlocks, {
        'stroke-dashoffset': 0,
        'stroke-opacity': 1,
        scale: 1,
        duration: instant ? 0 : 0.4,
        autoAlpha: 1,
        ease: 'power2.out',
        stagger: {
            from: 'start',
            each: instant ? 0.000001 : 0.003,
        },
        onStart: () => {
            svgContainerRef.value?.classList.remove('hidden');
            shouldInterrupt = false;
        },
        onUpdate: () => {
            if (shouldInterrupt) {
                enterTween.kill();
            }
        },
        onComplete: () => {
            isAnimatingIn = false;
            next();
            isOverlayVisible = true;
        },
    });

    ensureDefaultStrokeColor();
    pulseTimeline.to(hexagonBlocks, {
        stroke: STROKE_HIGHLIGHT_COLOR,
        ease: 'power2.in',
        duration: 0.6,
        stagger: {
            from: 'random',
            each: 0.01,
        },
    });
};

const hideTransition = () => {
    if (!isOverlayVisible || isAnimatingOut) {
        return;
    }

    const exitTimeline = gsap.timeline();
    if (!isAnimatingOut && !isAnimatingIn) {
        exitTimeline.set(hexagonBlocks, {
            'stroke-dasharray': 300 * currentHexRatio,
            'stroke-opacity': 1,
            scale: 1,
            autoAlpha: 1,
        });
    }

    isAnimatingOut = true;
    const exitTween = exitTimeline.to(hexagonBlocks, {
        duration: 0.6,
        ...(isSafari ? { autoAlpha: 0 } : { scale: 0 }),
        ease: 'power2.in',
        stagger: {
            from: 'random',
            each: 0.004,
        },
        onStart: () => {
            isOverlayVisible = false;
        },
        onUpdate: () => {
            if (isAnimatingIn) {
                isAnimatingOut = false;
                exitTween.kill();
            }
        },
        onComplete: () => {
            isAnimatingOut = false;
            svgContainerRef.value?.classList.add('hidden');
        },
    });

    pulseTimeline.clear();
};

const handlePageReady = (path: string) => {
    if (path === targetPath && targetPath !== '') {
        hideTransition();
    }
};

eventBus.on('page-ready', handlePageReady);

let unregisterBeforeEach: (() => void) | null = null;

onMounted(() => {
    ensureHexagonGrid();

    let isInitialLoad = true;
    unregisterBeforeEach = router.beforeEach((to, from, next) => {
        if (to.path === '/' && from.path === '/' && to.hash === '') {
            showTransition(to, next, isInitialLoad);
            isInitialLoad = false;
            return;
        }
        if (to.path === from.path) {
            next();
            return;
        }
        showTransition(to, next, isInitialLoad);
        isInitialLoad = false;
    });
});

onUnmounted(() => {
    eventBus.off('page-ready', handlePageReady);
    unregisterBeforeEach?.();
    pulseTimeline.kill();
});

defineExpose({
    create: showTransition,
    hide: hideTransition,
});
</script>

<template>
    <svg
        ref="svgContainerRef"
        id="loading-container"
        class="loading-overlay z-[10000000] fixed overflow-hidden pointer-events-none"
        viewBox="0 0 1000 1000"
    >
        <defs>
            <polygon
                ref="hexagonTemplateRef"
                id="loading_hexagon"
                class="pointer-events-auto"
                points="0.0, -75.0 64.95,-37.5 64.95,37.5 0.0,75.0 -64.95,37.5 -64.95,-37.5"
                fill="#131522"
                stroke="#3D78F2"
            />
        </defs>
    </svg>
</template>

<style scoped>
.loading-overlay {
    width: 100%;
    height: auto;

    @media (orientation: portrait) {
        height: 100%;
        width: auto;
    }
}

.loading_block {
    stroke: #3D78F2;
    stroke-width: 0.5;
    stroke-dasharray: 100;
    background-color: #131522;
    stroke-opacity: 1;
    will-change: transform, opacity, stroke, stroke-dasharray, stroke-dashoffset;
}
</style>
