import { createRouter, createWebHistory } from 'vue-router'

import MainLayout from '@/app/layouts/main-layout/ui/MainLayout.vue'

import HomePage from '@/pages/home/ui/HomePage.vue'
import SearchPage from '@/pages/search-page/ui/SearchPage.vue'
import MyMusicPage from "@/pages/my-music-page/ui/MyMusicPage.vue"
import RadioPage from "@/pages/radio-page/ui/RadioPage.vue"
import NotFoundPage from '@/pages/not-found-page/ui/NotFoundPage.vue'

export const router = createRouter({
    history: createWebHistory(),

    routes: [
        {
            path: '/',
            component: MainLayout,

            children: [
                {
                    path: '',
                    name: 'home',
                    component: HomePage,
                },
                {
                    path: 'search',
                    name: 'search',
                    component: SearchPage,
                },
                {
                    path: 'my-music',
                    name: 'my-music',
                    component: MyMusicPage,
                },
                {
                    path: 'radio',
                    name: 'radio',
                    component: RadioPage,
                },

            ],
        },

        {
            path: '/:pathMatch(.*)*',
            name: 'notfound',
            component: NotFoundPage,
        },
    ],
})