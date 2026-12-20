import { SNOWFALL_CONFIG } from './config';

const {
    bucketWidth,
    spreadBuckets,
    maxSlopePerBucket,
    edgeFadeWidth,
    undulation,
    topColor,
    bottomColor,
    rimHighlightColor,
    rimHighlightWidth,
} = SNOWFALL_CONFIG.pile;

const FULL_CIRCLE = Math.PI * 2;
const SETTLE_RANGE_BUCKETS = spreadBuckets + 4;
const MIN_FILL_DEPTH = 0.15;
const MIN_RIM_DEPTH = 0.8;

export interface SnowPileShape {
    layoutWidth: number;
    cornerRadius: number;
    maxDepth: number;
}

interface BucketRange {
    start: number;
    end: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const smoothstep = (edgeStart: number, edgeEnd: number, value: number) => {
    const progress = clamp((value - edgeStart) / (edgeEnd - edgeStart), 0, 1);
    return progress * progress * (3 - 2 * progress);
};

const roundedCornerDropAt = (distanceToEdge: number, radius: number) => {
    if (distanceToEdge >= radius) return 0;
    const offsetFromCornerCenter = radius - distanceToEdge;
    return radius - Math.sqrt(radius * radius - offsetFromCornerCenter * offsetFromCornerCenter);
};

const sampleUndulationFactor = (
    x: number,
    primaryPhase: number,
    secondaryPhase: number,
    microPhase: number,
) => {
    const primaryWave = 0.5 + 0.5 * Math.sin((x / undulation.primaryWavelength) * FULL_CIRCLE + primaryPhase);
    const secondaryWave =
        0.5 + 0.5 * Math.sin((x / undulation.secondaryWavelength) * FULL_CIRCLE + secondaryPhase);
    const microWave = 0.5 + 0.5 * Math.sin((x / undulation.microWavelength) * FULL_CIRCLE + microPhase);

    const reduction =
        undulation.primaryAmplitude * primaryWave +
        undulation.secondaryAmplitude * secondaryWave +
        undulation.microAmplitude * microWave;

    return Math.max(0.35, 1 - reduction);
};

export class SnowPile {
    readonly layoutWidth: number;
    readonly maxDepth: number;

    private readonly depths: Float32Array;
    private readonly depthLimits: Float32Array;
    private readonly baselineOffsets: Float32Array;
    private hasSnow = false;

    constructor({ layoutWidth, cornerRadius, maxDepth }: SnowPileShape, previousPile?: SnowPile) {
        this.layoutWidth = layoutWidth;
        this.maxDepth = maxDepth;

        const bucketCount = Math.max(1, Math.ceil(layoutWidth / bucketWidth));
        this.depths = new Float32Array(bucketCount);
        this.depthLimits = new Float32Array(bucketCount);
        this.baselineOffsets = new Float32Array(bucketCount);

        const radius = Math.min(cornerRadius, layoutWidth / 2);
        const fadeWidth = Math.max(edgeFadeWidth, radius * 0.8);
        const primaryPhase = Math.random() * FULL_CIRCLE;
        const secondaryPhase = Math.random() * FULL_CIRCLE;
        const microPhase = Math.random() * FULL_CIRCLE;

        for (let index = 0; index < bucketCount; index++) {
            const bucketCenterX = (index + 0.5) * bucketWidth;
            const distanceToEdge = Math.max(0, Math.min(bucketCenterX, layoutWidth - bucketCenterX));
            const driftFactor = sampleUndulationFactor(
                bucketCenterX,
                primaryPhase,
                secondaryPhase,
                microPhase,
            );

            this.baselineOffsets[index] = roundedCornerDropAt(distanceToEdge, radius);
            this.depthLimits[index] = maxDepth * smoothstep(0, fadeWidth, distanceToEdge) * driftFactor;
        }

        if (previousPile) {
            this.inheritDepthsFrom(previousPile);
        }
    }

    private get bucketCount() {
        return this.depths.length;
    }

    private bucketIndexAt(localX: number) {
        return clamp(Math.floor(localX / bucketWidth), 0, this.bucketCount - 1);
    }

    private inheritDepthsFrom(previousPile: SnowPile) {
        const sourceToTargetRatio = previousPile.bucketCount / this.bucketCount;
        for (let index = 0; index < this.bucketCount; index++) {
            const sourceIndex = Math.min(previousPile.bucketCount - 1, Math.floor(index * sourceToTargetRatio));
            this.depths[index] = Math.min(this.depthLimits[index], previousPile.depths[sourceIndex]);
        }
        this.hasSnow = previousPile.hasSnow;
    }

    surfaceOffsetAt(localX: number): number {
        const index = this.bucketIndexAt(localX);
        return this.baselineOffsets[index] - this.depths[index];
    }

    accumulate(localX: number, amount: number): void {
        const centerIndex = this.bucketIndexAt(localX);

        for (let offset = -spreadBuckets; offset <= spreadBuckets; offset++) {
            const index = centerIndex + offset;
            if (index < 0 || index >= this.bucketCount) continue;

            const falloff = 1 - Math.abs(offset) / (spreadBuckets + 1);
            this.depths[index] = Math.min(this.depthLimits[index], this.depths[index] + amount * falloff);
        }

        this.settleAround(centerIndex);
        this.hasSnow = true;
    }

