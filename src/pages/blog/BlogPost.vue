<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { findBlogPost } from '../../blog/posts'

const route = useRoute()
const post = computed(() => findBlogPost(String(route.params.slug ?? '')))

watchEffect(() => {
	// Track fullPath so a hash-only case change re-applies the article title
	// (afterEach resets document.title to the generic route meta first).
	void route.fullPath
	document.title = post.value
		? post.value.slug === 'About'
			? 'About · SweeTIE.com'
			: `${post.value.title} · SweeTIE.com`
		: 'Blogs · SweeTIE.com'
})
</script>

<template>
	<main class="blog-post">
		<div v-if="post" class="blog-post-cover">
			<img :src="post.cover" :alt="post.title" />
			<div class="blog-hero-inner">
				<RouterLink class="blog-back" to="/Blogs">← Blogs</RouterLink>
				<h1 class="blog-hero-title">{{ post.title }}</h1>
				<p class="blog-hero-lead">{{ post.summary }}</p>
			</div>
		</div>

		<div class="blog-post-content">
			<component v-if="post" :is="post.component" />
			<div v-else class="blog-missing">
				<RouterLink class="blog-back" to="/Blogs">← Blogs</RouterLink>
				<p>没有找到这篇文章。</p>
				<RouterLink to="/Blogs">返回 Blogs</RouterLink>
			</div>
		</div>
	</main>
</template>
