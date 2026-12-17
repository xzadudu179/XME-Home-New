import type { Router } from 'vue-router';

const EXTERNAL_URL_PATTERN = /^https?:\/\//;

export function isExternalUrl(href: string): boolean {
    return EXTERNAL_URL_PATTERN.test(href);
}

export function navigateToHref(router: Router, href: string): void {
    if (isExternalUrl(href)) {
        window.location.href = href;
    } else {
        router.push(href);
    }
}
