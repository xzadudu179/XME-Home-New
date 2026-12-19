import { SNOWFALL_CONFIG as CONFIG, SNOW_SURFACE_SELECTOR } from './config';
import { createFlakeSpritePool } from './FlakeSprites';
import { SnowPile } from './SnowPile';

interface Snowflake {
    x: number;
    y: number;
    radius: number;
    fallSpeed: number;
    swayPhase: number;
    swayFrequency: number;
    rotation: number;
    spinSpeed: number;
    flutterPhase: number;
    flutterSpeed: number;
    spriteIndex: number;
    opacity: number;
    canLand: boolean;
}

interface VisibleSurface {
    pile: SnowPile;
    rect: DOMRect;
    horizontalScale: number;
}

const FULL_CIRCLE = Math.PI * 2;
const SPRITE_DRAW_SCALE = 2.9;

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);
const lerp = (from: number, to: number, progress: number) => from + (to - from) * progress;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export class SnowfallEngine {
    private readonly context: CanvasRenderingContext2D;
    private readonly flakeSprites: HTMLCanvasElement[];
    private readonly piles = new Map<HTMLElement, SnowPile>();
    private flakes: Snowflake[] = [];

    private viewportWidth = 0;
    private viewportHeight = 0;
    private animationFrameId: number | null = null;
    private lastFrameTime = 0;
    private lastSurfaceScanTime = 0;

    constructor(private readonly canvas: HTMLCanvasElement) {
        const context = canvas.getContext('2d');
        if (!context) {
            throw new Error('Canvas 2D context is not available');
        }
        this.context = context;
        this.flakeSprites = createFlakeSpritePool();
    }

    start(): void {
        if (this.animationFrameId !== null) return;

        this.resizeCanvas();
        window.addEventListener('resize', this.resizeCanvas);

        this.lastFrameTime = performance.now();
        this.lastSurfaceScanTime = 0;
        this.animationFrameId = requestAnimationFrame(this.renderFrame);
    }

    stop(): void {
        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
        window.removeEventListener('resize', this.resizeCanvas);

        this.flakes = [];
        this.piles.clear();
        this.context.clearRect(0, 0, this.viewportWidth, this.viewportHeight);
    }

    private resizeCanvas = () => {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, CONFIG.maxDevicePixelRatio);
        this.viewportWidth = window.innerWidth;
        this.viewportHeight = window.innerHeight;

        this.canvas.width = Math.round(this.viewportWidth * pixelRatio);
        this.canvas.height = Math.round(this.viewportHeight * pixelRatio);
        this.context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        this.syncFlakeCountWithViewport();
    };

    private syncFlakeCountWithViewport() {
        const targetCount = clamp(
            Math.round(this.viewportWidth * this.viewportHeight * CONFIG.flakesPerSquarePixel),
            CONFIG.minFlakeCount,
            CONFIG.maxFlakeCount,
        );

        while (this.flakes.length < targetCount) {
            this.flakes.push(this.createFlake({ spawnAnywhere: true }));
        }
        this.flakes.length = targetCount;
    }

    private createFlake({ spawnAnywhere }: { spawnAnywhere: boolean }): Snowflake {
        const radius = randomBetween(CONFIG.minFlakeRadius, CONFIG.maxFlakeRadius);
        const closeness = (radius - CONFIG.minFlakeRadius) / (CONFIG.maxFlakeRadius - CONFIG.minFlakeRadius);

        return {
            x: Math.random() * this.viewportWidth,
            y: spawnAnywhere ? Math.random() * this.viewportHeight : -radius * 2 - Math.random() * 40,
            radius,
            fallSpeed: lerp(CONFIG.minFallSpeed, CONFIG.maxFallSpeed, closeness) * randomBetween(0.85, 1.15),
            swayPhase: Math.random() * FULL_CIRCLE,
            swayFrequency: randomBetween(0.5, 1.5),
            rotation: Math.random() * FULL_CIRCLE,
            spinSpeed: randomBetween(CONFIG.flake.minSpinSpeed, CONFIG.flake.maxSpinSpeed),
            flutterPhase: Math.random() * FULL_CIRCLE,
            flutterSpeed: randomBetween(CONFIG.flake.minFlutterSpeed, CONFIG.flake.maxFlutterSpeed),
            spriteIndex: Math.floor(Math.random() * this.flakeSprites.length),
            opacity: lerp(CONFIG.farFlakeOpacity, CONFIG.nearFlakeOpacity, closeness),
            canLand: Math.random() < CONFIG.landingChance,
        };
    }

    private respawnFlake(flake: Snowflake) {
        Object.assign(flake, this.createFlake({ spawnAnywhere: false }));
    }

    private renderFrame = (now: number) => {
        this.animationFrameId = requestAnimationFrame(this.renderFrame);

        const deltaSeconds = Math.min((now - this.lastFrameTime) / 1000, CONFIG.maxFrameDeltaSeconds);
        this.lastFrameTime = now;

        if (now - this.lastSurfaceScanTime > CONFIG.surfaceScanIntervalMs) {
            this.scanSnowSurfaces();
            this.lastSurfaceScanTime = now;
        }

        const visibleSurfaces = this.measureVisibleSurfaces();
        this.updateFlakes(deltaSeconds, now / 1000, visibleSurfaces);
        this.draw(visibleSurfaces);
    };

    private scanSnowSurfaces() {
        const surfaceElements = new Set(document.querySelectorAll<HTMLElement>(SNOW_SURFACE_SELECTOR));

        for (const element of this.piles.keys()) {
            if (!surfaceElements.has(element)) {
                this.piles.delete(element);
            }
        }

        for (const element of surfaceElements) {
            if (!this.piles.has(element)) {
                this.piles.set(element, this.createPileFor(element));
            }
        }
    }

    private createPileFor(element: HTMLElement, previousPile?: SnowPile) {
        const style = getComputedStyle(element);
        const customDepth = Number(element.dataset.snowDepth);

        return new SnowPile(
            {
                layoutWidth: element.offsetWidth,
                cornerRadius: parseFloat(style.borderTopLeftRadius) || 0,
                maxDepth: customDepth > 0 ? customDepth : CONFIG.pile.defaultMaxDepth,
            },
            previousPile,
        );
    }

    private measureVisibleSurfaces(): VisibleSurface[] {
        const visibleSurfaces: VisibleSurface[] = [];

        for (const [element, existingPile] of this.piles) {
            const layoutWidth = element.offsetWidth;
            if (layoutWidth === 0) continue;

            let pile = existingPile;
            if (Math.abs(layoutWidth - pile.layoutWidth) > 1) {
                pile = this.createPileFor(element, existingPile);
                this.piles.set(element, pile);
            }

            const rect = element.getBoundingClientRect();
            const isOutsideViewport = rect.bottom < 0 || rect.top - pile.maxDepth > this.viewportHeight;
            if (isOutsideViewport) continue;

            visibleSurfaces.push({ pile, rect, horizontalScale: rect.width / layoutWidth });
        }

        return visibleSurfaces;
    }

    private updateFlakes(deltaSeconds: number, elapsedSeconds: number, surfaces: VisibleSurface[]) {
        for (const flake of this.flakes) {
            const previousBottom = flake.y + flake.radius;
            const sway = Math.sin(elapsedSeconds * flake.swayFrequency + flake.swayPhase) * CONFIG.swaySpeed;

            flake.y += flake.fallSpeed * deltaSeconds;
            flake.x += (sway + CONFIG.windSpeed) * deltaSeconds;
            flake.rotation += flake.spinSpeed * deltaSeconds;
            flake.flutterPhase += flake.flutterSpeed * deltaSeconds;

            if (flake.x > this.viewportWidth + flake.radius) flake.x = -flake.radius;
            if (flake.x < -flake.radius) flake.x = this.viewportWidth + flake.radius;

            const hasLanded = flake.canLand && this.tryLandOnSurface(flake, previousBottom, surfaces);
            const hasFallenOffScreen = flake.y - flake.radius > this.viewportHeight;

            if (hasLanded || hasFallenOffScreen) {
                this.respawnFlake(flake);
            }
        }
    }

    private tryLandOnSurface(flake: Snowflake, previousBottom: number, surfaces: VisibleSurface[]) {
        const currentBottom = flake.y + flake.radius;

        for (const { pile, rect, horizontalScale } of surfaces) {
            if (flake.x < rect.left || flake.x > rect.right) continue;

            const localX = (flake.x - rect.left) / horizontalScale;
            const surfaceY = rect.top + pile.surfaceOffsetAt(localX);
            const crossedSurface = previousBottom <= surfaceY && currentBottom >= surfaceY;
            if (!crossedSurface) continue;

            pile.accumulate(localX, flake.radius * CONFIG.pile.depthPerFlakeRadius);
            return true;
        }

        return false;
    }

    private draw(surfaces: VisibleSurface[]) {
        const context = this.context;
        context.clearRect(0, 0, this.viewportWidth, this.viewportHeight);

        context.save();
        context.shadowColor = CONFIG.pile.glowColor;
        context.shadowBlur = CONFIG.pile.glowBlur;
        for (const { pile, rect, horizontalScale } of surfaces) {
            pile.draw(context, rect, horizontalScale);
        }
        context.restore();

        for (const flake of this.flakes) {
            const sprite = this.flakeSprites[flake.spriteIndex];
            const drawSize = flake.radius * SPRITE_DRAW_SCALE;
            const halfSize = drawSize / 2;
            const flutterScaleY = 1 - CONFIG.flake.flutterStrength * (0.5 - 0.5 * Math.cos(flake.flutterPhase));

            context.save();
            context.globalAlpha = flake.opacity;
            context.translate(flake.x, flake.y);
            context.rotate(flake.rotation);
            context.scale(1, flutterScaleY);
            context.drawImage(sprite, -halfSize, -halfSize, drawSize, drawSize);
            context.restore();
        }
    }
}
