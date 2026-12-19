<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import type { StudyingSkillItem } from '@/types/site';
import InfoItem from './InfoItem.vue';
import IconNav from './IconNav.vue';
import Tilted from './Tilted.vue';
import { isInChristmas } from '@/utils/datetool.ts'

const router = useRouter();

const BIO_LINES: string[] = [
    '正在四处游荡中...',
    '想被别人发现，喜欢尝试新的事物',
    '喜欢太空、科幻、像素风格一类的东西~',
    '想做全栈，想展示自己的世界观',
];

const STUDYING_SKILLS: StudyingSkillItem[] = [
    { name: 'Vue.js', iconClass: 'fa-brands fa-vuejs' },
    { name: 'CSS', iconClass: 'fa-brands fa-css3' },
    { name: 'Python', iconClass: 'fa-brands fa-python' },
    { name: 'C-sharp', iconClass: 'fa-brands fa-microsoft' },
];

const goToAboutPage = () => {
    router.push('about');
};

const avatar = computed(() => {
    const urlPrefix = "https://image.179.life/images/179/";
    let suffix = '';
    if (isInChristmas()) {
        suffix = "_christmas";
        // console.log("ischristmas");
    }
    // console.log("url");
    const avatar = {
        avatar: `${urlPrefix}avatar${suffix}.webp`,
        avatarWithGlasses: `${urlPrefix}avatarwithglasses${suffix}.webp`,
        mobileAvatar: `${urlPrefix}mobileavatar${suffix}.webp`,
    }
    return avatar
})

const avatarWithUrl = computed(() => {
    const newObject: Record<string, string> = {};
    for (const [k, v] of Object.entries(avatar.value)) {
        newObject[k] = `url(${v})`
    };
    return newObject;
})

onMounted(() => {
    const preloadedAvatar = new Image();
    preloadedAvatar.src = avatar.value.avatarWithGlasses;
    preloadedAvatar.decode().catch(() => { })
});
</script>

<template>
    <Tilted :rotate-amplitude="2" card-class="personal-card-tilt" :scale="true">
        <div class="personal-card" data-snow-surface data-snow-depth="10">
            <div class="card-avatar" />
            <div class="card-details">
                <InfoItem>
                    <template #title>NAME:</template>
                    <h1 class="character-name hoverlight text-primary-100">九镹-xzadudu179</h1>
                </InfoItem>
                <InfoItem>
                    <template #title>DESC:</template>
                    <p v-for="line in BIO_LINES" :key="line" class="hoverlight">{{ line }}</p>
                </InfoItem>
                <InfoItem>
                    <template #title>STUDYING:</template>
                    <div class="skill-list">
                        <IconNav v-for="skill in STUDYING_SKILLS" :key="skill.name" class="skill-item"
                            :name="skill.name" :icon-class="skill.iconClass" />
                    </div>
                </InfoItem>
                <a class="learn-more-link hovertrans cursor-target no-cursor text-primary-200" @click="goToAboutPage">
                    <IconNav name="Learn more" icon-class="fa-regular fa-star" />
                </a>
            </div>
            <a class="learn-more-button cursor-target no-cursor" @click="goToAboutPage">
                <IconNav name="Learn more" icon-class="fa-regular fa-star" />
            </a>
        </div>
    </Tilted>
</template>

<style scoped>
*,
*::before,
*::after {
    --button-border-color: #3a3e5c;
}

a {
    text-decoration: none;
}

.personal-card-tilt {
    width: 800px;
    height: 452.38px;
}

.personal-card {
    max-width: 850px;
    overflow: hidden;
    margin: auto;
    display: flex;
    justify-content: space-between;
    background-color: #02021122;
    backdrop-filter: blur(15px);
    border-radius: 30px;
    box-shadow:
        2.4px 1.9px 3.2px -9px rgba(0, 0, 40, 0.008),
        4.3px 3.3px 7.6px -9px rgba(0, 0, 40, 0.014),
        5.9px 4.6px 13.8px -9px rgba(0, 0, 40, 0.02),
        7.5px 5.9px 23.5px -9px rgba(0, 0, 40, 0.029),
        10.1px 7.8px 39.9px -9px rgba(0, 0, 40, 0.045),
        18px 14px 80px -9px rgba(0, 0, 0, 0.09);
}

.personal-card::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    width: 100%;
    height: 100%;
    padding: 5px;
    border-radius: 30px;
    background: conic-gradient(rgba(215, 113, 255, 0.528),
            rgba(61, 132, 255, 0.528) 50%,
            rgba(215, 113, 255, 0.528));
    --mask-bg: linear-gradient(#999999, #179179);
    --mask-clip: content-box, padding-box;
    mask-image: var(--mask-bg), var(--mask-bg);
    -webkit-mask-image: var(--mask-bg), var(--mask-bg);
    mask-origin: var(--mask-clip);
    -webkit-mask-origin: var(--mask-clip);
    mask-clip: var(--mask-clip);
    -webkit-mask-clip: var(--mask-clip);
    mask-composite: exclude;
    -webkit-mask-composite: destination-out;
}

.card-avatar {
    margin: 20px 0;
    width: 40%;
    /* background: url("../assets/img/avatar.png") no-repeat; */
    background-image: v-bind(avatarWithUrl.avatar);
    background-size: cover;
    background-position-x: -37px;
    transition: 0.5s cubic-bezier(0.215, 0.610, 0.355, 1);
}

