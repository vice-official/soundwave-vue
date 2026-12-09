<script setup lang="ts">
import { Avatar, AvatarImage, AvatarFallback } from '@/shared/ui/avatar'
import { Button } from '@/shared/ui/button'
import avatar from '@/assets/avatar.jpg'
import { SlidersHorizontal } from 'lucide-vue-next'
</script>

<template>
  <header
      class="flex items-center justify-between gap-4 px-6 sm:px-8"
  >
    <p class="text-sm font-medium text-muted-foreground">
      Доброе утро, Андрей
    </p>

    <div class="flex shrink-0 items-center gap-2">
      <Button
          variant="outline"
          size="icon"
          class="size-8 rounded-full text-muted-foreground hover:text-foreground"
      >
        <SlidersHorizontal class="size-3" />
      </Button>

      <Avatar class="size-8">
        <AvatarImage :src="avatar" alt="Avatar" />
        <AvatarFallback>VC</AvatarFallback>
      </Avatar>
    </div>
  </header>
</template>