<script setup lang="ts">
import AnimatedContent from '@/Templates/Bit/AnimatedContent.vue';
import BilingualNotice from '@/Templates/BilingualNotice.vue';
import Comment from '@/Templates/Comment.vue';
import Footer from '@/Templates/Footer.vue';
import LinkCard from '@/Templates/LinkCard.vue';
import { usePageLifecycle } from '@/composables/usePageLifecycle';
import { LINK_APPLY_INTRO_LINES } from '@/data/links';
import linksData from '@/data/links.yaml';

usePageLifecycle();

const linkSections = [
    {
        title: 'PINNED LINKS',
        group: linksData.links[0],
        headingDelay: 0.5,
        cardBaseDelay: 0.5,
        disableMagnet: false,
        wrapperClass: '',
        titleClass: 'hg:w-[90%] text-[7vw]',
        gridSpacingClass: 'mb-4',
    },
    {
        title: 'FRIENDLY LINKS',
        group: linksData.links[1],
        headingDelay: 0.8,
        cardBaseDelay: 0.8,
        disableMagnet: true,
        wrapperClass: 'hg:w-[90%] m-auto',
        titleClass: 'md:text-5xl text-[7vw]',
        gridSpacingClass: 'mb-10',
    },
];
</script>

<template>
    <div class="text-[8vw] lg:text-5xl min-h-[70vh] font-orbitron text-dark-50 m-auto mt-20 max-w-[1800px] w-[90vw]">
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
            <p class="text-center font-melete mb-1 md:mb-10 hg:mb-5 font-light">
                <span class="hoverlight">- LINKS -</span>
            </p>
        </AnimatedContent>

        <section v-for="section in linkSections" :key="section.title">
            <AnimatedContent
                :class="section.wrapperClass"
                :distance="20"
                direction="vertical"
                :duration="1.1"
                ease="power3.out"
                :scale="1.1"
                :threshold="0"
                :always-play="true"
                :delay="section.headingDelay"
            >
                <p class="section-title" :class="section.titleClass">
                    # <span class="hoverlight mb-1.5 md:mb-5">{{ section.title }}</span>
                </p>
            </AnimatedContent>

            <div class="link-card-grid" :class="section.gridSpacingClass">
                <LinkCard
                    v-for="(item, index) in section.group.list"
                    :key="item.link"
                    :name="item.name"
                    :desc="item.description"
                    :avatar="item.avatar"
                    :thumbnail="item.thumbnail ?? ''"
                    :href="item.link"
                    :disable-magnet="section.disableMagnet"
                    :delay="index / 10 + section.cardBaseDelay"
                    :always-play="true"
                    :pinned="section.group.has_thumbnail"
                    :custom-position="item.custom_position ?? ''"
                />
            </div>
        </section>

        <section class="max-w-[1600px] hg:w-[90%] m-auto">
            <AnimatedContent
                :distance="20"
                direction="vertical"
                :duration="1.1"
                ease="power3.out"
                :scale="1.1"
                :threshold="0"
                :delay="0.1"
            >
                <p class="section-title text-[6.5vw]">
                    # <span class="hoverlight mb-1.5 md:mb-5">APPLY FOR A LINK</span>
                </p>
            </AnimatedContent>

            <BilingualNotice
                :lines="LINK_APPLY_INTRO_LINES"
                :base-delay="0"
                class="apply-notice translucent mb-10"
            >
                <AnimatedContent
                    :distance="20"
                    direction="vertical"
                    :duration="1.1"
                    ease="power3.out"
                    :scale="1"
                    :threshold="0"
                    :delay="0.4"
                >
                    <div
                        class="exchange-btn border-2 inline-block mt-5 rounded-xl text-primary-200 hover:text-primary-50 hovertrans"
                    >
                        <a
                            href="https://blog.xzadudu179.top/links/"
                            class="inline-block p-3 px-5"
                            target="_blank"
                        >
                            EXCHANGE LINK
                        </a>
                    </div>
                </AnimatedContent>
            </BilingualNotice>

            <Comment class="hg:w-[90%] m-auto" path="/links/" serverURL="https://comment.xzadudu179.top/" />
        </section>
    </div>

    <Footer margin-top="5vh" />
</template>

<style scoped>
.section-title {
    font-weight: 300;
    user-select: none;
    max-width: 1600px;
    margin: 0 auto 15px;
    color: var(--color-dark-200);
    text-align: left;
    transition: color 0.3s;

    @media (width >= 48rem) {
        font-size: var(--text-5xl);
        line-height: var(--tw-leading, var(--text-5xl--line-height));
    }
}

.section-title:hover {
    color: var(--color-dark-50);
}

.link-card-grid {
    display: grid;
    grid-template-columns: auto;
    row-gap: 4vw;
    padding-block: 2vw;
    justify-content: center;
    justify-items: center;

    @media (width >= 48rem) {
        grid-template-columns: repeat(2, calc(min(40vw, 800px) + 8px));
        gap: min(2.5rem, 2.4vw);
        padding: min(1.25rem, 1.2vw);
        justify-items: start;
    }
}

.apply-notice {
    line-height: 1.6em;
}

.exchange-btn {
    transition: color 0.3s;
}
</style>
