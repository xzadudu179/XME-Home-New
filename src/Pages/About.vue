<script setup lang="ts">
import AnimatedContent from '@/Templates/Bit/AnimatedContent.vue';
import ElectricBorder from '@/Templates/Bit/ElectricBorder.vue';
import FadeContent from '@/Templates/Bit/FadeContent.vue';
import LogoLoop from '@/Templates/Bit/LogoLoop.vue';
import TextType from '@/Templates/Bit/TextType.vue';
import BilingualNotice from '@/Templates/BilingualNotice.vue';
import Comment from '@/Templates/Comment.vue';
import EmailMessage from '@/Templates/EmailMessage.vue';
import Footer from '@/Templates/Footer.vue';
import HrefImageCard from '@/Templates/HrefImageCard.vue';
import { usePageLifecycle } from '@/composables/usePageLifecycle';
import {
    ABOUT_GREETING_SNIPPETS,
    ABOUT_INTRO_LINES,
    ABOUT_MESSAGE_INTRO_LINES,
    ABOUT_MUSIC_WORKS,
    ABOUT_QUICK_LINKS,
    ABOUT_SOCIAL_LOGOS,
} from '@/data/about';
import { isSafariBrowser } from '@/utils/browser';

usePageLifecycle();

const isSafari = isSafariBrowser();

console.log('Hello, World.');
console.log('Welcome :)');
</script>

