// 指定页面中哪些元素可作为雪花堆积的表面；元素需设置 data-snow-surface 属性。
export const SNOW_SURFACE_SELECTOR = "[data-snow-surface]";

export const SNOWFALL_CONFIG = {
    // 每平方像素允许的雪花数量系数，用于根据页面可视面积估算雪花总数。
    flakesPerSquarePixel: 1 / 9000,
    // 页面面积较小时仍保留的最少雪花数。
    minFlakeCount: 40,
    // 同时存在的雪花数量上限，避免密度过高影响性能。
    maxFlakeCount: 220,

    // 普通雪花绘制时的最小半径（像素）。
    minFlakeRadius: 1.1,
    // 普通雪花绘制时的最大半径（像素）。
    maxFlakeRadius: 3.6,
    // 远处雪花的最小下落速度（像素/秒）。
    minFallSpeed: 26,
    // 近处雪花的最大下落速度（像素/秒）。
    maxFallSpeed: 82,
    // 控制雪花左右摇摆的角频率，数值越大摆动越快。
    swaySpeed: 22,
    // 水平风速（像素/秒），为正时整体向右飘，为负时向左飘。
    windSpeed: 6,

    // 远处雪花的透明度。
    farFlakeOpacity: 0.32,
    // 近处雪花的透明度。
    nearFlakeOpacity: 0.95,

    // 雪花接触积雪表面时尝试堆积的概率，范围通常为 0 到 1。
    landingChance: 0.4,
    // 渲染缩放和设备像素比的上限，用于平衡清晰度与性能。
    maxDevicePixelRatio: 2,
    // 单帧允许的最大时间增量（秒），过大时会被截断以避免雪花异常跨越。
    maxFrameDeltaSeconds: 0.05,
    // 重新扫描页面积雪表面的间隔时间（毫秒）。
    surfaceScanIntervalMs: 500,

    flake: {
        // 可生成的雪花精灵变体数量，不同变体拥有不同的雪花形状。
        spriteVariantCount: 14,
        // 单张雪花精灵画布的分辨率（像素）。
        spriteResolution: 32,
        // 在所有雪花中生成晶体状雪花的比例，其余为柔和圆形雪花。
        crystalRatio: 0.5,
        // 晶体雪花主分支的最少数量。
        minLobes: 5,
        // 晶体雪花主分支的最多数量。
        maxLobes: 8,
        // 分支角度和长度的不规则程度，数值越大形状越不对称。
        irregularity: 0.28,
        // 雪花在一个轴向上的拉伸程度，用于制造长宽变化。
        aspectStretch: 0.22,
        // 雪花边缘柔化区域占整体半径的比例。
        softEdgeRatio: 0.38,
        // 晶体雪花中心高光的透明度。
        coreHighlightOpacity: 0.65,
        // 雪花旋转速度下限（弧度/秒）。
        minSpinSpeed: -1.4,
        // 雪花旋转速度上限（弧度/秒）。
        maxSpinSpeed: 1.4,
        // 下落过程中的左右飘动幅度系数。
        flutterStrength: 0.34,
        // 飘动正弦波的最低频率（周期/秒）。
        minFlutterSpeed: 0.8,
        // 飘动正弦波的最高频率（周期/秒）。
        maxFlutterSpeed: 2.2,
        // 随机使用的雪花基础颜色列表。
        colors: ["#f4f8ff", "#e8f0ff", "#dce8ff"],
    },

    pile: {
        // 每个积雪高度桶的水平宽度（像素），桶越窄轮廓越细腻。
        bucketWidth: 3,
        // 未检测到表面高度限制时使用的默认积雪最大深度（像素）。
        defaultMaxDepth: 10,
        // 雪花半径对积雪深度的贡献系数。
        depthPerFlakeRadius: 1.0,
        // 堆积时向左右相邻桶扩散的桶数量。
        spreadBuckets: 4,
        // 相邻积雪桶之间允许的最大高度差，超过后会限制陡坡。
        maxSlopePerBucket: 1.8,
        // 堆积轮廓边缘淡出的像素宽度。
        edgeFadeWidth: 10,
        undulation: {
            // 长周期积雪起伏的振幅（像素）。
            primaryAmplitude: 0.22,
            // 长周期积雪起伏的波长（像素）。
            primaryWavelength: 120,
            // 中周期积雪起伏的振幅（像素）。
            secondaryAmplitude: 0.12,
            // 中周期积雪起伏的波长（像素）。
            secondaryWavelength: 48,
            // 微小周期积雪起伏的振幅（像素）。
            microAmplitude: 0.06,
            // 微小周期积雪起伏的波长（像素）。
            microWavelength: 18,
        },
        // 积雪顶部的填充颜色。
        topColor: "rgba(244, 248, 255, 0.96)",
        // 积雪底部的填充颜色。
        bottomColor: "rgba(206, 222, 255, 0.86)",
        // 积雪顶缘高光颜色。
        rimHighlightColor: "rgba(255, 255, 255, 0.65)",
        // 积雪顶缘高光线宽（像素）。
        rimHighlightWidth: 1.1,
        // 积雪外发光颜色。
        glowColor: "rgba(160, 190, 255, 0.45)",
        // 积雪外发光的模糊半径（像素）。
        glowBlur: 8,
    },
} as const;
