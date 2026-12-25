<template>
	<header class="nav">
		<a class="brand-title" href="#/">SweeTIE.com</a>

		<nav class="nav-links" aria-label="主导航">
			<RouterLink class="nav-link" to="/">
				<span class="nav-ico" v-html="icons.home" aria-hidden="true"></span>
				<span class="nav-label">Home</span>
			</RouterLink>

			<div
				class="nav-group"
				:class="{ 'is-open': dropdownOpen === 'projects' }"
				@mouseenter="dropdownOpen = 'projects'"
				@mouseleave="dropdownOpen = null"
			>
				<button
					class="nav-link nav-trigger"
					:class="{ 'is-active': isProjectsActive }"
					type="button"
					aria-haspopup="true"
					:aria-expanded="dropdownOpen === 'projects'"
					@click="toggleDropdown('projects')"
				>
					<span class="nav-ico" v-html="icons.projects" aria-hidden="true"></span>
					<span class="nav-label">Projects</span>
				</button>
				<div class="nav-dropdown" role="menu">
					<RouterLink class="nav-menu-link" to="/Reclarify" role="menuitem" @click="closeMenus">
						<span class="nav-ico" v-html="icons.reclarify" aria-hidden="true"></span>
						Reclarify
					</RouterLink>
					<RouterLink class="nav-menu-link" to="/Color-Delta" role="menuitem" @click="closeMenus">
						<span class="nav-ico" v-html="icons.colorDelta" aria-hidden="true"></span>
						Color Delta
					</RouterLink>
				</div>
			</div>

			<RouterLink class="nav-link" :class="{ 'is-active': isBlogsActive }" to="/Blogs">
				<span class="nav-ico" v-html="icons.blog" aria-hidden="true"></span>
				<span class="nav-label">Blogs</span>
			</RouterLink>

			<div
				class="nav-group"
				:class="{ 'is-open': dropdownOpen === 'more' }"
				@mouseenter="dropdownOpen = 'more'"
				@mouseleave="dropdownOpen = null"
			>
				<button
					class="nav-link nav-trigger"
					:class="{ 'is-active': isMoreActive }"
					type="button"
					aria-haspopup="true"
					:aria-expanded="dropdownOpen === 'more'"
					@click="toggleDropdown('more')"
				>
					<span class="nav-ico" v-html="icons.more" aria-hidden="true"></span>
					<span class="nav-label">More</span>
				</button>
				<div class="nav-dropdown" role="menu">
					<a class="nav-menu-link" href="https://shika-works.github.io/pixelium-design/" target="_blank" rel="noopener" role="menuitem">
						<span class="nav-ico nav-ico-pixelium" :style="{ maskImage: `url(${pixeliumIcon})`, WebkitMaskImage: `url(${pixeliumIcon})` }" aria-hidden="true"></span>
						Pixelium
						<span class="nav-ext" aria-hidden="true">↗</span>
					</a>
					<a class="nav-menu-link" href="https://github.com/AkisuzuLightz" target="_blank" rel="noopener" role="menuitem">
						<span class="nav-ico" v-html="icons.github" aria-hidden="true"></span>
						GitHub
						<span class="nav-ext" aria-hidden="true">↗</span>
					</a>
					<RouterLink class="nav-menu-link" :to="{ path: '/', hash: '#about' }" role="menuitem" @click="closeMenus">
						<span class="nav-ico" v-html="icons.about" aria-hidden="true"></span>
						About
					</RouterLink>
				</div>
			</div>

			<span class="nav-line" aria-hidden="true"></span>
			<button class="theme-toggle" type="button" :aria-label="`切换到${targetThemeLabel}模式`" @click="toggle">
				<span class="nav-ico" v-html="targetThemeLabel === 'Dark' ? icons.moon : icons.sun" aria-hidden="true"></span>
				<span class="nav-label">{{ targetThemeLabel }}</span>
			</button>
		</nav>

		<button
			class="nav-toggle"
			type="button"
			:aria-expanded="menuOpen"
			aria-label="打开菜单"
			@click="toggleMenu"
			@mouseenter="hoverMenuEnter"
			@mouseleave="hoverMenuLeave"
		>
			<span></span>
			<span></span>
			<span></span>
		</button>

		<div v-if="menuVisible" class="nav-menu" @mouseenter="hoverMenuEnter" @mouseleave="hoverMenuLeave">
			<RouterLink class="nav-menu-link" to="/" @click="closeMenus">
				<span class="nav-ico" v-html="icons.home" aria-hidden="true"></span>
				Home
			</RouterLink>

			<div class="nav-menu-group">
				<button
					class="nav-menu-link nav-menu-toggle"
					type="button"
					:aria-expanded="accordionOpen === 'projects'"
					@click="toggleAccordion('projects')"
				>
					<span class="nav-ico" v-html="icons.projects" aria-hidden="true"></span>
					Projects
				</button>
				<div v-show="accordionOpen === 'projects'" class="nav-menu-sub">
					<RouterLink class="nav-menu-link nav-menu-sublink" to="/Reclarify" @click="closeMenus">
						<span class="nav-ico" v-html="icons.reclarify" aria-hidden="true"></span>
						Reclarify
					</RouterLink>
					<RouterLink class="nav-menu-link nav-menu-sublink" to="/Color-Delta" @click="closeMenus">
						<span class="nav-ico" v-html="icons.colorDelta" aria-hidden="true"></span>
						Color Delta
					</RouterLink>
				</div>
			</div>

			<RouterLink class="nav-menu-link" to="/Blogs" @click="closeMenus">
				<span class="nav-ico" v-html="icons.blog" aria-hidden="true"></span>
				Blogs
			</RouterLink>

			<div class="nav-menu-group">
				<button
					class="nav-menu-link nav-menu-toggle"
					type="button"
					:aria-expanded="accordionOpen === 'more'"
					@click="toggleAccordion('more')"
				>
					<span class="nav-ico" v-html="icons.more" aria-hidden="true"></span>
					More
				</button>
				<div v-show="accordionOpen === 'more'" class="nav-menu-sub">
					<a class="nav-menu-link nav-menu-sublink" href="https://shika-works.github.io/pixelium-design/" target="_blank" rel="noopener">
						<span class="nav-ico nav-ico-pixelium" :style="{ maskImage: `url(${pixeliumIcon})`, WebkitMaskImage: `url(${pixeliumIcon})` }" aria-hidden="true"></span>
						Pixelium
						<span class="nav-ext" aria-hidden="true">↗</span>
					</a>
					<a class="nav-menu-link nav-menu-sublink" href="https://github.com/AkisuzuLightz" target="_blank" rel="noopener">
						<span class="nav-ico" v-html="icons.github" aria-hidden="true"></span>
						GitHub
						<span class="nav-ext" aria-hidden="true">↗</span>
					</a>
					<RouterLink class="nav-menu-link nav-menu-sublink" :to="{ path: '/', hash: '#about' }" @click="closeMenus">
						<span class="nav-ico" v-html="icons.about" aria-hidden="true"></span>
						About
					</RouterLink>
				</div>
			</div>

			<button class="nav-menu-link nav-menu-theme" type="button" @click="toggle">
				<span class="nav-ico" v-html="targetThemeLabel === 'Dark' ? icons.moon : icons.sun" aria-hidden="true"></span>
				{{ targetThemeLabel }}
			</button>
		</div>
	</header>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

