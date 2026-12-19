export function readStoredFlag(key: string, fallback: boolean): boolean {
    try {
        const storedValue = localStorage.getItem(key);
        return storedValue === null ? fallback : storedValue === 'true';
    } catch {
        return fallback;
    }
}

export function writeStoredFlag(key: string, value: boolean): void {
    try {
        localStorage.setItem(key, String(value));
    } catch {
        return;
    }
}
