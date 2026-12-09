
<script setup lang="ts">
import NowPlaying from "./NowPlaying.vue";
import PlayerControls from "./PlayerControls.vue";
import TrackProgress from "./TrackProgress.vue";
</script>

<template>
  <section class="flex flex-col gap-5 border-b border-border p-4">
    <NowPlaying />
    <TrackProgress />
    <PlayerControls />
  </section>
</template>