type MenuName = 'projects' | 'more'

const route = useRoute()
const menuOpen = ref(false)
const hoverMenuOpen = ref(false)
const dropdownOpen = ref<MenuName | null>(null)
const accordionOpen = ref<MenuName | null>(null)
let hoverCloseTimer: number | undefined

const menuVisible = computed(() => menuOpen.value || hoverMenuOpen.value)

function hoverMenuEnter() {
	if (hoverCloseTimer !== undefined) window.clearTimeout(hoverCloseTimer)
	hoverMenuOpen.value = true
}

function hoverMenuLeave() {
	hoverCloseTimer = window.setTimeout(() => {
		hoverMenuOpen.value = false
	}, 120)
}

const pixeliumIcon = `${import.meta.env.BASE_URL}icons/pixelium.png`

const isProjectsActive = computed(() => route.name === 'reclarify' || route.name === 'color-delta')
const isBlogsActive = computed(() => route.name === 'blog' || route.name === 'blog-post')
const isMoreActive = computed(() => route.path === '/' && route.hash === '#about')

function toggleDropdown(name: MenuName) {
	dropdownOpen.value = dropdownOpen.value === name ? null : name
}

function toggleAccordion(name: MenuName) {
	accordionOpen.value = accordionOpen.value === name ? null : name
}

function toggleMenu() {
	hoverMenuOpen.value = false
	menuOpen.value = !menuOpen.value
	if (!menuOpen.value) accordionOpen.value = null
}

function closeMenus() {
	menuOpen.value = false
	hoverMenuOpen.value = false
	dropdownOpen.value = null
	accordionOpen.value = null
}

// Any navigation closes the menus.
watch(() => route.fullPath, closeMenus)

// Close the hamburger menu when the viewport grows past the mobile breakpoint;
// otherwise the panel stays mounted after .nav-toggle disappears.
let mobileMedia: MediaQueryList | undefined
function onMobileMediaChange(event: MediaQueryListEvent) {
	if (!event.matches) closeMenus()
}
onMounted(() => {
	mobileMedia = window.matchMedia('(max-width: 800px)')
	mobileMedia.addEventListener('change', onMobileMediaChange)
})
onUnmounted(() => {
	mobileMedia?.removeEventListener('change', onMobileMediaChange)
	if (hoverCloseTimer !== undefined) window.clearTimeout(hoverCloseTimer)
})

