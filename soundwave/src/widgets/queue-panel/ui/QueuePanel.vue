<script setup lang="ts">
import PlayerPanel from '../../player-panel/ui/PlayerPanel.vue'
import QueueTrackList from '@/widgets/queue-panel/ui/QueueTrackList.vue'
</script>

<template>
  <div class="flex h-full min-h-0 flex-col gap-6">
    <div class="shrink-0">
      <PlayerPanel />
    </div>

    <div class="flex min-h-0 flex-1 flex-col overflow-hidden pl-3">
      <div class="mb-3 flex items-center justify-between">
        <p class="text-sm font-semibold text-foreground">
          Далее
        </p>
      </div>

      <QueueTrackList />
    </div>
  </div>
</template>