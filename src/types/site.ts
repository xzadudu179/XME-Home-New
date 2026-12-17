export interface NavItem {
    text: string;
    href: string;
}

export interface ProfileField {
    label: string;
    value: string;
}

export interface RoleItem {
    label: string;
    highlighted?: boolean;
}

export interface ProjectItem {
    title: string;
    href: string;
    imageSrc: string;
    descs: string[];
    date: string;
}

export interface QrContactItem {
    label: string;
    imageSrc: string;
}

export interface ContactLinkItem {
    label: string;
    href: string;
    iconClass: string;
    isExternal?: boolean;
    noTranslate?: boolean;
    linkClass?: string;
}

export interface SocialLogoItem {
    node: string;
    title: string;
    href: string;
}

export interface IconLinkItem {
    href: string;
    iconClass: string;
}

export interface MusicWorkItem {
    name: string;
    image: string;
    href: string;
}

export interface BilingualMessageLine {
    text: string;
    isComment?: boolean;
}

export interface StudyingSkillItem {
    name: string;
    iconClass: string;
}
