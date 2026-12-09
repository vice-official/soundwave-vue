import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { VueQueryPlugin } from '@tanstack/vue-query'

import App from './app/App.vue'
import './app/styles/style.css'

import { router } from '@/app/providers/router'
import { queryClient } from '@/app/providers/query'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.use(VueQueryPlugin, {
    queryClient,
})

app.mount('#app')