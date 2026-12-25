<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { Card } from '@pixelium/web-vue/es'
import { blogPosts } from '../../blog/posts'

const activeIndex = ref(0)
let timer: number | undefined

function nextSlide() {
	activeIndex.value = (activeIndex.value + 1) % blogPosts.length
}

function startSlideshow() {
	if (timer !== undefined || blogPosts.length < 2) return
	timer = window.setInterval(nextSlide, 4000)
}

function stopSlideshow() {
	if (timer === undefined) return
	window.clearInterval(timer)
	timer = undefined
}

onMounted(startSlideshow)
onUnmounted(stopSlideshow)
</script>

<template>
	<main class="blog-index">
		<div class="blog-index-hero">
			<img
				v-for="(post, index) in blogPosts"
				:key="post.slug"
				class="blog-hero-slide"
				:class="{ 'is-active': index === activeIndex }"
				:src="post.cover"
				alt=""
			/>
			<div class="blog-hero-inner">
				<header class="blog-head">
					<h1 class="blog-hero-title">Blogs</h1>
				<p class="blog-hero-lead">写下的东西 · 共 {{ blogPosts.length }} 篇，按时间倒序</p>
				</header>
			</div>
		</div>

		<div class="blog-page blog-index-body">
			<div class="blog-list">
				<RouterLink
					v-for="post in blogPosts"
					:key="post.slug"
					class="blog-entry"
					:to="`/Blogs/${post.slug}`"
				>
					<Card class="blog-entry-card" shape="round">
						<div class="blog-entry-inner">
							<div class="blog-cover" aria-hidden="true">
								<img :src="post.cover" alt="" loading="lazy" />
							</div>
							<div class="blog-entry-main">
								<h2 class="blog-entry-title">{{ post.title }}</h2>
								<p class="blog-entry-summary">{{ post.summary }}</p>
								<div class="blog-entry-foot">
									<span class="blog-entry-date">{{ post.date }}</span>
									<span class="blog-entry-more">阅读 →</span>
								</div>
							</div>
						</div>
					</Card>
				</RouterLink>
			</div>
		</div>
	</main>
</template>
