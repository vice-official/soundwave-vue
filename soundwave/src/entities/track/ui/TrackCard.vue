<script setup lang="ts">
import type { Track } from "../model/types.ts"
import PlaybackButton from "@/features/control-playback/ui/PlaybackButton.vue"
const props = defineProps<{
  track: Track
}>();
</script>

<template>
  <div class="group flex w-full max-w-[190px] flex-col gap-2 rounded-xl p-3 transition-colors hover:bg-accent/50">
    <div class="relative aspect-square w-full overflow-hidden rounded-lg">
      <img
          :src="track.cover"
          :alt="`${track.title} — ${track.artist}`"
          class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
      />

      <PlaybackButton
          :tracks="[track]"
          size="md"
          color="light"
          class="absolute bottom-3 right-3 scale-90 opacity-0 shadow-xl transition-all duration-200 group-hover:scale-100 group-hover:opacity-100"
      />
    </div>

    <div class="flex min-w-0 flex-col gap-1">
    <span class="truncate text-sm font-semibold text-foreground">
      {{ track.title }}
    </span>
      <p class="truncate text-xs text-muted-foreground">
        {{ track.artist }}
      </p>
    </div>
  </div>
</template>