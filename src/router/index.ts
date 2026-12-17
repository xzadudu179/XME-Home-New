import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { eventBus } from './eventbus';

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        component: () => import('@/Pages/Home.vue'),
        meta: { title: '首页 - xzadudu179' },
    },
    {
        path: '/about',
        component: () => import('@/Pages/About.vue'),
        meta: { title: '关于 - xzadudu179' },
    },
    {
        path: '/links',
        component: () => import('@/Pages/Links.vue'),
        meta: { title: '友情链接 - xzadudu179' },
    },
    {
        path: '/404',
        name: 'NotFound',
        component: () => import('@/Pages/NotFound.vue'),
        meta: { title: '这里什么也没有... - xzadudu179' },
    },
    {
        path: '/:pathMatch(.*)',
        redirect: '/404',
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach((to, _from, next) => {
    if (typeof to.meta.title === 'string') {
        document.title = to.meta.title;
    }
    next();
});

router.afterEach((to) => {
    eventBus.emit('page-ready', to.path);
});

export default router;