const THEME_KEY = 'sweetie-theme'

// The anti-FOUC inline script in index.html already applied the correct class
// to <html> before first paint. Read it here as the initial state.
const theme = ref<'light' | 'dark'>(
	document.documentElement.classList.contains('dark') ? 'dark' : 'light'
)

function applyTheme(t: 'light' | 'dark') {
	const html = document.documentElement
	html.classList.remove('light', 'dark')
	html.classList.add(t)
	try {
		localStorage.setItem(THEME_KEY, t)
	} catch {
		/* ignore */
	}
}

function toggle() {
	theme.value = theme.value === 'dark' ? 'light' : 'dark'
	applyTheme(theme.value)
}

const isDark = computed(() => theme.value === 'dark')

// Label shows the mode you will switch TO: light -> "Dark", dark -> "Light".
const targetThemeLabel = computed<'Dark' | 'Light'>(() => (isDark.value ? 'Light' : 'Dark'))

// Inline pixel-style SVG icons (currentColor so they follow the theme).
const icons = {
	home: '<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M4 1 1 4h1v3h2V5h1v1h1V7h1V4h1z" fill="currentColor"/></svg>',
	projects:
		'<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M1 2.2h2.2l.8.8H7v3.8H1z" fill="none" stroke="currentColor" stroke-width="0.8" stroke-linejoin="round"/></svg>',
	blog: '<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1.7c1.3-.4 2.1-.2 3 .4.9-.6 1.7-.8 3-.4v4.6c-1.3-.4-2.1-.2-3 .4-.9-.6-1.7-.8-3-.4z" fill="none" stroke="currentColor" stroke-width="0.8" stroke-linejoin="round"/><path d="M4 2.1v4.6" stroke="currentColor" stroke-width="0.7"/></svg>',
	more: '<svg viewBox="0 0 8 8" aria-hidden="true"><rect x="1" y="3.4" width="1.5" height="1.5" fill="currentColor"/><rect x="3.3" y="3.4" width="1.5" height="1.5" fill="currentColor"/><rect x="5.6" y="3.4" width="1.5" height="1.5" fill="currentColor"/></svg>',
	about:
		'<svg viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="3" fill="none" stroke="currentColor" stroke-width="0.8"/><rect x="3.6" y="3.3" width="0.8" height="2.3" fill="currentColor"/><rect x="3.6" y="1.9" width="0.8" height="0.8" fill="currentColor"/></svg>',
	reclarify:
		'<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M2 1h3l1 1h1v5H2z" fill="none" stroke="currentColor" stroke-width="0.8"/><path d="M3 4h3M3 5h3" stroke="currentColor" stroke-width="0.8"/></svg>',
	colorDelta:
		'<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M1.4 6.4 4 1.5l2.6 4.9z" fill="none" stroke="currentColor" stroke-width="0.8" stroke-linejoin="round"/><path d="M5.1 4.7h1.6v1.6H5.1z" fill="currentColor"/></svg>',
	github:
		'<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M4 0.6a3.4 3.4 0 0 0-1.07 6.63c.17.03.23-.07.23-.16v-.6c-.94.2-1.14-.4-1.14-.4-.15-.39-.38-.49-.38-.49-.31-.21.02-.21.02-.21.34.02.52.35.52.35.3.52.8.37.99.28.03-.22.12-.37.21-.45-.75-.09-1.55-.38-1.55-1.68 0-.37.13-.67.35-.91-.04-.09-.15-.43.03-.9 0 0 .29-.09.94.35a3.2 3.2 0 0 1 1.7 0c.65-.44.94-.35.94-.35.18.47.07.81.03.9.22.24.35.54.35.91 0 1.3-.8 1.59-1.55 1.68.12.11.23.31.23.62v.92c0 .09.06.19.23.16A3.4 3.4 0 0 0 4 0.6z" fill="currentColor"/></svg>',
	// Crescent moon — shown when the target (next) mode is Dark.
	moon: '<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M5.6 1a3.2 3.2 0 1 0 1.4 5.9A3.6 3.6 0 0 1 5.6 1z" fill="currentColor"/></svg>',
	// Sun — shown when the target (next) mode is Light.
	sun: '<svg viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="1.6" fill="currentColor"/><g stroke="currentColor" stroke-width="0.6"><path d="M4 0.4v1M4 6.6v1M0.4 4h1M6.6 4h1M1.4 1.4l0.7 0.7M5.9 5.9l0.7 0.7M6.6 1.4l-0.7 0.7M2.1 5.9l-0.7 0.7"/></g></svg>'
}
</script>
