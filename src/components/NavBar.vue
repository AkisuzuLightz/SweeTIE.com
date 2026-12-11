<template>
	<header class="nav">
		<a class="brand-title" href="#/">SweeTIE.com</a>

		<nav class="nav-links">
			<RouterLink class="nav-link" to="/">
				<span class="nav-ico" v-html="icons.home" aria-hidden="true"></span>
				<span class="nav-label">Home</span>
			</RouterLink>
			<RouterLink class="nav-link" to="/reclarify">
				<span class="nav-ico" v-html="icons.reclarify" aria-hidden="true"></span>
				<span class="nav-label">Reclarify</span>
			</RouterLink>
			<a class="nav-link" href="https://shika-works.github.io/pixelium-design/" target="_blank">
				<span class="nav-ico nav-ico-pixelium" :style="{ maskImage: `url(${pixeliumIcon})`, WebkitMaskImage: `url(${pixeliumIcon})` }" aria-hidden="true"></span>
				<span class="nav-label">Pixelium</span>
			</a>
			<a class="nav-link" href="https://github.com/AkisuzuLightz" target="_blank">
				<span class="nav-ico" v-html="icons.github" aria-hidden="true"></span>
				<span class="nav-label">GitHub</span>
			</a>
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
			@click="menuOpen = !menuOpen"
		>
			<span></span>
			<span></span>
			<span></span>
		</button>

		<div v-if="menuOpen" class="nav-menu">
			<RouterLink class="nav-menu-link" to="/" @click="menuOpen = false">
				<span class="nav-ico" v-html="icons.home" aria-hidden="true"></span>
				Home
			</RouterLink>
			<RouterLink class="nav-menu-link" to="/reclarify" @click="menuOpen = false">
				<span class="nav-ico" v-html="icons.reclarify" aria-hidden="true"></span>
				Reclarify
			</RouterLink>
			<a class="nav-menu-link" href="https://shika-works.github.io/pixelium-design/" target="_blank">
				<span class="nav-ico nav-ico-pixelium" :style="{ maskImage: `url(${pixeliumIcon})`, WebkitMaskImage: `url(${pixeliumIcon})` }" aria-hidden="true"></span>
				Pixelium
			</a>
			<a class="nav-menu-link" href="https://github.com/AkisuzuLightz" target="_blank">
				<span class="nav-ico" v-html="icons.github" aria-hidden="true"></span>
				GitHub
			</a>
			<button class="nav-menu-link nav-menu-theme" type="button" @click="toggle">
				<span class="nav-ico" v-html="targetThemeLabel === 'Dark' ? icons.moon : icons.sun" aria-hidden="true"></span>
				{{ targetThemeLabel }}
			</button>
		</div>
	</header>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useThemeMode } from '@pixelium/web-vue'

const menuOpen = ref(false)
const pixeliumIcon = `${import.meta.env.BASE_URL}icons/pixelium.png`

const THEME_KEY = 'sweetie-theme'

// Initial theme: URL query (?theme=dark) > saved preference (localStorage) >
// system preference (handled by useThemeMode).
const requestedTheme = new URLSearchParams(window.location.search).get('theme')
const savedTheme = (() => {
	try {
		const v = localStorage.getItem(THEME_KEY)
		return v === 'dark' || v === 'light' ? v : null
	} catch {
		return null
	}
})()
const initialTheme = (
	requestedTheme === 'dark' || requestedTheme === 'light'
		? requestedTheme
		: savedTheme || undefined
) as 'dark' | 'light' | undefined

const [theme, toggle] = useThemeMode(initialTheme)

// Persist the chosen theme so it survives a refresh.
watch(
	theme,
	(t) => {
		if (t === 'dark' || t === 'light') {
			try {
				localStorage.setItem(THEME_KEY, t)
			} catch {
				/* ignore */
			}
		}
	},
	{ immediate: true }
)

const isDark = computed(() => theme.value === 'dark')

// Inline pixel-style SVG icons (currentColor so they follow the theme).
const icons = {
	home: '<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M4 1 1 4h1v3h2V5h1v1h1V7h1V4h1z" fill="currentColor"/></svg>',
	reclarify:
		'<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M2 1h3l1 1h1v5H2z" fill="none" stroke="currentColor" stroke-width="0.8"/><path d="M3 4h3M3 5h3" stroke="currentColor" stroke-width="0.8"/></svg>',
	github:
		'<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M4 0.6a3.4 3.4 0 0 0-1.07 6.63c.17.03.23-.07.23-.16v-.6c-.94.2-1.14-.4-1.14-.4-.15-.39-.38-.49-.38-.49-.31-.21.02-.21.02-.21.34.02.52.35.52.35.3.52.8.37.99.28.03-.22.12-.37.21-.45-.75-.09-1.55-.38-1.55-1.68 0-.37.13-.67.35-.91-.04-.09-.15-.43.03-.9 0 0 .29-.09.94.35a3.2 3.2 0 0 1 1.7 0c.65-.44.94-.35.94-.35.18.47.07.81.03.9.22.24.35.54.35.91 0 1.3-.8 1.59-1.55 1.68.12.11.23.31.23.62v.92c0 .09.06.19.23.16A3.4 3.4 0 0 0 4 0.6z" fill="currentColor"/></svg>',
	// Crescent moon — shown when the target (next) mode is Dark.
	moon: '<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M5.6 1a3.2 3.2 0 1 0 1.4 5.9A3.6 3.6 0 0 1 5.6 1z" fill="currentColor"/></svg>',
	// Sun — shown when the target (next) mode is Light.
	sun: '<svg viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="1.6" fill="currentColor"/><g stroke="currentColor" stroke-width="0.6"><path d="M4 0.4v1M4 6.6v1M0.4 4h1M6.6 4h1M1.4 1.4l0.7 0.7M5.9 5.9l0.7 0.7M6.6 1.4l-0.7 0.7M2.1 5.9l-0.7 0.7"/></g></svg>'
}

// Support ?theme=dark / ?theme=light for screenshots and doc deep links,
// otherwise follow the system preference.

// Label shows the mode you will switch TO: light -> "Dark", dark -> "Light".
const targetThemeLabel = computed<'Dark' | 'Light'>(() => (isDark.value ? 'Light' : 'Dark'))

// `useThemeMode` only applies a class after a change, so apply the resolved
// preference once on mount to keep our page background and the library in sync.
onMounted(() => {
	document.documentElement.classList.add(theme.value === 'dark' ? 'dark' : 'light')
})
</script>
