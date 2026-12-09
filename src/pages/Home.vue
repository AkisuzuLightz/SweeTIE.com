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
				一个由个人打理的像素风格小屋，收藏我做的工具、写下的东西，以及一些还在路上的想法。<br />
				慢下来，随便逛逛。
			</p>

			<Space :margin="12" justify="center" class="hero-actions">
				<Button size="large" @click="goReclarify">看看我的作品</Button>
				<Button size="large" variant="outline" theme="info" @click="scrollToAbout">关于本站</Button>
			</Space>
		</section>

		<!-- Part 2: 指向 Reclarify 页 -->
		<section class="section">
			<div class="section-head">
				<Tag variant="plain" theme="sakura" size="small" shape="rect">WORKS</Tag>
				<h2>我的作品：Reclarify</h2>
				<p>把 PDF 逐页渲染成图片、调亮度色阶、再合并回新 PDF 的桌面工具。</p>
			</div>

			<Card shape="round" class="feature">
				<div class="home-work">
					<div class="home-work-shot">
						<img :src="reclarifyShot" alt="Reclarify 主界面" />
					</div>
					<div class="home-work-body">
						<h3>Reclarify · PDF 色阶工具</h3>
						<p>
							给扫描件和电子版文档统一提对比、去灰底，输出干净、可打印的 PDF。只调亮度不改颜色，300 dpi
							无损输出，Windows 上解压即用。
						</p>
						<div class="home-work-tags">
							<Tag variant="outline" theme="info" shape="rect" size="small">桌面应用</Tag>
							<Tag variant="outline" theme="info" shape="rect" size="small">Python</Tag>
							<Tag variant="outline" theme="success" shape="rect" size="small">开源</Tag>
						</div>
						<div class="home-work-actions">
							<RouterLink class="home-link-btn home-link-btn-primary" to="/reclarify">
								前往 Reclarify 页面 →
							</RouterLink>
						</div>
					</div>
				</div>
			</Card>
		</section>

		<!-- Part 3: 关于作者与本网页（预留内容） -->
		<section id="about" class="section">
			<div class="section-head">
				<Tag variant="plain" theme="primary" size="small" shape="rect">ABOUT</Tag>
				<h2>关于作者与本站</h2>
				<p>一点自我介绍，和这个网站是怎么来的。</p>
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
						这里是一位独立开发者的个人站点。平时喜欢折腾像素风、桌面工具和小而美的东西，Reclarify
						就是其中之一。这个网站本身也是拿像素风组件库 Pixelium 搭起来的。
					</p>
					<div class="home-author-links">
						<a href="https://github.com/AkisuzuLightz" target="_blank">GitHub ↗</a>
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
const reclarifyShot = '/reclarify/app_editor.png'

function goReclarify() {
	router.push('/reclarify')
}

function scrollToAbout() {
	document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
}

const about = [
	{
		icon: '🧑‍💻',
		title: '独立开发者',
		desc: '一个人写代码、做设计、折腾工具，作品都开源在 GitHub 上。'
	},
	{
		icon: '🎮',
		title: '像素美学',
		desc: '偏爱早期游戏的像素质感，本站视觉即由 Pixelium 像素组件库驱动。'
	},
	{
		icon: '🧭',
		title: '这个网站',
		desc: 'SweeTIE.com 是个人主页与作品集，内容会慢慢补充，敬请期待。'
	}
]
</script>
