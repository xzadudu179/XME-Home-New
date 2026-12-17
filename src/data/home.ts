import type {
    ContactLinkItem,
    ProfileField,
    ProjectItem,
    QrContactItem,
    RoleItem,
} from '@/types/site';

export const HOME_PROFILE_FIELDS: ProfileField[] = [
    { label: 'NAME', value: 'XZADUDU179' },
    { label: 'BIRTH', value: '2007-04-04' },
    { label: 'FIELD', value: 'COMPOSE' },
    { label: 'INTEREST', value: 'CREATION' },
    { label: 'LOCATION', value: 'CHINA' },
];

export const HOME_ROLES: RoleItem[] = [
    { label: 'DEVELOPER', highlighted: true },
    { label: 'COMPOSER', highlighted: true },
    { label: 'UX DESIGNER' },
    { label: 'PHOTOGRAPHER' },
    { label: 'PRODUCER' },
];

export const HOME_TECH_STACK_TEXT =
    'Vue.js Javascript Typescript Python HTML CSS C++ C# Java Flutter Go Photoshop Unity Kotlin Git TailwindCSS Vite React';

export const HOME_HIGHLIGHTED_TECH = ['Python', 'Vue.js', 'C#', 'HTML', 'CSS'];

export const HOME_PROJECTS: ProjectItem[] = [
    {
        title: 'XME-Deon-Bot',
        href: 'https://docs.xme.179.life/#/',
        imageSrc: 'https://image.179.life/images/deon-avatar-big.webp',
        descs: [
            'One of my QQ bot services, mainly offering entertainment features.',
            'Built with Python and Go (API Server).',
        ],
        date: '2024.10.11',
    },
    {
        title: 'XME Notes Library',
        href: 'https://blog.xzadudu179.top/',
        imageSrc: 'https://image.179.life/images/background-dark-with-header.webp',
        descs: [
            'Personal blog for sharing my life, introducing myself, and showcasing my personality.',
        ],
        date: '2024.09.03',
    },
    {
        title: 'MilAerno Theme ',
        href: 'https://mhtlim.top',
        imageSrc: 'https://image.179.life/images/milcalc-cover.webp',
        descs: [
            'A theme designed and created for Milthm-Calculator, intended to help players conveniently check their in-game scores.',
        ],
        date: '2025.10.12',
    },
    {
        title: 'Aerno Theme',
        href: 'https://github.com/xzadudu179/Aerno-Theme',
        imageSrc: 'https://image.179.life/images/aerno-cover.webp',
        descs: ['A clean blue-purple Visual Studio Code theme designed for dark mode.'],
        date: '2024.03.07',
    },
    {
        title: 'XME-Home',
        href: 'https://www.xzadudu179.top',
        imageSrc: 'https://image.179.life/images/home-cover.webp',
        descs: [
            'Homepage for introducing myself, filled with everything about me. Some components from Vue-Bits.',
        ],
        date: '2025.08.11',
    },
];

export const HOME_QR_CONTACTS: QrContactItem[] = [
    { label: 'WeChat', imageSrc: 'https://image.179.life/QRcode/QR_WX.webp' },
    { label: 'QQ', imageSrc: 'https://image.179.life/QRcode/QR_QQ.webp' },
];

export const HOME_CONTACT_LINKS: ContactLinkItem[] = [
    {
        label: 'Email',
        href: 'mailto:terra179@163.com',
        iconClass: 'fa-regular fa-envelope pr-[0.3em]',
        isExternal: false,
        linkClass: 'hovertrans cursor-target',
    },
    {
        label: 'Github',
        href: 'https://github.com/xzadudu179',
        iconClass: 'fa-brands fa-github pr-[0.3em]',
        isExternal: true,
        linkClass: 'inline-hovertrans cursor-target',
    },
    {
        label: 'Twitter',
        href: 'https://x.com/xzadudu179',
        iconClass: 'fa-brands fa-x-twitter pr-[0.2em]',
        isExternal: true,
        noTranslate: true,
        linkClass: 'inline-hovertrans cursor-target',
    },
    {
        label: 'Bilibili',
        href: 'https://space.bilibili.com/70738350',
        iconClass: 'fa-brands fa-bilibili pr-[0.3em]',
        isExternal: true,
        linkClass: 'inline-hovertrans cursor-target',
    },
];
