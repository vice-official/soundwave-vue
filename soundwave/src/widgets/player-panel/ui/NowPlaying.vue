<script setup lang="ts">
import { usePlayerStore } from "@/entities/player/model/player.store.ts";
import { Heart } from "@lucide/vue";

const playerStore = usePlayerStore();
</script>

<template>
  <div class="flex min-w-0 items-center gap-3">
    <img
        v-if="playerStore.currentTrack"
        :src="playerStore.currentTrack.cover"
        :alt="playerStore.currentTrack.title"
        class="size-16 shrink-0 rounded-xl object-cover shadow-sm"
    />

    <div class="flex min-w-0 flex-1 flex-col gap-1">
      <p class="text-xs font-medium text-muted-foreground">
        Сейчас играет
      </p>

      <h2 class="truncate text-sm font-semibold text-foreground">
        {{ playerStore.currentTrack?.title ?? "Ничего не играет" }}
      </h2>

      <p class="truncate text-xs text-muted-foreground">
        {{ playerStore.currentTrack?.artist ?? "Выберите трек" }}
      </p>
    </div>

    <button
        class="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        aria-label="Добавить в избранное"
    >
      <Heart class="size-4" />
    </button>
  </div>
</template>
