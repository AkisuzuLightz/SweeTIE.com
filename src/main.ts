import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import Home from './pages/Home.vue'
import Reclarify from './pages/Reclarify.vue'
import ColorDelta from './pages/ColorDelta.vue'

// Pixel font shipped with the component library.
import '../../pixelium-design-0.2.3-alpha/packages/web-vue/lib/share/style/font.css'
import './styles.css'

const router = createRouter({
	history: createWebHashHistory(import.meta.env.BASE_URL),
	routes: [
		// `/home` (hash) resolves to the same homepage as `/`.
		{
			path: '/',
			alias: ['/home'],
			name: 'home',
			component: Home,
			meta: { title: 'SweeTIE.com', accent: '#00a891' }
		},
		{
			path: '/reclarify',
			name: 'reclarify',
			component: Reclarify,
			meta: { title: 'Reclarify · SweeTIE.com', accent: '#3b7ddd' }
		},
		{
			path: '/color-delta',
			name: 'color-delta',
			component: ColorDelta,
			meta: { title: 'Color Delta · SweeTIE.com', accent: '#c92a63' }
		},
		// Unknown paths fall back to the homepage.
		{ path: '/:pathMatch(.*)*', redirect: '/' }
	],
	// Scroll-to-top is handled by App.vue's page <Transition> (onBeforeLeave),
	// so the outgoing page scrolls while it pops out.
	scrollBehavior() {
		return false
	}
})

// Per-route theme: push the page accent onto <html> so the shared NavBar
// (rendered in the App shell, outside any page) picks up the same accent.
router.afterEach((to) => {
	const title = (to.meta.title as string) || 'SweeTIE.com'
	document.title = title
	const accent = (to.meta.accent as string) || ''
	const root = document.documentElement
	if (accent) root.style.setProperty('--page-accent', accent)
	else root.style.removeProperty('--page-accent')
})

createApp(App).use(router).mount('#app')
