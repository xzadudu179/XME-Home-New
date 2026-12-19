<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import emailjs from 'emailjs-com';
import AnimatedContent from './Bit/AnimatedContent.vue';

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

const STATUS_LABELS: Record<SubmitStatus, string> = {
    idle: 'SUBMIT',
    sending: 'SENDING',
    success: 'SUCCESS',
    error: 'ERROR',
};

const STATUS_ICON_CLASSES: Record<SubmitStatus, string> = {
    idle: 'fa-light fa-paper-plane-top',
    sending: 'fa-light fa-loader fa-spin',
    success: 'fa-light fa-hexagon-check text-primary-200',
    error: 'fa-light fa-hexagon-exclamation error-text',
};

const form = ref({
    name: '',
    email: '',
    subject: '',
    message: '',
});

const submitStatus = ref<SubmitStatus>('idle');
const errorMessage = ref('');

const submitLabel = computed(() => STATUS_LABELS[submitStatus.value]);
const submitIconClass = computed(() => STATUS_ICON_CLASSES[submitStatus.value]);

const isFormEmpty = () =>
    !form.value.name && !form.value.email && !form.value.subject && !form.value.message;

watch(
    form,
    () => {
        if (submitStatus.value === 'sending' || isFormEmpty()) {
            return;
        }
        submitStatus.value = 'idle';
    },
    { deep: true },
);

const sendEmail = async () => {
    if (submitStatus.value === 'sending') {
        alert('不要重复发邮件哦');
        return;
    }

    const templateParams = {
        name: `${form.value.name} (${form.value.email})`,
        email: form.value.email,
        title: form.value.subject || 'No Subject',
        time: new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' }),
        message: form.value.message,
    };

    submitStatus.value = 'sending';

    try {
        await emailjs.send(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            templateParams,
            import.meta.env.VITE_EMAILJS_USER_ID,
        );
        submitStatus.value = 'success';
        form.value = { name: '', email: '', message: '', subject: '' };
    } catch (error) {
        submitStatus.value = 'error';
        errorMessage.value = (error as { text?: string })?.text ?? String(error);
    }
};
</script>

<template>
    <AnimatedContent
        :distance="50"
        direction="vertical"
        :reverse="false"
        :duration="1.1"
        ease="power3.out"
        :initial-opacity="0"
        :animate-opacity="true"
        :scale="1.05"
        :threshold="0.1"
        :always-play="false"
        :delay="0.2"
    >
        <form
            data-snow-surface
            data-snow-depth="10"
            @submit.prevent="sendEmail"
            class="contact-form translucent p-5 md:px-10 border-y-4 md:border-y-0 border-y-dark-700 md:border-x-4 rounded-3xl border-dark-500 md:text-xl text-[0.8rem]"
        >
            <p class="text-xl md:text-5xl m-2 md:m-5 mt-0 ml-2 text-dark-100">
                <span class="hoverlight font-light">
                    Get in Touch <i class="fa-light fa-message-dots text-[0.9em]" />
                </span>
            </p>
            <p class="ml-3 mb-6 text-primary-200 font-normal">
                Say hello, ask questions, collaborations, or share your thoughts!
            </p>
            <div class="form-fields">
                <input
                    v-model="form.name"
                    name="user_name"
                    placeholder="你的称呼 | Name*"
                    required
                    class="block border-x-2 p-2 pl-5 rounded-t-xl border-dark-600 mb-5 w-full"
                />
                <input
                    v-model="form.email"
                    name="user_email"
                    type="email"
                    placeholder="你的邮箱 | Email*"
                    required
                    class="block border-x-2 p-2 pl-5 border-dark-600 mb-5 w-full"
                />
                <input
                    v-model="form.subject"
                    name="subject"
                    type="text"
                    placeholder="邮件主题 | Subject"
                    autocomplete="new-subject"
                    class="block border-x-2 p-2 pl-5 border-dark-600 mb-5 w-full"
                />
                <div class="textarea-wrapper w-full">
                    <textarea
                        v-model="form.message"
                        name="message"
                        placeholder="邮件内容 - Content*"
                        required
                        class="block border-x-2 p-2 pl-5 rounded-b-xl border-dark-600 mb-5 w-full h-[300px]"
                    />
                </div>
                <div class="flex flex-col-reverse md:flex-row-reverse items-center">
                    <button
                        type="submit"
                        class="submit-button text-center w-full md:w-auto ml-auto border-2 md:border-0 text-3xl p-3 rounded-2xl border-dark-300 active:border-primary-200 active-primary hover:border-primary-200 hover-primary text-dark-100 hoverlight md:block font-normal cursor-target"
                    >
                        {{ submitLabel }}
                        <span class="md:inline-block hidden">
                            <i :class="submitIconClass" />
                        </span>
                    </button>
                    <p
                        v-show="errorMessage"
                        class="error-text pl-3 md:w-[70%] wrap-anywhere md:mb-0 mb-5"
                    >
                        Submit Failed: {{ errorMessage }}
                    </p>
                </div>
            </div>
        </form>
    </AnimatedContent>
</template>

<style scoped>
.contact-form {
    line-height: 1.3em;
    transition: border 0.5s;
}

.contact-form:has(input:not(:placeholder-shown)) {
    border-color: var(--color-dark-200);
}

.form-fields input,
.form-fields textarea {
    transition: border 0.3s;

    @media (pointer: fine) {
        cursor: none !important;
    }
}

.form-fields input:hover,
.form-fields textarea:hover {
    border-color: var(--color-dark-400);
}

.form-fields input:focus,
.form-fields textarea:focus {
    outline: none;
    border-color: var(--color-primary-300) !important;
}

.form-fields input:not(:placeholder-shown),
.form-fields textarea:not(:placeholder-shown) {
    border-color: var(--color-primary-200) !important;
}

.form-fields input::placeholder,
.form-fields textarea::placeholder {
    color: var(--color-dark-500);
}

.textarea-wrapper {
    position: relative;
    display: inline-block;
}

.textarea-wrapper textarea {
    resize: none;
}

.submit-button {
    transition: border-color 0.3s, color 0.3s, background-color 0.3s, text-shadow 0.3s;
}

.error-text {
    color: var(--color-xme-red-300);
}
</style>
