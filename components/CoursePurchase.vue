<script setup lang="ts">
const { totalLessons, totalHoursLabel } = useCourseModules();
const pricing = usePricing();
</script>

<template>
  <section id="purchase" class="container py-16">
    <div class="flex flex-col items-center">
      <UBadge
        v-if="pricing.onSale"
        :label="`${pricing.saleName}: ${pricing.discountPercent}% Off`"
        size="lg"
        class="mb-6 shadow-md"
      />
      <p class="flex flex-row items-center gap-2 text-5xl mb-4 font-bold">
        <span v-if="pricing.onSale" class="line-through text-3xl -rotate-6">
          {{ pricing.formattedRegularPrice }}
        </span>
        {{ pricing.formattedPrice }}
      </p>
      <h2 class="text-4xl mb-2 text-primary font-semibold text-center">
        Start Building With Nuxt
      </h2>
      <p class="text-center text-wrap-balance">
        <template v-if="pricing.onSale">
          For a limited time, get the full course for
          <span class="font-semibold">{{ pricing.discountPercent }}% off</span>.
        </template>
        <template v-else>
          One payment for the full course and every future update.
        </template>
      </p>
      <hr
        class="my-5 w-20 border-primary border-2 items-center justify-center"
      />
      <div class="mb-8">
        <p class="text-center mb-4">The course includes:</p>
        <ul class="list-disc list-inside">
          <li>{{ totalLessons }} lessons</li>
          <li>{{ totalHoursLabel }} of content</li>
          <li>Future course content & updates</li>
          <li>Private Discord Server</li>
        </ul>
      </div>
      <UButton
        :to="pricing.checkoutUrl"
        target="_blank"
        size="xl"
        :label="`Purchase now for ${pricing.formattedPrice}`"
      />
      <p class="mt-12">
        Already purchased?
        <ULink
          class="font-bold"
          target="_blank"
          to="https://sso.teachable.com/secure/1251673/identity/login"
        >
          Login here
        </ULink>
      </p>
    </div>
  </section>
</template>
