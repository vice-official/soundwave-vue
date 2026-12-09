<script setup lang="ts">
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from '@/shared/ui/sidebar'

import {
  Home,
  Search,
  Music2,
  Radio,
  AudioLines,
} from 'lucide-vue-next'

const { toggleSidebar } = useSidebar()

const items = [
  { title: 'Home', icon: Home, to: '/' },
  { title: 'Search', icon: Search, to: '/search' },
  { title: 'My music', icon: Music2, to: '/my-music' },
  { title: 'Radio', icon: Radio, to: '/radio' },
]
</script>

<template>
  <Sidebar
      collapsible="icon"
      class="
      [--sidebar-width:14rem]
      [--sidebar-width-icon:3.25rem]
      bg-transparent
      [&_[data-sidebar=sidebar]]:border-r
      [&_[data-sidebar=sidebar]]:border-sidebar-border/70
      [&_[data-sidebar=sidebar]]:bg-sidebar/90
      [&_[data-sidebar=sidebar]]:backdrop-blur-xl
    "
  >
    <!-- Logo -->
    <SidebarHeader class="px-3 pt-5 pb-7">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
              tooltip="SoundWave"
              class="h-10 rounded-lg px-2.5 gap-2.5 hover:bg-sidebar-accent/70 transition-all duration-200"
              @click="toggleSidebar"
          >
            <AudioLines class="size-[21px] shrink-0 text-primary" />

            <span class="text-[17px] font-bold tracking-tight text-foreground">
              SoundWave
            </span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>

    <!-- Navigation -->
    <SidebarContent class="px-2.5">
      <SidebarGroup class="p-0">
        <SidebarGroupContent>
          <SidebarMenu class="gap-1">
            <SidebarMenuItem
                v-for="item in items"
                :key="item.title"
            >
              <RouterLink
                  :to="item.to"
                  custom
                  v-slot="{ href, navigate, isExactActive }"
              >
                <SidebarMenuButton
                    as-child
                    :is-active="isExactActive"
                    :tooltip="item.title"
                    class="
                    h-[38px] rounded-lg px-2.5 gap-2.5
                    text-[14px] font-medium
                    transition-all duration-200
                    hover:bg-sidebar-accent/60
                    data-[active=true]:bg-sidebar-accent
                    data-[active=true]:text-sidebar-accent-foreground
                    data-[active=true]:font-semibold
                    data-[active=true]:shadow-sm
                  "
                >
                  <a
                      :href="href"
                      @click="navigate"
                  >
                    <component
                        :is="item.icon"
                        :class="[
                        'size-[17px] shrink-0 transition-colors duration-200',
                        isExactActive
                          ? 'text-primary'
                          : 'text-sidebar-foreground'
                      ]"
                    />

                    <span
                        :class="[
                        'transition-colors duration-200',
                        isExactActive
                          ? 'text-primary'
                          : 'text-sidebar-foreground'
                      ]"
                    >
                      {{ item.title }}
                    </span>
                  </a>
                </SidebarMenuButton>
              </RouterLink>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</template>
