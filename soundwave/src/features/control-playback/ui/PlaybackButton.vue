
<script setup lang="ts">
import { Button } from '@/shared/ui/button/index'
import { Pause, Play } from '@lucide/vue'
import { usePlayerStore } from '@/entities/player/model/player.store'
import type { Track } from '@/entities/track/model/types'
import {
  sizeClasses,
  iconSizeClasses,
  colorClasses,
} from '@/features/control-playback/ui/playback-button.variants'
import type {
  ButtonColor,
  ButtonSize,
} from '@/features/control-playback/ui/playback-button.variants'

const playerStore = usePlayerStore()

const props = withDefaults(
    defineProps<{
      tracks: Track[]
      size?: ButtonSize
      color?: ButtonColor
    }>(),
    {
      size: 'md',
      color: 'dark',
    },
)

const isCurrentQueue = () => {
  const currentQueue = playerStore.queue

  return (
      currentQueue.length === props.tracks.length &&
      currentQueue.every((track, index) => track.id === props.tracks[index].id)
  )
}

const isActive = () => {
  return (
      isCurrentQueue() &&
      playerStore.isPlaying
  )
}

const handlePlayback = () => {
  if (!props.tracks.length) return

  if (isCurrentQueue()) {
    playerStore.togglePlay()
  } else {
    playerStore.playQueue(props.tracks)
  }
}
</script>

<template>
  <Button
      variant="default"
      size="icon"
      :class="[
      sizeClasses[props.size],
      colorClasses[props.color],
      'rounded-full shadow-sm cursor-pointer',
    ]"
      aria-label="Воспроизвести или поставить на паузу"
      @click="handlePlayback"
  >
    <Pause
        v-if="isActive()"
        :class="iconSizeClasses[props.size]"
        fill="currentColor"
        stroke-width="0"
    />
    <Play
        v-else
        :class="iconSizeClasses[props.size]"
        fill="currentColor"
        stroke-width="0"
    />
  </Button>
</template>