.card-avatar:hover {
    filter: drop-shadow(0 0 15px #acbfff80);
    /* background-image: url("../assets/img/avatar2.png"); */
    background-image: v-bind(avatarWithUrl.avatarWithGlasses);
    transform: scale(1.02);
}

.card-details {
    padding: 40px 0 33px;
    width: 450px;
    max-width: 450px;
}

.card-details p,
.card-details span {
    font-size: min(1.15em, 4vw);
    line-height: 1.8em;
}

.character-name {
    font-weight: 600;
    font-size: 2.5em;
    line-height: 1.2em;
    margin-top: -8px;
}

.skill-item:not(:last-child)::after {
    content: "|";
    padding-left: 0.5em;
}

.learn-more-link {
    float: right;
    position: relative;
    top: 10px;
    right: 35px;
    font-size: 1.1em;
    font-weight: 500;
}

.learn-more-link::after {
    content: ">>";
}

.learn-more-link:hover {
    text-shadow: 0 0 8px var(--color-primary-200);
}

.learn-more-button {
    display: none;
    margin: 0 auto 30px;
    justify-content: center;
    align-items: center;
    color: var(--color-primary-200);
    text-align: center;
    width: 90%;
    padding: 15px 0;
    border: 3px solid var(--button-border-color);
    border-radius: 18px;
    font-size: 1.1em;
    font-weight: 500;
    transition: transform 0.5s cubic-bezier(0.215, 0.610, 0.355, 1),
        color 0.5s cubic-bezier(0.215, 0.610, 0.355, 1),
        background-color 0.5s cubic-bezier(0.215, 0.610, 0.355, 1),
        box-shadow 0.5s cubic-bezier(0.215, 0.610, 0.355, 1);
}

.learn-more-button:active {
    background-color: var(--button-border-color);
}

@media (max-width: 850px) {
    .personal-card-tilt {
        max-width: 650px;
        width: 75vw;
        max-height: 850px;
        height: 70vh;
    }

    .personal-card {
        flex-direction: column;
        max-height: 850px;
        height: 70vh;
        min-height: 310px;
        width: 75vw;
        max-width: 650px;
    }

    .card-avatar,
    .card-avatar:hover {
        background-image: v-bind(avatarWithUrl.mobileAvatar);
        background-repeat: no-repeat;
    }

    .card-avatar {
        max-height: 275px;
        height: 100%;
        width: 100%;
        padding: 10px;
        margin-bottom: 0;
        background-position: center;
        background-size: contain;
    }

    .card-details {
        max-height: 400px;
        width: 100%;
        padding: 0 0 0 50px;
    }

    .learn-more-link {
        display: none;
    }

    .learn-more-link::after {
        content: "";
    }

    .learn-more-button {
        display: flex;
    }
}

@media (min-width: 601px) and (max-width: 850px) and (min-height: 501px) and (max-height: 550px) {

    .card-avatar,
    .card-avatar:hover {
        background: none;
        height: 0;
        width: 0;
    }

    .personal-card-tilt {
        width: 400px;
        height: 80vh;
    }
}

@media (max-height: 500px) {
    * {
        font-size: 11px;
    }

    .personal-card {
        flex-direction: row;
        align-items: center;
        max-width: 650px;
        width: max(90%, calc(100% - 20px));
        max-height: 320px;
        margin-top: 0;
        height: max(265px, calc(100% - 50px));
    }

    .card-avatar {
        background-image: v-bind(avatarWithUrl.avatar);
        max-width: 200px;
        height: 250px;
        padding: 20px;
        margin: 0;
        background-position: -10px center;
        background-size: 130%;
    }

    .card-avatar:hover {
        background-image: v-bind(avatarWithUrl.avatarWithGlasses);
    }

    .card-details {
        max-height: 400px;
        height: 300px;
        padding: 25px 0 20px 5em;
        line-height: 1em;
    }

    .character-name {
        font-size: 2.3em;
    }

    .skill-list {
        display: flex;
        flex-wrap: wrap;
        height: 3em;
        gap: 10px;
    }

    .learn-more-button {
        display: none;
    }

    .learn-more-link {
        display: block;
        color: var(--color-primary-200);
        float: right;
        position: inherit;
        padding-right: 50px;
        font-size: 1.3em;
        font-weight: 500;
    }

    .learn-more-link::after {
        content: ">>";
    }
}

@media (max-width: 600px) {
    * {
        font-size: 13px;
    }

    .personal-card-tilt {
        max-width: 100%;
        width: max(90vw, calc(100% - 10px));
    }

    .personal-card {
        flex-direction: column;
        max-width: 100%;
        width: 80vw;
        margin-top: 20px;
    }

    .card-avatar,
    .card-avatar:hover {
        background-image: v-bind(avatarWithUrl.mobileAvatar);
        background-repeat: no-repeat;
    }

    .card-avatar {
        height: 250px;
        width: 100%;
        margin-bottom: 0;
        background-position: center;
        background-size: contain;
    }

    .card-details {
        width: 100%;
        padding: 0 0 0 calc(2em + 10px);
    }

    .character-name {
        font-size: 6vw;
    }

    .skill-list {
        display: flex;
        flex-wrap: wrap;
        width: 90%;
    }

    .skill-item {
        display: block;
    }

    .skill-item:not(:last-child)::after {
        content: "";
    }

    .learn-more-link {
        display: none;
    }

    .learn-more-link::after {
        content: "";
    }

    .learn-more-button {
        display: flex;
        margin-bottom: min(4vw, 30px);
        height: 80px;
        max-height: 100%;
        font-size: 1.5em;
    }

    .learn-more-button:hover {
        background-color: var(--button-border-color);
    }
}
</style>
