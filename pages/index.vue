<script setup>
const siteUrl = "https://www.learnnuxt.dev/";
const title = "Learn Nuxt: Build Modern Applications With Nuxt & Supabase";
const description =
  "A premium project-based course that will teach you how to build full-stack applications using Nuxt and Supabase.";
const image = `${siteUrl}nuxt-course-thumbnail.png`;

const pricing = usePricing();
const { totalLessons, totalMinutes } = useCourseModules();

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: "website",
  ogSiteName: "Learn Nuxt",
  ogImage: image,
  ogImageAlt: "Build Modern Applications With Nuxt course",
  ogImageWidth: 2559,
  ogImageHeight: 1318,
  ogUrl: siteUrl,
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: image,
  twitterCard: "summary_large_image",
  themeColor: "#0f172a",
});

useHead({
  link: [{ rel: "canonical", href: siteUrl }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: computed(() =>
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Course",
          name: "Build Modern Applications With Nuxt",
          description,
          url: siteUrl,
          image,
          inLanguage: "en",
          numberOfLessons: totalLessons,
          provider: {
            "@type": "Person",
            name: "John Komarnicki",
            url: "https://www.youtube.com/channel/UCr0D7PVNOHqB3Td7lVl_LKw",
          },
          offers: {
            "@type": "Offer",
            category: "Paid",
            price: pricing.value.price,
            priceCurrency: pricing.value.currency,
            url: pricing.value.checkoutUrl,
            availability: "https://schema.org/InStock",
          },
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Online",
            courseWorkload: `PT${Math.floor(totalMinutes / 60)}H${totalMinutes % 60}M`,
          },
        })
      ),
    },
  ],
});
</script>

<template>
  <CourseHero />
  <main class="py-16 bg-gradient-to-b from-gray-900/50 to-gray-700/50">
    <div class="container max-w-screen-md divide-y-2 divide-white/35">
      <CourseDetail />
      <CourseCurriculum />
      <CoursePurchase />
    </div>
  </main>
</template>
