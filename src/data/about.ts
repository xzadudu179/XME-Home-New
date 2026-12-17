import type {
    BilingualMessageLine,
    IconLinkItem,
    MusicWorkItem,
    SocialLogoItem,
} from '@/types/site';

export const ABOUT_SOCIAL_LOGOS: SocialLogoItem[] = [
    {
        node: '<i class="fa-brands fa-github"></i>',
        title: 'Github',
        href: 'https://github.com/xzadudu179',
    },
    {
        node: '<i class="fa-brands fa-x-twitter"></i>',
        title: 'Twitter/X',
        href: 'https://x.com/xzadudu179',
    },
    {
        node: '<i class="fa-light fa-planet-ringed"></i>',
        title: 'Personal Blog',
        href: 'https://blog.xzadudu179.top',
    },
    {
        node: '<i class="fa-brands fa-qq"></i>',
        title: 'QQ',
        href: 'https://qm.qq.com/q/rDgajaqKvm',
    },
    {
        node: '<i class="fa-brands fa-bilibili"></i>',
        title: 'Bilibili',
        href: 'https://space.bilibili.com/70738350',
    },
    {
        node: '<i class="fa-brands fa-youtube"></i>',
        title: 'YouTube',
        href: 'https://www.youtube.com/channel/UCQVFa42_lhkmYlfog1B2_Wg',
    },
    {
        node: '<i class="fa-brands fa-wikipedia-w"></i>',
        title: 'WikiPedia',
        href: 'https://zh.wikipedia.org/wiki/User:Xzadudu179',
    },
    {
        node: '<i class="afdian-icon"></i>',
        title: 'afdian',
        href: 'https://afdian.com/a/xzadudu179',
    },
    {
        node: '<i class="cloudmusic-icon"></i>',
        title: 'CloudMusic',
        href: 'https://163cn.tv/J3SPhPS',
    },
    {
        node: '<i class="wakatime-icon"></i>',
        title: 'WakaTime',
        href: 'https://wakatime.com/@xzadudu179',
    },
];

export const ABOUT_GREETING_SNIPPETS: string[] = [
    'printf("Hello, World.");',
    'print("Hello, World.")',
    'console.log("Hello, World.");',
];

export const ABOUT_QUICK_LINKS: IconLinkItem[] = [
    { href: 'https://blog.xzadudu179.top', iconClass: 'fa-light fa-planet-ringed' },
    { href: 'https://github.com/xzadudu179', iconClass: 'fa-brands fa-github' },
];

export const ABOUT_INTRO_LINES: string[] = [
    'a.k.a. 九镹、九九、179',
    '一个正在四处游荡与探索的小生物... 对于前端、动效、UX 设计有着奇怪的着迷？',
    '什么都做一点，副业是曲师，想做出自己的游戏，以及参与更多人的项目。',
    '想在世界上留下足迹，让更多人发现自己...',
    '对于细节莫名地在意，是一个偏向于完美主义的人 _(・ω・｣ ∠)_',
    '正在努力学前端，希望可以做出很漂亮且实用的网页～',
];

export const ABOUT_MUSIC_WORKS: MusicWorkItem[] = [
    {
        name: 'Fly To Meteor',
        image: 'https://p1.music.126.net/LeRG99_-Zrsn-upcejLfQQ==/109951169357449275.jpg?param=350y350',
        href: 'https://music.163.com/#/song?id=2128847493&uct2=U2FsdGVkX19wV9mfkm5EIPy9qgdf2bfS6fOeQrLyDMw=',
    },
    {
        name: 'Parallax Calibration',
        image: 'http://p1.music.126.net/srWWHthqsLhJAxFe45mbtQ==/109951173509783457.jpg?param=350y350',
        href: 'https://music.163.com/#/song?id=3401885667&uct2=U2FsdGVkX1+fLA9gNn+zyCgrkXh+4doJvAnEqxffjzc=',
    },
    {
        name: '[For 宇喵天枢] 星芽',
        image: 'https://p1.music.126.net/LrZ3a2g-CdsKzi1K_vWuiA==/109951170145917445.jpg?param=350y350',
        href: 'https://music.163.com/#/song?id=2645915417&uct2=U2FsdGVkX18OCTIBRC5Vsn4MFwSxluYQaOb4dyHrqCs=',
    },
    {
        name: '星之记忆',
        image: 'https://p1.music.126.net/zp1RZDCJxpJlHgUzj9HMKQ==/109951168055646040.jpg?param=350y350',
        href: 'https://music.163.com/song?id=1988991864&uct2=U2FsdGVkX180khFedeq2GplUGrjKiTh4yv9mJURyMsI=',
    },
];

export const ABOUT_MESSAGE_INTRO_LINES: BilingualMessageLine[] = [
    { text: '// 欢迎来到我的留言板！', isComment: true },
    { text: 'Welcome To My Message Board' },
    { text: '// 有什么想说的，或是留言、问候，都可以在这里说说哦！', isComment: true },
    {
        text: 'Feel free to share anything you’d like to say, whether it’s a message, a greeting, or just some thoughts!',
    },
];
