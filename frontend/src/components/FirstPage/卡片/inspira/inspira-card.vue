<script setup lang="ts">

import CardContainer from "@/components/FirstPage/卡片/inspira/CardContainer.vue";
import CardBody from "@/components/FirstPage/卡片/inspira/CardBody.vue";
import CardItem from "@/components/FirstPage/卡片/inspira/CardItem.vue";

const props = defineProps({
  title: String,
  description: String,
  image: String,
  link: String,
  linkText: String,
  buttonText: String,
  width: {
    type: String,
    default: '700px'
  }
})

</script>


<template>
    <CardContainer>
      <CardBody :style="{ width: props.width }"
          class="group/card relative size-auto rounded-xl border border-black/[0.1] bg-gray-50 p-6 sm:w-[30rem] dark:border-white/[0.2] dark:bg-black dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1]"
      >
        <CardItem
            :translate-z="50"
            class="text-xl font-bold text-neutral-600 dark:text-white"
        >
          {{props.title}}
        </CardItem>
        <CardItem
            as="p"
            translate-z="60"
            class="mt-2 max-w-sm text-sm text-neutral-500 dark:text-neutral-300"
        >
          {{props.description}}
        </CardItem>
        <CardItem
            :translate-z="100"
            class="mt-4 w-full"
        >
          <img
              :src="props.image"
              height="1000"
              width="1000"
              class="h-60 w-full rounded-xl object-cover group-hover/card:shadow-xl"
              alt="thumbnail"
          />
        </CardItem>
        <div class="mt-20 flex items-center justify-between">
          <CardItem
              :translate-z="20"
              as="a"
              :herf="props.link"
              target="__blank"
              class="rounded-xl px-4 py-2 text-xs font-normal dark:text-white"
          >
            {{props.linkText}}
          </CardItem>
          <CardItem
              :translate-z="20"
              as="button"
              class="rounded-xl bg-black px-4 py-2 text-xs font-bold text-white dark:bg-white dark:text-black"
          >
            {{props.buttonText}}
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
</template>