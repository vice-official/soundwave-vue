
<script setup lang="ts">
import HeroCard from '@/widgets/hero-card/ui/HeroCard.vue'
import TrackCard from '@/entities/track/ui/TrackCard.vue'
import { mockTracks } from '@/entities/track/api/mock-tracks.ts'
</script>

<template>
  <main class="mx-auto flex w-full max-w-[1600px] flex-col gap-10 px-5 pb-8 sm:px-7 lg:px-8">

    <!-- Header -->
    <header>
      <h1 class="text-3xl font-bold tracking-tight text-foreground">
        Главная
      </h1>
      <p class="mt-1 text-sm text-muted-foreground">
        Музыка для твоего настроения
      </p>
    </header>

    <!-- Hero -->
    <section class="w-full">
      <HeroCard />
    </section>

    <!-- Recently Played -->
    <section class="min-w-0">
      <div class="mb-5 flex items-center justify-between">
        <h2 class="text-xl font-semibold tracking-tight">
          Вы недавно слушали
        </h2>

        <button
            class="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Подробнее
        </button>
      </div>

      <div class="flex gap-4 overflow-x-auto pb-3">
        <TrackCard
            v-for="track in mockTracks.slice(0, 8)"
            :key="track.id"
            :track="track"
            class="w-[170px] shrink-0"
        />
      </div>
    </section>

    <!-- Popular -->
    <section class="min-w-0">
      <div class="mb-5 flex items-center justify-between">
        <h2 class="text-xl font-semibold tracking-tight">
          Популярное
        </h2>

        <button
            class="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Подробнее
        </button>
      </div>

      <div class="flex gap-4 overflow-x-auto pb-3">
        <div
            v-for="item in 6"
            :key="item"
            class="aspect-square w-[170px] shrink-0 rounded-xl bg-muted/50"
        />
      </div>
    </section>

    <!-- Recommendations -->
    <section class="min-w-0">
      <div class="mb-5 flex items-center justify-between">
        <h2 class="text-xl font-semibold tracking-tight">
          Рекомендации
        </h2>

        <button
            class="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Подробнее
        </button>
      </div>

      <div class="flex gap-4 overflow-x-auto pb-3">
        <div
            v-for="item in 5"
            :key="item"
            class="aspect-square w-[170px] shrink-0 rounded-xl bg-muted/50"
        />
      </div>
    </section>

  </main>
</template>
