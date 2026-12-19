type MonthDay = { month: number; day: number }; // month: 1-12, day: 1-31

function toMMDD(month: number, day: number): number {
    if (month < 1 || month > 12 || day < 1 || day > 31) {
        throw new RangeError(`Invalid month/day: ${month}-${day}`);
    }
    return month * 100 + day;
}

function getLocalMonthDay(input: Date | string | number = new Date()): MonthDay {
    const d = new Date(input);
    if (Number.isNaN(d.getTime())) {
        throw new Error("Invalid date input");
    }
    return { month: d.getMonth() + 1, day: d.getDate() };
}

/**
 * 判断某天是否落在每年的 [start, end] 月日区间内（支持跨年）
 */
export default function isMonthDayInRange(target: Date | string | number, start: MonthDay, end: MonthDay): boolean {
    const { month, day } = getLocalMonthDay(target);
    const t = toMMDD(month, day);
    const s = toMMDD(start.month, start.day);
    const e = toMMDD(end.month, end.day);

    // 正常区间（不跨年）：如 03-20 到 06-20
    if (s <= e) {
        return t >= s && t <= e;
    }

    // 跨年区间：如 12-15 到 01-10
    return t >= s || t <= e;
}

export function isInChristmas(): boolean {
    return isMonthDayInRange(new Date(), { month: 12, day: 10 }, { month: 1, day: 5 });
}

export function isInHalloween(): boolean {
    return isMonthDayInRange(new Date(), { month: 10, day: 20 }, { month: 11, day: 5 });
}


// export default function (target: Date | string | number, start: MonthDay, end: MonthDay) { isMonthDayInRange };
// export default { isMonthDayInRange };