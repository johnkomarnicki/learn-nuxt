<script setup>
const { modules } = useCourseModules();

const previewModal = ref(false);
const selectedLesson = ref();
function setPreviewModal(lesson) {
  selectedLesson.value = lesson;
  previewModal.value = true;
}
</script>

<template>
  <LazyUModal
    v-model="previewModal"
    :ui="{
      base: 'font-Exo',
      width: 'sm:max-w-[1000px]',
    }"
  >
    <div class="p-10">
      <div class="flex items-center mb-8">
        <h2 class="text-2xl">{{ selectedLesson.title }}</h2>
        <button
          type="button"
          aria-label="Close preview"
          class="ml-auto hover:opacity-75 duration-300"
          @click="previewModal = false"
        >
          <UIcon name="heroicons:x-circle-16-solid" class="h-8 w-8 block" />
        </button>
      </div>
      <div
        class="flex flex-col p-6 items-center relative w-full pb-[56.25%] h-0"
      >
        <iframe
          class="absolute top-0 left-0 w-full h-full shadow rounded-lg"
          :src="`${selectedLesson.preview}?badge=0&autopause=0&player_id=0&app_id=58479`"
          :title="selectedLesson.title"
          frameborder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowfullscreen
        >
        </iframe>
      </div>
    </div>
  </LazyUModal>
  <UAccordion
    :items="modules"
    :ui="{
      item: {
        padding: 'p-0',
      },
    }"
  >
    <template #default="{ item, index, open }">
      <UButton
        size="xl"
        :ui="{
          size: {
            xl: 'text-xl',
          },
          padding: {
            xl: 'py-5 px-5',
          },
        }"
        color="gray"
        class="rounded-none"
      >
        <div class="flex items-center gap-2">
          <span>{{ item.label }}</span>
          <UBadge color="yellow" v-if="item.badge" :label="item.badge" />
        </div>

        <template #trailing>
          <div class="flex gap-4 ml-auto items-center">
            <div class="text-sm ml-auto">
              {{ item.lectures }} lessons • {{ item.duration }}
            </div>
            <UIcon
              name="i-heroicons-chevron-right-20-solid"
              class="w-7 h-7 ms-auto transform transition-transform duration-200"
              :class="[open && 'rotate-90']"
            />
          </div>
        </template>
      </UButton>
    </template>
    <template #item="{ item }">
      <div class="px-5 py-3.5 bg-gray-700/50 flex gap-3 flex-col">
        <div
          class="flex"
          v-for="lesson in item.lessons"
          :key="lesson.title"
        >
          <span class="text-white flex items-center gap-3 text-lg">
            <UIcon name="heroicons:video-camera"></UIcon>
            <span>{{ lesson.title }}</span>
          </span>
          <div v-if="lesson.preview" class="ml-auto">
            <UButton
              @click="setPreviewModal(lesson)"
              size="xs"
              label="Preview"
            />
          </div>
        </div>
      </div>
    </template>
  </UAccordion>
</template>

<style scoped></style>
