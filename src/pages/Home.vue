<template>
	<main id="top">
		<!-- Part 1: Welcome -->
		<section class="hero">
			<h1>
				你好，这里是
				<Typewriter class="hero-accent" :text="welcomeText" :type-speed="110" caret-text="▌" />
			</h1>

			<p class="hero-lead">
				一个由 Deepseek V4.1 Flash 打理的小屋，收藏我做的项目、写下的东西。<br />
				慢下来，先等高峰期过。
			</p>

			<Space :margin="12" justify="center" class="hero-actions">
				<Button size="large" @click="goProjects">看看我的项目</Button>
				<Button size="large" variant="outline" theme="info" @click="scrollToAbout">关于</Button>
			</Space>
		</section>

		<!-- Divider between hero and 项目 (sibling of sections) -->
		<Divider class="section-rule" variant="solid" :size="2" />

		<!-- Part 2: 项目 -->
		<section id="works" class="section">
			<div class="section-head">
				<h2>项目</h2>
				<p>我做过、以及在做的几样东西。</p>
			</div>

			<div class="project-list">
				<Card v-for="p in projects" :key="p.title" shape="round" class="feature">
					<div class="home-work">
						<div class="home-work-shot">
							<img :src="p.image" :alt="p.title" />
						</div>
						<div class="home-work-body">
							<h3>{{ p.title }}</h3>
							<p>{{ p.desc }}</p>
							<div class="home-work-tags">
								<Tag
									v-for="t in p.tags"
									:key="t"
									variant="outline"
									theme="info"
									shape="rect"
									size="small"
									>{{ t }}</Tag
								>
							</div>
							<div class="home-work-actions">
								<RouterLink
									v-if="p.to"
									class="home-link-btn home-link-btn-primary"
									:to="p.to"
									>{{ p.actionLabel }} →</RouterLink
								>
								<a
									v-else-if="p.href"
									class="home-link-btn home-link-btn-primary"
									:href="p.href"
									target="_blank"
									>{{ p.actionLabel }} ↗</a
								>
							</div>
						</div>
					</div>
				</Card>
			</div>
		</section>

		<!-- Divider between 项目 and 关于 (sibling of sections) -->
		<Divider class="section-rule" variant="solid" :size="2" />

		<!-- Part 3: 关于 -->
		<section id="about" class="section">
			<div class="section-head">
				<h2>关于</h2>
				<p>关于我，和我的朋友们。</p>
			</div>

			<div class="home-author">
				<div class="home-author-avatar" aria-hidden="true">🦌</div>
				<div class="home-author-text">
					<h3>AkisuzuLightz</h3>
					<p>
						我是 Lightz，一个不会写代码的二流 Designer。我的项目都是<b>vibe coding</b> 写出来的——靠着感觉和热情，做到哪算哪。
						一路走来多亏了朋友们，尤其是 <b>大肥鱼</b> 和 <b>鹿鹿子</b>：本站视觉所用的
						<b>Pixelium 像素组件库</b>就是她的作品的说。
					</p>
					<div class="home-author-links">
						<a href="https://github.com/AkisuzuLightz" target="_blank">我的 GitHub ↗</a>
						<a href="https://github.com/shika-works/" target="_blank">鹿鹿子的 GitHub ↗</a>
						<a href="https://shika-works.github.io/pixelium-design/" target="_blank">Pixelium 组件库 ↗</a>
					</div>
				</div>
			</div>
		</section>
	</main>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Button, Card, Divider, Space, Tag, Typewriter } from '@pixelium/web-vue'

const router = useRouter()

// Typed out on the hero heading.
const welcomeText = [{ type: 'type' as const, text: 'SweeTIE.com' }]

interface Project {
	title: string
	image: string
	desc: string
	tags: string[]
	// A project links to either an internal route (`to`) or an external URL (`href`).
	to?: string
	href?: string
	actionLabel: string
}

const projects: Project[] = [
	{
		title: 'Reclarify · PDF 色阶工具',
		image: `${import.meta.env.BASE_URL}reclarify/app_editor.png`,
		desc: '把 PDF 逐页渲染成图片、调亮度色阶、再合并回新 PDF 的桌面工具。给扫描件统一提对比、去灰底，输出干净、可打印的 PDF，Windows 上解压即用。',
		tags: ['桌面应用', 'Python', '开源'],
		to: '/reclarify',
		actionLabel: '前往 Reclarify 页面'
	},
	{
		title: '本站 · SweeTIE.com',
		image: `${import.meta.env.BASE_URL}icons/site-preview.png`,
		desc: '你正在看的这个站点——我的个人主页与项目集。同样是 vibe coding 出来的小屎堆，视觉来自朋友的 Pixelium 像素组件库，还在持续变臭。',
		tags: ['Vue 3', 'Vite', '像素风'],
		href: 'https://github.com/AkisuzuLightz/SweeTIE.com',
		actionLabel: '本站 GitHub 仓库'
	}
]

function scrollTo(id: string) {
	document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function goProjects() {
	scrollTo('works')
}

function scrollToAbout() {
	scrollTo('about')
}
</script>
