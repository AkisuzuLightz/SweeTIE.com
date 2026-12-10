import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import Home from './pages/Home.vue'
import Reclarify from './pages/Reclarify.vue'

// Pixel font shipped with the component library.
import '../../pixelium-design-0.2.3-alpha/packages/web-vue/lib/share/style/font.css'
import './styles.css'

const router = createRouter({
	history: createWebHashHistory(import.meta.env.BASE_URL),
	routes: [
		// `/home` (hash) resolves to the same homepage as `/`.
		{ path: '/', alias: ['/home'], name: 'home', component: Home, meta: { title: 'SweeTIE.com' } },
		{ path: '/reclarify', name: 'reclarify', component: Reclarify, meta: { title: 'Reclarify · SweeTIE.com' } },
		// Unknown paths fall back to the homepage.
		{ path: '/:pathMatch(.*)*', redirect: '/' }
	],
	scrollBehavior() {
		return { top: 0 }
	}
})

router.afterEach((to) => {
	const title = (to.meta.title as string) || 'SweeTIE.com'
	document.title = title
})

createApp(App).use(router).mount('#app')