<template>
    <div class="text-5xl font-orbitron font-light text-dark-50 m-auto mt-[100px] tracking-[0.05em]">
        <div class="m-auto w-[90vw] lg:w-[80vw] max-w-[1500px] min-h-[1000px]">
            <AnimatedContent
                :distance="20"
                direction="vertical"
                :duration="1.1"
                ease="power3.out"
                :scale="1.1"
                :threshold="0"
                :always-play="true"
                :delay="0.4"
            >
                <p class="text-[min(30px,7vw)] md:text-5xl font-light select-none font-melete text-center mb-2">
                    <span class="hoverlight mb-5">- ABOUT -</span>
                </p>
            </AnimatedContent>

            <div class="flex justify-between">
                <div class="flex w-full flex-col md:flex-row mb-10 select-none">
                    <AnimatedContent
                        :distance="20"
                        direction="vertical"
                        :duration="1.1"
                        ease="power3.out"
                        :scale="1.05"
                        :threshold="0"
                        :always-play="true"
                        :delay="0.4"
                    >
                        <ElectricBorder
                            v-if="!isSafari"
                            data-snow-surface
                            data-snow-depth="14"
                            color="#4CD0F1"
                            :speed="1"
                            :chaos="0.3"
                            :thickness="3"
                            :style="{ borderRadius: '25px' }"
                            class="profile-avatar m-auto md:m-0 max-h-[250px] max-w-[250px] md:max-h-[300px] md:max-w-[300px] h-[90vw] w-[90vw]"
                        />
                        <div
                            v-else
                            class="profile-avatar profile-avatar-fallback m-auto md:m-0 max-h-[250px] max-w-[250px] md:max-h-[300px] md:max-w-[300px] h-[90vw] w-[90vw] rounded-[25px]"
                        />
                    </AnimatedContent>

                    <div class="text-2xl md:ml-10 flex flex-col self-center mt-5 md:mt-0">
                        <AnimatedContent
                            :distance="20"
                            direction="vertical"
                            :duration="1.1"
                            ease="power3.out"
                            :scale="1.05"
                            :threshold="0"
                            :always-play="true"
                            :delay="0.5"
                        >
                            <p class="text-primary-100 font-normal">NAME</p>
                        </AnimatedContent>
                        <AnimatedContent
                            :distance="30"
                            direction="vertical"
                            :duration="1.1"
                            ease="power3.out"
                            :scale="1.05"
                            :threshold="0"
                            :always-play="true"
                            :delay="0.6"
                        >
                            <p class="ml-[1em] lg:ml-0 text-3xl lg:text-4xl my-2">
                                <span class="hoverlight">xzadudu179</span>
                            </p>
                        </AnimatedContent>

                        <AnimatedContent
                            :distance="20"
                            direction="vertical"
                            :duration="1.1"
                            ease="power3.out"
                            :scale="1.05"
                            :threshold="0"
                            :always-play="true"
                            :delay="0.7"
                        >
                            <p class="text-primary-100 font-normal">FROM</p>
                        </AnimatedContent>
                        <AnimatedContent
                            :distance="30"
                            direction="vertical"
                            :duration="1.1"
                            ease="power3.out"
                            :scale="1.05"
                            :threshold="0"
                            :always-play="true"
                            :delay="0.8"
                        >
                            <p class="ml-[1em] lg:ml-0 text-3xl lg:text-4xl mt-2">
                                <span class="hoverlight">Yangzhou</span>,
                                <span class="hoverlight">Jiangsu</span>,
                                <span class="hoverlight">China</span>
                            </p>
                        </AnimatedContent>

                        <AnimatedContent
                            :distance="20"
                            direction="vertical"
                            :duration="1.1"
                            ease="power3.out"
                            :scale="1.05"
                            :threshold="0"
                            :always-play="true"
                            :delay="0.9"
                        >
                            <p class="text-primary-100 mt-3 font-normal">BIRTH</p>
                        </AnimatedContent>
                        <AnimatedContent
                            :distance="30"
                            direction="vertical"
                            :duration="1.1"
                            ease="power3.out"
                            :scale="1.05"
                            :threshold="0"
                            :always-play="true"
                            :delay="1"
                        >
                            <p class="ml-[1em] lg:ml-0 text-3xl lg:text-4xl my-2">
                                <span class="hoverlight">2007-04-04</span>
                            </p>
                        </AnimatedContent>
                    </div>
                </div>

                <div class="quick-icon-links text-4xl hidden lg:flex">
                    <AnimatedContent
                        v-for="link in ABOUT_QUICK_LINKS"
                        :key="link.href"
                        :distance="20"
                        direction="vertical"
                        :duration="1.1"
                        ease="power3.out"
                        :scale="1.1"
                        :threshold="0"
                        :always-play="true"
                        :delay="0.5"
                    >
                        <div>
                            <a :href="link.href" class="hover-primary cursor-target no-cursor px-1 m-2">
                                <i :class="link.iconClass" />
                            </a>
                        </div>
                    </AnimatedContent>
                </div>
            </div>

            <AnimatedContent
                :distance="20"
                direction="vertical"
                :duration="1.1"
                ease="power3.out"
                :scale="1.1"
                :threshold="0"
                :always-play="true"
                :delay="0.5"
            >
                <p class="text-[min(30px,8vw)] md:text-5xl font-light select-none">
                    # <span class="hoverlight mb-5">INTRODUCTION</span>
                </p>
            </AnimatedContent>

            <AnimatedContent
                :distance="20"
                direction="vertical"
                :duration="1.1"
                ease="power3.out"
                :scale="1.05"
                :threshold="0"
                :always-play="true"
                :delay="0.6"
            >
                <p
                    translate="no"
                    class="font-normal font-firacode text-[min(18px,4.5vw)] md:text-2xl mt-[min(15px,4vw)] mb-5 select-none text-primary-200 text-center md:text-left"
                >
                    <span class="inline-block mr-1">&gt;</span>
                    <TextType
                        :text="ABOUT_GREETING_SNIPPETS"
                        :typing-speed="100"
                        :pause-duration="2000"
                        :show-cursor="true"
                        cursor-character="_"
                        :text-colors="['#78B9FF']"
                    />
                </p>
            </AnimatedContent>

            <AnimatedContent
                :distance="20"
                direction="vertical"
                :duration="1.1"
                ease="power3.out"
                :scale="1.05"
                :threshold="0"
                :always-play="true"
                :delay="0.5"
            >
                <div
                    class="paragraph-block text-lg text-dark-100 font-normal mb-8 tracking-[2px] border-y-2 md:border-y-0 md:border-l-2 border-dark-600 rounded-xl pt-[0.01em] pb-3 pl-[1em]"
                >
                    <AnimatedContent
                        v-for="(line, index) in ABOUT_INTRO_LINES"
                        :key="line"
                        :distance="20"
                        direction="vertical"
                        :duration="1.1"
                        ease="power3.out"
                        :scale="1"
                        :threshold="0"
                        :always-play="true"
                        :delay="0.7 + index * 0.1"
                    >
                        <p><span class="hoverlight">{{ line }}</span></p>
                    </AnimatedContent>
                </div>
            </AnimatedContent>

            <FadeContent :blur="true" :duration="1000" :delay="1300" :threshold="0" :always-play="true" easing="ease-out">
                <div class="h-[100px] relative overflow-hidden">
                    <LogoLoop
                        :logos="ABOUT_SOCIAL_LOGOS"
                        :speed="80"
                        direction="left"
                        :logo-height="48"
                        :gap="40"
                        :pause-on-hover="true"
                        :scale-on-hover="true"
                        :fade-out="true"
                        fade-out-color="#020211"
                    />
                </div>
            </FadeContent>

            <AnimatedContent
                :distance="20"
                direction="vertical"
                :duration="1.1"
                ease="power3.out"
                :scale="1.1"
                :threshold="0"
                :always-play="true"
                :delay="0.5"
            >
                <p class="text-[min(30px,8vw)] md:text-5xl font-light mb-7 select-none">
                    # <span class="hoverlight">INTERESTS</span>
                </p>
            </AnimatedContent>

            <div class="paragraph-block text-lg font-normal mb-15 tracking-[0.09em] text-dark-100">
                <AnimatedContent
                    :distance="20"
                    direction="vertical"
                    :duration="1.1"
                    ease="power3.out"
                    :scale="1.05"
                    :threshold="0"
                    :always-play="true"
                    :delay="0.7"
                >
                    <p class="mb-5">
                        <span class="hoverlight text-[min(28px,7vw)] text-primary-200 select-none">// MUSIC</span>
                    </p>
                </AnimatedContent>

                <AnimatedContent
                    :distance="20"
                    direction="vertical"
                    :duration="1.1"
                    ease="power3.out"
                    :scale="1.05"
                    :threshold="0"
                    :always-play="true"
                    :delay="0.8"
                >
                    <p class="indent-[1em]">
                        <span class="hoverlight">自己喜欢用音乐的方式展现自己内心的世界...以及讲述故事一类的。</span>
                    </p>
                    <p class="indent-[1em]">
                        <span class="hoverlight">平时忽然有灵感的话，或许会写一首曲子玩玩。</span>
                    </p>
                </AnimatedContent>

                <div
                    class="flex flex-col md:flex-row hg:justify-around justify-center md:justify-start m-auto flex-wrap mb-10"
                >
                    <HrefImageCard
                        v-for="(track, index) in ABOUT_MUSIC_WORKS"
                        :key="track.name"
                        :name="track.name"
                        :image="track.image"
                        :href="track.href"
                        :delay="1000 + index * 100"
                        :always-play="true"
                    />
                </div>
            </div>

            <AnimatedContent
                :distance="20"
                direction="vertical"
                :duration="1.1"
                ease="power3.out"
                :scale="1.1"
                :threshold="0"
                :always-play="true"
                :delay="0.2"
            >
                <p class="text-[min(30px,8vw)] md:text-5xl font-light mb-7 select-none">
                    # <span class="hoverlight">CONTACT</span>
                </p>
            </AnimatedContent>

            <AnimatedContent
                :distance="20"
                direction="vertical"
                :duration="1.1"
                ease="power3.out"
                :scale="1.05"
                :threshold="0"
                :always-play="true"
                :delay="0.5"
            >
                <div class="paragraph-block text-lg font-normal mb-8 tracking-[0.09em] text-dark-100 indent-[1em]">
                    <p><span class="hoverlight">有任何想法都可以尝试来联系我哦！</span></p>
                    <p><span class="hoverlight">无论是交朋友、合作、委托，还是打个招呼...</span></p>
                </div>
            </AnimatedContent>

            <EmailMessage />

            <AnimatedContent
                :distance="20"
                direction="vertical"
                :duration="1.1"
                ease="power3.out"
                :scale="1"
                :threshold="0"
                :delay="0.2"
            >
                <p class="text-[min(30px,8vw)] md:text-4xl select-none mb-7 mt-20 font-light">
                    # <span class="hoverlight"><span class="hidden md:inline">LEAVE A MESSAGE</span><span class="md:hidden">MESSAGES</span> <i class="fa-light fa-message-lines text-[0.9em] relative" /></span>
                </p>
            </AnimatedContent>

            <BilingualNotice :lines="ABOUT_MESSAGE_INTRO_LINES" :base-delay="0.2" class="mb-13" />

            <Comment path="xme-home-about" />
        </div>
    </div>
    <Footer margin-top="5vh" />
</template>

<style scoped>
.profile-avatar {
    background-image: url(https://image.179.life/images/avatar-big.webp);
    background-size: contain;
}

.profile-avatar-fallback {
    border: 0.2rem solid #4CD0F1;
    box-shadow: 0 0 10px #4CD0F1;
}

.paragraph-block p {
    margin-top: 0.4em;
}

.quick-icon-links a {
    transition: color 0.2s;
}
</style>
