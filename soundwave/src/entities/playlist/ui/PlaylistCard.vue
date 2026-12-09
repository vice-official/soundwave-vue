<script setup lang="ts">
import type { Playlist } from "../model/types.ts"
import PlaybackButton from "@/features/control-playback/ui/PlaybackButton.vue"
const props = defineProps<{
  playlist: Playlist
}>();
</script>

<template>
  <div class="group flex w-full max-w-[190px] flex-col gap-2 rounded-xl p-3 transition-colors hover:bg-accent/50">
    <div class="relative aspect-square w-full overflow-hidden rounded-lg">
      <img
          :src="playlist.cover"
          :alt="`${playlist.title}`"
          class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
      />

      <PlaybackButton
          :tracks="playlist.tracks"
          size="md"
          color="light"
          class="absolute bottom-3 right-3 scale-90 opacity-0 shadow-xl transition-all duration-200 group-hover:scale-100 group-hover:opacity-100"
      />
    </div>

    <div class="flex min-w-0 flex-col gap-1">
    <span class="truncate text-sm font-semibold text-foreground">
      {{ playlist.title }}
    </span>
      <p class="truncate text-xs text-muted-foreground">
        {{ playlist.description }}
      </p>
    </div>
  </div>
</template>