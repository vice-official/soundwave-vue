
<script setup lang="ts">
import { Button } from "@/shared/ui/button";
import { usePlayerStore } from "@/entities/player/model/player.store.ts";
import {
  // Play,
  // Pause,
  SkipForward,
  SkipBack,
  Repeat,
  Shuffle,
} from "@lucide/vue";
import PlaybackButton from "@/features/control-playback/ui/PlaybackButton.vue";
const playerStore = usePlayerStore();
</script>

<template>
  <div class="flex w-full items-center justify-between gap-1">
    <Button
        variant="ghost"
        size="icon"
        class="size-8 text-muted-foreground hover:text-primary"
        aria-label="Перемешать"
    >
      <Shuffle class="size-4" />
    </Button>

    <Button
        variant="ghost"
        size="icon"
        class="size-8 text-foreground hover:text-primary"
        aria-label="Предыдущий трек"
        @click="playerStore.previousTrack()"
    >
      <SkipBack class="size-4" fill="currentcolor" strokeWidth="3"/>
    </Button>

    <PlaybackButton
        v-if="playerStore.currentTrack"
        :track="playerStore.currentTrack"
        color="dark"
        size="md"
    />

    <Button
        variant="ghost"
        size="icon"
        class="size-8 text-foreground hover:text-primary"
        aria-label="Следующий трек"
        @click="playerStore.nextTrack()"
    >
      <SkipForward class="size-4" fill="currentcolor" strokeWidth="3"/>
    </Button>

    <Button
        variant="ghost"
        size="icon"
        class="size-8 text-muted-foreground hover:text-primary"
        aria-label="Повтор"
    >
      <Repeat class="size-4" />
    </Button>
  </div>
</template>
