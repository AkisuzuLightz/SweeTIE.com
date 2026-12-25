<template>
	<div class="page">
		<NavBar />

		<!-- Page transition: the outgoing page scrolls to top while it fades out,
		     then the new page fades in. mode=out-in keeps only one page in the DOM
		     at a time, so the Reclarify ScrollTrigger pin isn't disturbed. -->
		<RouterView v-slot="{ Component }">
			<Transition name="page" mode="out-in" @before-leave="onBeforeLeave" @after-enter="onAfterEnter">
				<component :is="Component" />
			</Transition>
		</RouterView>

		<footer class="footer">
			<Divider :margin="16" soft />
			<div class="footer-inner">
				<span>© 2026 SweeTIE.com · MIT License</span>
				<span class="footer-sep" aria-hidden="true">·</span>
				<span>Made with pixels &amp; care</span>
			</div>
		</footer>
	</div>
</template>

<script setup lang="ts">
import { nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Divider } from '@pixelium/web-vue/es'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import NavBar from './components/NavBar.vue'

const route = useRoute()

// A route hash (e.g. /#about from the More menu) scrolls to that section.
// Same-page hash changes are handled after nextTick; cross-page ones after
// the page transition settles (onAfterEnter).
function scrollToHash() {
	if (!route.hash) return
	document.querySelector(route.hash)?.scrollIntoView({ behavior: 'smooth' })
}

watch(
	() => route.hash,
	async (hash) => {
		if (!hash) return
		await nextTick()
		scrollToHash()
	}
)

// Scroll the outgoing page to the top while it fades out. Running this on the
// old (still-tall) page avoids the clamp-to-7px problem of scrolling after the
// new, briefly-short page has mounted. `instant` bypasses CSS smooth scroll so
// our rAF animation is the single source of truth.
function onBeforeLeave() {
	const startY = window.scrollY
	if (startY < 4) return
	const duration = 300 // keep in sync with the leave transition
	const t0 = performance.now()
	const step = (now: number) => {
		const p = Math.min(1, (now - t0) / duration)
		const eased = 1 - Math.pow(1 - p, 3) // easeOutCubic
		window.scrollTo({ top: Math.round(startY * (1 - eased)), behavior: 'instant' })
		if (p < 1) requestAnimationFrame(step)
	}
	requestAnimationFrame(step)
}

// Once the enter transition settles, refresh ScrollTrigger so pin measurements
// use the final, fully-visible layout (the fade only touches opacity,
// but a refresh is cheap and keeps measurements accurate).
function onAfterEnter() {
	ScrollTrigger.refresh()
	scrollToHash()
}
</script>
