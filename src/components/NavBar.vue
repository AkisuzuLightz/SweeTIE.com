<template>
	<header class="nav">
		<a class="brand" href="#/">
			<span class="brand-mark" aria-hidden="true">
				<i></i><i></i><i></i><i></i>
			</span>
			<span class="brand-text">SweeTIE.com</span>
		</a>

		<nav class="nav-links">
			<RouterLink class="nav-link" to="/">
				<svg class="nav-ico" viewBox="0 0 8 8" aria-hidden="true">
					<path d="M4 1 1 4h1v3h2V5h1v1h1V7h1V4h1z" fill="currentColor" />
				</svg>
				Home
			</RouterLink>
			<RouterLink class="nav-link" to="/reclarify">
				<svg class="nav-ico" viewBox="0 0 8 8" aria-hidden="true">
					<path d="M2 1h3l1 1h1v5H2z" fill="none" stroke="currentColor" stroke-width="0.8" />
					<path d="M3 4h3M3 5h3" stroke="currentColor" stroke-width="0.8" />
				</svg>
				Reclarify
			</RouterLink>
			<a class="nav-link" href="https://shika-works.github.io/pixelium-design/" target="_blank">
				<svg class="nav-ico" viewBox="0 0 8 8" aria-hidden="true">
					<rect x="1" y="1" width="2" height="2" fill="currentColor" />
					<rect x="5" y="1" width="2" height="2" fill="currentColor" opacity="0.5" />
					<rect x="1" y="5" width="2" height="2" fill="currentColor" opacity="0.5" />
					<rect x="5" y="5" width="2" height="2" fill="currentColor" />
				</svg>
				Pixelium
			</a>
			<a class="nav-link" href="https://github.com/AkisuzuLightz" target="_blank">
				<svg class="nav-ico" viewBox="0 0 8 8" aria-hidden="true">
					<path
						d="M4 0.6a3.4 3.4 0 0 0-1.07 6.63c.17.03.23-.07.23-.16v-.6c-.94.2-1.14-.4-1.14-.4-.15-.39-.38-.49-.38-.49-.31-.21.02-.21.02-.21.34.02.52.35.52.35.3.52.8.37 .99.28.03-.22.12-.37.21-.45-.75-.09-1.55-.38-1.55-1.68 0-.37.13-.67.35-.91-.04-.09-.15-.43.03-.9 0 0 .29-.09.94.35a3.2 3.2 0 0 1 1.7 0c.65-.44.94-.35.94-.35.18.47.07.81.03.9.22.24.35.54.35.91 0 1.3-.8 1.59-1.55 1.68.12.11.23.31.23.62v.92c0 .09.06.19.23.16A3.4 3.4 0 0 0 4 0.6z"
						fill="currentColor"
					/>
				</svg>
				GitHub
			</a>
			<span class="nav-line" aria-hidden="true"></span>
			<Switch v-model="isDark" size="small" shape="round" />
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
				<svg class="nav-ico" viewBox="0 0 8 8" aria-hidden="true">
					<path d="M4 1 1 4h1v3h2V5h1v1h1V7h1V4h1z" fill="currentColor" />
				</svg>
				Home
			</RouterLink>
			<RouterLink class="nav-menu-link" to="/reclarify" @click="menuOpen = false">Reclarify</RouterLink>
			<a class="nav-menu-link" href="https://shika-works.github.io/pixelium-design/" target="_blank"
				>Pixelium</a
			>
			<a class="nav-menu-link" href="https://github.com/AkisuzuLightz" target="_blank">GitHub</a>
			<div class="nav-menu-theme">
				<span>暗色模式</span>
				<Switch v-model="isDark" size="small" shape="round" />
			</div>
		</div>
	</header>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Switch, useThemeMode } from '@pixelium/web-vue'

const menuOpen = ref(false)

// Support ?theme=dark / ?theme=light for screenshots and doc deep links,
// otherwise follow the system preference.
const requestedTheme = new URLSearchParams(window.location.search).get('theme')
const initialTheme = (
	requestedTheme === 'dark' || requestedTheme === 'light' ? requestedTheme : undefined
) as 'dark' | 'light' | undefined

const [theme, toggle] = useThemeMode(initialTheme)

const isDark = computed({
	get: () => theme.value === 'dark',
	set: () => toggle()
})

// `useThemeMode` only applies a class after a change, so apply the resolved
// preference once on mount to keep our page background and the library in sync.
onMounted(() => {
	document.documentElement.classList.add(theme.value === 'dark' ? 'dark' : 'light')
})
</script>
