import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import Home from './pages/Home.vue'
import Reclarify from './pages/Reclarify.vue'
import ColorDelta from './pages/ColorDelta.vue'
import BlogIndex from './pages/blog/BlogIndex.vue'
import BlogPost from './pages/blog/BlogPost.vue'

// Pixel font shipped with the component library.
import '@pixelium/web-vue/dist/font.css'
import './styles.css'
import './style-md.css'
import './style-blog.css'

const router = createRouter({
	history: createWebHashHistory(import.meta.env.BASE_URL),
	// Match route paths case-insensitively across the whole site.
	sensitive: false,
	routes: [
		// `/Home` (hash) resolves to the same homepage as `/`.
		{
			path: '/',
			alias: ['/Home'],
			name: 'home',
			component: Home,
			meta: { title: 'SweeTIE.com', accent: '#00a891' }
		},
		{
			path: '/Reclarify',
			name: 'reclarify',
			component: Reclarify,
			meta: { title: 'Reclarify · SweeTIE.com', accent: '#3b7ddd' }
		},
		{
			path: '/Color-Delta',
			name: 'color-delta',
			component: ColorDelta,
			meta: { title: 'Color Delta · SweeTIE.com', accent: '#c92a63' }
		},
		{
			path: '/Blogs',
			name: 'blog',
			component: BlogIndex,
			meta: { title: 'Blogs · SweeTIE.com', accent: '#00a891' }
		},
		{
			path: '/Blogs/:slug',
			name: 'blog-post',
			component: BlogPost,
			meta: { title: 'Blogs · SweeTIE.com', accent: '#00a891' }
		},
		// Old /Blog URLs redirect to the new /Blogs paths.
		{ path: '/Blog', redirect: '/Blogs' },
		{ path: '/Blog/:slug', redirect: (to) => `/Blogs/${String(to.params.slug)}` },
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
