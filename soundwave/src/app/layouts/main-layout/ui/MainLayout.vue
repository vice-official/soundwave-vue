<script setup lang="ts">
import { onMounted } from 'vue';

import AppHeader from '@/widgets/app-header/ui/AppHeader.vue';
import AppSidebar from '@/widgets/app-sidebar/ui/AppSidebar.vue';
import QueuePanel from '@/widgets/queue-panel/ui/QueuePanel.vue';
import PlayerPanel from '@/widgets/player-panel/ui/PlayerPanel.vue';
import { SidebarProvider } from '@/shared/ui/sidebar';

import { usePlayerStore } from '@/entities/player/model/player.store';
import { mockTracks } from '@/entities/track/api/mock-tracks';

const playerStore = usePlayerStore();

onMounted(() => {
  playerStore.playQueue(mockTracks);
});

async function getPosts() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts')
    if (!response.ok) {
      throw new Error('Http Error' + response.status);
    }
    const data = await response.json
    console.log(data)
  } catch (error){
    console.log(error.message)
  }
}

getPosts();
</script>

<template>
  <SidebarProvider class="min-h-screen w-full">
    <div class="flex min-h-screen w-full bg-background text-foreground">
      <AppSidebar />

      <div
          class="flex min-w-0 flex-1 flex-col gap-6 overflow-hidden px-6 py-6 pb-28"
      >
        <AppHeader />

        <main class="min-w-0 flex-1">
          <RouterView />
        </main>
      </div>

      <aside
          class="sticky top-0 flex h-screen w-[280px] shrink-0 flex-col border-l border-border bg-card"
      >
        <div class="min-h-0 flex-1 overflow-y-auto">
          <QueuePanel />
        </div>
      </aside>
    </div>
  </SidebarProvider>
</template>