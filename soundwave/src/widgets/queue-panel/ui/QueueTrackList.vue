<script setup lang="ts">
import QueueTrackItem from './QueueTrackItem.vue'
import { mockTracks } from '@/entities/track/api/mock-tracks'
import type { Track } from '@/entities/track/model/types.ts'

const tracks: Track[] = mockTracks
</script>

<template>
  <div class="min-h-0 flex-1 overflow-x-hidden overflow-y-auto pr-2">
    <ul class="m-0 flex list-none flex-col gap-2.5 p-0">
      <li
          v-for="track in tracks"
          :key="track.id"
          class="min-w-0"
      >
        <QueueTrackItem :track="track" />
      </li>
    </ul>
  </div>
</template>