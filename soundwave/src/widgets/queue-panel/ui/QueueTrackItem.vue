
<script setup lang="ts">
import { computed } from 'vue'
import type { Track } from '@/entities/track/model/types.ts'
import { usePlayerStore } from '@/entities/player/model/player.store.ts'
import { formatTime } from '@/shared/lib/formatTime'
import PlaybackButton from '@/features/control-playback/ui/PlaybackButton.vue'

const props = defineProps<{
  track: Track
}>()

const playerStore = usePlayerStore()

const isActive = computed(
    () => playerStore.currentTrack?.id === props.track.id,
)
</script>

<template>
  <div
      :class="[
      'queue-track-item flex min-w-0 cursor-pointer items-center gap-3 rounded-lg px-1 py-1.5 transition-colors',
      { 'bg-muted': isActive },
    ]"
  >
    <div class="relative shrink-0 overflow-hidden rounded-lg">
      <img
          :src="props.track.cover"
          alt="track-cover"
          class="track-cover size-12 rounded-lg object-cover transition"
      />

      <div
          class="track-overlay absolute inset-0 flex items-center justify-center"
      >
        <PlaybackButton
            :track="props.track"
            size="sm"
            color="dark-transparent"
            class="hover:bg-transparent"
        />
      </div>
    </div>

    <div class="flex min-w-0 flex-1 flex-col gap-1">
      <h3 class="truncate text-[13px] font-medium leading-tight text-foreground">
        {{ props.track.title }}
      </h3>

      <span class="truncate text-xs leading-tight text-muted-foreground">
        {{ props.track.artist }}
      </span>
    </div>

    <span class="shrink-0 pl-2 text-xs tabular-nums text-muted-foreground">
      {{ formatTime(props.track.duration) }}
    </span>
  </div>
</template>

<style scoped>
.track-overlay {
  opacity: 0;
  pointer-events: none;
  transition: opacity 150ms ease;
}

.track-cover {
  transition: filter 150ms ease;
}

/* Hover */
.queue-track-item:hover .track-overlay,

  /* Active track */
.queue-track-item.bg-muted .track-overlay {
  opacity: 1;
  pointer-events: auto;
}

.queue-track-item:hover .track-cover,

.queue-track-item.bg-muted .track-cover {
  filter: brightness(0.5);
}

.queue-track-item:hover {
  background-color: var(--muted);
}
</style>
