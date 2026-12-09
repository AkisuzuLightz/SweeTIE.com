<template>
	<header class="nav">
		<a class="brand" href="#/">
			<span class="brand-mark" aria-hidden="true">
				<i></i><i></i><i></i><i></i>
			</span>
			<span class="brand-text">SweeTIE.com</span>
		</a>

		<nav class="nav-links">
			<RouterLink class="nav-link" to="/">主页</RouterLink>
			<RouterLink class="nav-link" to="/reclarify">Reclarify</RouterLink>
			<a class="nav-link" href="https://shika-works.github.io/pixelium-design/" target="_blank">Pixelium</a>
			<a class="nav-link" href="https://github.com/AkisuzuLightz" target="_blank">GitHub</a>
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
			<RouterLink class="nav-menu-link" to="/" @click="menuOpen = false">主页</RouterLink>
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