    private settleAround(centerIndex: number) {
        const firstIndex = Math.max(1, centerIndex - SETTLE_RANGE_BUCKETS);
        const lastIndex = Math.min(this.bucketCount - 1, centerIndex + SETTLE_RANGE_BUCKETS);

        for (let index = firstIndex; index <= lastIndex; index++) {
            const heightDifference = this.depths[index] - this.depths[index - 1];
            const excess = Math.abs(heightDifference) - maxSlopePerBucket;
            if (excess <= 0) continue;

            const transfer = (excess / 2) * Math.sign(heightDifference);
            this.depths[index] = Math.min(this.depthLimits[index], this.depths[index] - transfer);
            this.depths[index - 1] = Math.min(this.depthLimits[index - 1], this.depths[index - 1] + transfer);
        }
    }

    private collectRangesAboveDepth(threshold: number): BucketRange[] {
        const ranges: BucketRange[] = [];
        let rangeStart = -1;

        for (let index = 0; index < this.bucketCount; index++) {
            if (this.depths[index] > threshold) {
                if (rangeStart === -1) {
                    rangeStart = index;
                }
            } else if (rangeStart !== -1) {
                ranges.push({ start: rangeStart, end: index - 1 });
                rangeStart = -1;
            }
        }

        if (rangeStart !== -1) {
            ranges.push({ start: rangeStart, end: this.bucketCount - 1 });
        }

        return ranges;
    }

    private traceMoundShape(
        context: CanvasRenderingContext2D,
        rect: DOMRect,
        step: number,
        { start, end }: BucketRange,
    ) {
        const lastIndex = this.bucketCount - 1;
        const leftAnchor = Math.max(0, start - 1);
        const rightAnchor = Math.min(lastIndex, end + 1);

        const bucketX = (index: number) => rect.left + (index + 0.5) * step;
        const baselineY = (index: number) => rect.top + this.baselineOffsets[index];
        const crestY = (index: number) => baselineY(index) - this.depths[index];

        const leftBaseX = start === 0 ? rect.left : bucketX(leftAnchor);
        const leftBaseY = baselineY(leftAnchor);
        const rightBaseX = end === lastIndex ? rect.right : bucketX(rightAnchor);
        const rightBaseY = baselineY(rightAnchor);

        const firstCrestX = bucketX(start);
        const firstCrestY = crestY(start);

        context.moveTo(leftBaseX, leftBaseY);
        context.lineTo((leftBaseX + firstCrestX) / 2, (leftBaseY + firstCrestY) / 2);

        for (let index = start; index < end; index++) {
            const currentX = bucketX(index);
            const currentY = crestY(index);
            const nextX = bucketX(index + 1);
            const nextY = crestY(index + 1);
            context.quadraticCurveTo(currentX, currentY, (currentX + nextX) / 2, (currentY + nextY) / 2);
        }

        const lastCrestX = bucketX(end);
        const lastCrestY = crestY(end);
        context.quadraticCurveTo(
            lastCrestX,
            lastCrestY,
            (lastCrestX + rightBaseX) / 2,
            (lastCrestY + rightBaseY) / 2,
        );
        context.lineTo(rightBaseX, rightBaseY);

        for (let index = end; index >= start; index--) {
            context.lineTo(bucketX(index), baselineY(index));
        }

        context.closePath();
    }

    private traceRimCrest(
        context: CanvasRenderingContext2D,
        rect: DOMRect,
        step: number,
        { start, end }: BucketRange,
    ) {
        if (end <= start) return;

        const bucketX = (index: number) => rect.left + (index + 0.5) * step;
        const crestY = (index: number) => rect.top + this.baselineOffsets[index] - this.depths[index];

        context.moveTo(bucketX(start), crestY(start));

        for (let index = start; index < end; index++) {
            const currentX = bucketX(index);
            const currentY = crestY(index);
            const nextX = bucketX(index + 1);
            const nextY = crestY(index + 1);
            context.quadraticCurveTo(currentX, currentY, (currentX + nextX) / 2, (currentY + nextY) / 2);
        }

        context.lineTo(bucketX(end), crestY(end));
    }

    draw(context: CanvasRenderingContext2D, rect: DOMRect, horizontalScale: number): void {
        if (!this.hasSnow) return;

        const fillRanges = this.collectRangesAboveDepth(MIN_FILL_DEPTH);
        if (fillRanges.length === 0) return;

        const step = bucketWidth * horizontalScale;
        const gradient = context.createLinearGradient(0, rect.top - this.maxDepth, 0, rect.top + 4);
        gradient.addColorStop(0, topColor);
        gradient.addColorStop(1, bottomColor);

        context.beginPath();
        for (const range of fillRanges) {
            this.traceMoundShape(context, rect, step, range);
        }
        context.fillStyle = gradient;
        context.fill();

        if (rimHighlightWidth > 0) {
            const rimRanges = this.collectRangesAboveDepth(MIN_RIM_DEPTH);
            if (rimRanges.length === 0) return;

            context.save();
            context.shadowBlur = 0;
            context.beginPath();
            for (const range of rimRanges) {
                this.traceRimCrest(context, rect, step, range);
            }
            context.strokeStyle = rimHighlightColor;
            context.lineWidth = rimHighlightWidth;
            context.lineCap = 'round';
            context.stroke();
            context.restore();
        }
    }
}
