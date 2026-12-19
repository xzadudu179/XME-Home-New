import { SNOWFALL_CONFIG } from './config';

interface Point {
    x: number;
    y: number;
}

const FULL_CIRCLE = Math.PI * 2;
const {
    spriteVariantCount,
    spriteResolution,
    crystalRatio,
    minLobes,
    maxLobes,
    irregularity,
    aspectStretch,
    softEdgeRatio,
    coreHighlightOpacity,
    colors,
} = SNOWFALL_CONFIG.flake;

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

const pickFlakeColor = () => colors[Math.floor(Math.random() * colors.length)];

const traceSmoothClosedLoop = (context: CanvasRenderingContext2D, points: Point[]) => {
    const count = points.length;
    const last = points[count - 1];
    const first = points[0];

    context.beginPath();
    context.moveTo((last.x + first.x) / 2, (last.y + first.y) / 2);

    for (let index = 0; index < count; index++) {
        const current = points[index];
        const next = points[(index + 1) % count];
        context.quadraticCurveTo(current.x, current.y, (current.x + next.x) / 2, (current.y + next.y) / 2);
    }

    context.closePath();
};

const drawSoftHalo = (
    context: CanvasRenderingContext2D,
    center: number,
    outerRadius: number,
    color: string,
) => {
    const gradient = context.createRadialGradient(center, center, 0, center, center, outerRadius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1 - softEdgeRatio, color);
    gradient.addColorStop(1, 'rgba(238, 243, 255, 0)');

    context.save();
    context.globalAlpha = 0.45;
    context.fillStyle = gradient;
    context.beginPath();
    context.arc(center, center, outerRadius, 0, FULL_CIRCLE);
    context.fill();
    context.restore();
};

const drawCoreHighlight = (context: CanvasRenderingContext2D, center: number, baseRadius: number) => {
    const offsetX = randomBetween(-baseRadius * 0.14, baseRadius * 0.14);
    const offsetY = randomBetween(-baseRadius * 0.14, baseRadius * 0.14);
    const highlightRadius = baseRadius * randomBetween(0.28, 0.44);

    context.save();
    context.globalAlpha = coreHighlightOpacity;
    context.fillStyle = '#ffffff';
    context.beginPath();
    context.arc(center + offsetX, center + offsetY, highlightRadius, 0, FULL_CIRCLE);
    context.fill();
    context.restore();
};

const drawIrregularClumpFlake = (
    context: CanvasRenderingContext2D,
    center: number,
    baseRadius: number,
    color: string,
) => {
    const lobeCount = Math.floor(randomBetween(minLobes, maxLobes + 1));
    const stretchX = 1 + randomBetween(-aspectStretch, aspectStretch);
    const stretchY = 1 / stretchX;
    const angleOffset = Math.random() * FULL_CIRCLE;

    const points: Point[] = [];
    for (let index = 0; index < lobeCount; index++) {
        const angle = angleOffset + (index / lobeCount) * FULL_CIRCLE + randomBetween(-0.18, 0.18);
        const radius = baseRadius * (1 + randomBetween(-irregularity, irregularity));
        points.push({
            x: center + Math.cos(angle) * radius * stretchX,
            y: center + Math.sin(angle) * radius * stretchY,
        });
    }

    drawSoftHalo(context, center, baseRadius * 1.15, color);

    context.fillStyle = color;
    traceSmoothClosedLoop(context, points);
    context.fill();

    drawCoreHighlight(context, center, baseRadius);
};

const drawFacetedCrystalFlake = (
    context: CanvasRenderingContext2D,
    center: number,
    baseRadius: number,
    color: string,
) => {
    const armCount = 6;
    const angleOffset = Math.random() * FULL_CIRCLE;
    const stretchX = 1 + randomBetween(-aspectStretch * 0.6, aspectStretch * 0.6);
    const stretchY = 1 / stretchX;

    const points: Point[] = [];
    for (let index = 0; index < armCount * 2; index++) {
        const isTip = index % 2 === 0;
        const angle = angleOffset + (index / (armCount * 2)) * FULL_CIRCLE + randomBetween(-0.08, 0.08);
        const radiusFactor = isTip
            ? 1 + randomBetween(-irregularity * 0.6, irregularity * 0.7)
            : 0.52 + randomBetween(-irregularity * 0.35, irregularity * 0.35);
        const radius = baseRadius * radiusFactor;

        points.push({
            x: center + Math.cos(angle) * radius * stretchX,
            y: center + Math.sin(angle) * radius * stretchY,
        });
    }

    drawSoftHalo(context, center, baseRadius * 1.18, color);

    context.fillStyle = color;
    traceSmoothClosedLoop(context, points);
    context.fill();

    drawCoreHighlight(context, center, baseRadius * 0.9);
};

const createFlakeSprite = (isCrystal: boolean): HTMLCanvasElement => {
    const canvas = document.createElement('canvas');
    canvas.width = spriteResolution;
    canvas.height = spriteResolution;

    const context = canvas.getContext('2d');
    if (!context) return canvas;

    const center = spriteResolution / 2;
    const baseRadius = spriteResolution * 0.34;
    const color = pickFlakeColor();

    if (isCrystal) {
        drawFacetedCrystalFlake(context, center, baseRadius, color);
    } else {
        drawIrregularClumpFlake(context, center, baseRadius, color);
    }

    return canvas;
};

export function createFlakeSpritePool(): HTMLCanvasElement[] {
    const crystalCount = Math.round(spriteVariantCount * crystalRatio);
    const sprites: HTMLCanvasElement[] = [];

    for (let index = 0; index < spriteVariantCount; index++) {
        sprites.push(createFlakeSprite(index < crystalCount));
    }

    return sprites;
}
