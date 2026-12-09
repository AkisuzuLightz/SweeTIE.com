<template>
	<main id="top">
		<!-- Part 1: Welcome -->
		<section class="hero">
			<Tag variant="outline" theme="success" shape="round" size="small">欢迎来访 · Welcome</Tag>

			<h1>
				你好，这里是
				<span class="hero-accent">SweeTIE.com</span>
			</h1>

			<p class="hero-lead">
				一个由个人打理的像素风格小屋，收藏我做的项目、写下的东西，以及一些还在路上的想法。<br />
				慢下来，随便逛逛。
			</p>

			<Space :margin="12" justify="center" class="hero-actions">
				<Button size="large" @click="goProjects">看看我的项目</Button>
				<Button size="large" variant="outline" theme="info" @click="scrollToAbout">关于</Button>
			</Space>
		</section>

		<!-- Part 2: 项目 -->
		<section id="works" class="section">
			<div class="section-head">
				<Tag variant="plain" theme="sakura" size="small" shape="rect">PROJECTS</Tag>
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

		<!-- Part 3: 关于 -->
		<section id="about" class="section">
			<div class="section-head">
				<Tag variant="plain" theme="primary" size="small" shape="rect">ABOUT</Tag>
				<h2>关于</h2>
				<p>关于我，和这个网站。</p>
			</div>

			<div class="feature-grid">
				<Card v-for="item in about" :key="item.title" class="feature" shape="round">
					<div class="feature-body">
						<span class="feature-icon" aria-hidden="true">{{ item.icon }}</span>
						<h3>{{ item.title }}</h3>
						<p>{{ item.desc }}</p>
					</div>
				</Card>
			</div>

			<div class="home-author">
				<div class="home-author-avatar" aria-hidden="true">🦌</div>
				<div class="home-author-text">
					<h3>AkisuzuLightz</h3>
					<p>
						我是 AkisuzuLightz，这个站点的作者。我的项目都是<b>vibe coding</b> 写出来的——靠着感觉和热情，边想边做。
						本站视觉所用的 <b>Pixelium 像素组件库</b>，是我的朋友
						<a href="https://github.com/shika-works/" target="_blank">shika-works</a> 写的，非常感谢！
					</p>
					<div class="home-author-links">
						<a href="https://github.com/AkisuzuLightz" target="_blank">我的 GitHub ↗</a>
						<a href="https://github.com/shika-works/" target="_blank">shika-works ↗</a>
						<a href="https://shika-works.github.io/pixelium-design/" target="_blank">Pixelium 组件库 ↗</a>
					</div>
				</div>
			</div>
		</section>
	</main>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Button, Card, Space, Tag } from '@pixelium/web-vue'

const router = useRouter()

const projects = [
	{
		title: 'Reclarify · PDF 色阶工具',
		image: '/reclarify/app_editor.png',
		desc: '把 PDF 逐页渲染成图片、调亮度色阶、再合并回新 PDF 的桌面工具。给扫描件统一提对比、去灰底，输出干净、可打印的 PDF，Windows 上解压即用。',
		tags: ['桌面应用', 'Python', '开源'],
		to: '/reclarify',
		actionLabel: '前往 Reclarify 页面'
	},
	{
		title: '本站 · SweeTIE.com',
		image: '/icons/site-preview.png',
		desc: '你正在看的这个站点——我的个人主页与项目集。用 Vue 3 + Vite 亲手搭起来，视觉来自朋友的 Pixelium 像素组件库，还在持续变好。',
		tags: ['Vue 3', 'Vite', '像素风'],
		href: 'https://github.com/AkisuzuLightz',
		actionLabel: '在 GitHub 找到我'
	}
]

function goProjects() {
	document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })
}

function scrollToAbout() {
	document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
}

const about = [
	{
		icon: '🧑‍💻',
		title: 'vibe coding',
		desc: '我的项目都是凭着感觉、伴着热情边想边写出来的——这就是 vibe coding。'
	},
	{
		icon: '🎨',
		title: '感谢 Pixelium',
		desc: '本站视觉由 Pixelium 像素组件库驱动，它是我的朋友 shika-works 的作品。'
	},
	{
		icon: '🧭',
		title: '这个网站',
		desc: 'SweeTIE.com 是个人主页与项目集，内容会慢慢补充，敬请期待。'
	}
]
</script>
