
<script setup lang="ts">
import { usePlayerStore } from "@/entities/player/model/player.store.ts";
import { Slider } from "@/shared/ui/slider";
import { computed } from "vue";
import {formatTime} from "@/shared/lib/formatTime.ts";

const playerStore = usePlayerStore();

const currentTime = computed({
  get() {
    return [playerStore.currentTime];
  },
  set(time: number[]) {
    playerStore.currentTime = time[0];
  }
})
</script>

<template>
  <div class="flex w-full flex-col gap-2">
    <Slider
        :max="playerStore.currentTrack?.duration ?? 0"
        :min="0"
        :step="1"
        class="w-full cursor-pointer"
        v-model="currentTime"
    />

    <div class="flex items-center justify-between text-[11px] tabular-nums text-muted-foreground">
      <span>{{ formatTime(playerStore.currentTime) }}</span>
      <span>{{ formatTime(playerStore.currentTrack?.duration) ?? 0 }}</span>
    </div>
  </div>
</template>
