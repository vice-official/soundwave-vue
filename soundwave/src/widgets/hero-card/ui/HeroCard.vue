
<script setup lang="ts">
import PlaybackButton from '@/features/control-playback/ui/PlaybackButton.vue'
import { Vibrant } from 'node-vibrant/browser'
import { ref } from 'vue'
import { mockTracks } from '@/entities/track/api/mock-tracks'

const tracks = mockTracks
const randomIndex = Math.floor(Math.random() * tracks.length)
const heroTrack = tracks[randomIndex]

const bgColor = ref('#202832')

async function getPalette() {
  try {
    const palette = await Vibrant.from(`${heroTrack.cover}`).getPalette()
    bgColor.value = palette.DarkMuted?.hex ?? '#202832';
  } catch {
    bgColor.value = '#202832';
  }
}

getPalette()
</script>

<template>
  <div
      v-if="heroTrack"
      class="group relative isolate flex min-h-[280px] w-full max-w-[800px] items-center overflow-hidden rounded-2xl bg-card sm:min-h-[320px]"
      :style="{ backgroundColor: bgColor }"
  >
    <div
        class="absolute inset-0 bg-gradient-to-r from-black/25 via-black/10 to-transparent"
    />

    <div
        class="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent"
    />

    <div
        class="relative z-10 flex w-full items-center justify-between gap-6 p-6 sm:gap-10 sm:p-8"
    >
      <div class="flex min-w-0 flex-1 flex-col items-start gap-3">
        <span
            class="text-xs font-semibold uppercase tracking-[0.18em] text-white/70"
        >
          В центре внимания
        </span>

        <div class="flex min-w-0 flex-col gap-1">
          <h2
              class="line-clamp-2 text-2xl font-bold leading-tight text-white sm:text-3xl"
          >
            {{ heroTrack.title }}
          </h2>

          <p class="truncate text-sm font-medium text-white/70 sm:text-base">
            {{ heroTrack.artist }}
          </p>
        </div>

        <PlaybackButton
            :track="heroTrack"
            size="lg"
            color="light"
            class="mt-2 shrink-0 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div
          class="relative aspect-square w-[38%] max-w-[220px] shrink-0 overflow-hidden rounded-xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]"
      >
        <img
            :src="heroTrack.cover"
            :alt="`${heroTrack.title} — ${heroTrack.artist}`"
            class="size-full object-contain"
        />
      </div>
    </div>
  </div>
</template>
