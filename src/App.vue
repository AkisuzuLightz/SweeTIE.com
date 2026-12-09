<template>
	<div class="page">
		<NavBar />

		<RouterView />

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
import { Divider } from '@pixelium/web-vue'
import NavBar from './components/NavBar.vue'
</script>
