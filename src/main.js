import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import './style.css'
import App from './App.vue'

// Importar componentes
import Starlink from './components/Starlink.vue'
import Launches from './components/Launches.vue'
import Rockets from './components/Rockets.vue'

// Configurar rutas
const routes = [
  { path: '/', redirect: '/starlink' },
  { path: '/starlink', component: Starlink, name: 'Starlink' },
  { path: '/launches', component: Launches, name: 'Launches' },
  { path: '/rockets', component: Rockets, name: 'Rockets' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')