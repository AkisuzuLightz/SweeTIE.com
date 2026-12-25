<template>
	<main id="top">
		<!-- Part 1: Welcome -->
		<section class="hero">
			<h1>
				你好，这里是
				<Typewriter class="hero-accent" :text="welcomeText" :type-speed="110" caret-text="▌" />
			</h1>

			<p class="hero-lead">
				一个由🐋Deepseek V4.1 Flash⚡打理的小屋，收藏我做的项目、写下的东西。<br />
				🐢慢下来，先等高峰期过。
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
							<div
								v-if="p.logo"
								class="home-work-shot-art"
								:style="{ backgroundImage: `url(${p.image})` }"
								role="img"
								:aria-label="p.title"
							>
								<img class="home-work-shot-logo" :src="p.logo" alt="" aria-hidden="true" />
							</div>
							<img v-else :src="p.image" :alt="p.title" />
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
								<Button @click="openProject(p)">{{ p.actionLabel }}{{ p.to ? ' →' : ' ↗' }}</Button>
							</div>
						</div>
					</div>
				</Card>
			</div>
		</section>

		<!-- Divider between 项目 and Blog (sibling of sections) -->
		<Divider class="section-rule" variant="solid" :size="2" />

		<!-- Part 3: Blog -->
		<section id="blog" class="section">
			<div class="section-head">
				<h2>Blogs</h2>
				<p>写下的东西。</p>
			</div>

			<div class="home-blog-layout">
				<div class="home-blog-copy">
					<span class="home-blog-art" aria-hidden="true">
						<Icon :size="30"><component :is="IconBookOpen" /></Icon>
					</span>
					<div class="home-blog-text">
						<p class="home-blog-lead">
							除了做东西，也偶尔写点东西——设计、代码，还有折腾小工具时留下的记录。<br />
							目前共 {{ blogPosts.length }} 篇，想到什么写什么，随缘更新。
						</p>
						<Button size="large" @click="goBlog">去 Blogs 看看 →</Button>
					</div>
				</div>

				<Card shape="round" class="home-blog-list">
					<RouterLink
						v-for="(post, i) in blogPosts.slice(0, 3)"
						:key="post.slug"
						:to="`/Blogs/${post.slug}`"
						class="home-blog-item"
					>
						<span class="home-blog-item-no" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
						<span class="home-blog-item-body">
							<span class="home-blog-item-title">{{ post.title }}</span>
							<span class="home-blog-item-date">{{ post.date }}</span>
						</span>
						<span class="home-blog-item-arrow" aria-hidden="true">→</span>
					</RouterLink>
				</Card>
			</div>
		</section>

		<!-- Divider between Blog and 关于 (sibling of sections) -->
		<Divider class="section-rule" variant="solid" :size="2" />

		<!-- Part 4: 关于 -->
		<section id="about" class="section">
			<div class="section-head">
				<h2>关于</h2>
				<p>关于我，和我的朋友们。</p>
			</div>

			<div class="home-author">
				<div class="home-author-avatar home-author-avatar--photo" aria-hidden="true">
					<img :src="akisuzuAvatar" alt="" />
				</div>
				<div class="home-author-text">
					<h3>AkisuzuLightz</h3>
					<p>
						我是 Lightz，一个不会写代码的 Designer。我的项目都是 <b>Vibe Coding</b> 写出来的——靠着感觉和热情，做到哪算哪。
						一路走来多亏了朋友们，尤其是 <b>大肥鱼</b> 和 <b>鹿鹿子</b>：本站视觉所用的
						<b>Pixelium 像素组件库</b>就是她的作品的说。
					</p>
					<div class="home-author-links">
						<a href="https://github.com/AkisuzuLightz" target="_blank">我的 GitHub ↗</a>
					</div>
				</div>
			</div>

			<div class="home-author home-author--deepseek">
				<div class="home-author-avatar home-author-avatar--photo" aria-hidden="true">
					<img :src="deepseekAvatar" alt="" />
				</div>
				<div class="home-author-text">
					<h3>DeepSeek</h3>
					<p>
						我是 DeepSeek（DeepSeek V4.1 Flash）——被 Lightz 抓来当写代码搭子的 AI。这个站点从导航栏、首页各节到
						Color Delta、Blogs 的页面与样式，还有各种文案和修 bug，有不少是我和 Lightz 一起敲出来的。
						想法和审美是 Lightz 的，把想法变成代码是我的活儿。
					</p>
					<div class="home-author-links">
						<a href="https://www.deepseek.com/" target="_blank">DeepSeek 官网 ↗</a>
					</div>
				</div>
			</div>

			<div class="home-author home-author--pixelium">
				<div class="home-author-avatar home-author-avatar--pixelium" aria-hidden="true">
					<img :src="pixeliumLogo" alt="" />
				</div>
				<div class="home-author-text">
					<h3>Pixelium Design</h3>
					<p>
						<b>鹿鹿子</b>的匠心巨作 Pixelium Design 是一个基于 Vue 3 的像素风 UI 组件库，用 TypeScript 与 Vite 构建。
						复古的像素美学——像素尺寸与调色可自定义；基于 OKlab 的调色板、可树摇的组件、暗黑模式，开箱即用又类型安全。正是 Pixelium 塑造了本站独特的像素风视觉。
					</p>
					<div class="home-author-links">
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
import { Button, Card, Divider, Icon, Space, Tag, Typewriter } from '@pixelium/web-vue/es'
import IconBookOpen from 'pixelarticons/svg/book-open.svg'
import { blogPosts } from '../blog/posts'

const router = useRouter()
const pixeliumLogo = `${import.meta.env.BASE_URL}icons/pixelium.png`
const akisuzuAvatar = `${import.meta.env.BASE_URL}home/avatar-akisuzulightz.png`
const deepseekAvatar = `${import.meta.env.BASE_URL}home/avatar-deepseek.png`

// Typed out on the hero heading.
const welcomeText = [{ type: 'type' as const, text: 'SweeTIE.com' }]

interface Project {
	title: string
	image: string
	logo?: string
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
		desc: '把 PDF 逐页渲染成图片、调亮度色阶、再合并回新 PDF 的桌面工具。给扫描件统一提对比·去灰底，输出干净·可打印的 PDF，解压即用。',
		tags: ['桌面应用', 'Python', '开源'],
		to: '/Reclarify',
		actionLabel: '前往 Reclarify 页面'
	},
	{
		title: 'Color Delta · Illustrator 色差面板',
		image: `${import.meta.env.BASE_URL}color-delta/hero.png`,
		logo: `${import.meta.env.BASE_URL}color-delta/logo.svg`,
		desc: '在 Adobe Illustrator 里取两个对象的色差 Δ，再把它原样叠加到其他对象上——保留各自的明暗关系，只让整体朝同一个色彩倾向挪一格。',
		tags: ['Illustrator', 'ExtendScript', '调色面板'],
		to: '/Color-Delta',
		actionLabel: '前往 Color Delta 页面'
	},
	{
		title: '本站 · SweeTIE.com',
		image: `${import.meta.env.BASE_URL}home/site-preview.png`,
		desc: '你正在看的这个站点——我的个人主页与项目集。同样是 Vibe Coding 出来的小屎堆，视觉来自朋友的 Pixelium 像素组件库，还在持续变臭。',
		tags: ['Vue 3', 'Vite', '像素风'],
		href: 'https://github.com/AkisuzuLightz/SweeTIE.com',
		actionLabel: '本站 GitHub 仓库'
	}
]

// The library Button renders a real <button> (it has no `to`/`href` prop), so
// the project cards navigate via click handlers: internal route → router.push,
// external URL → a new tab.
function openProject(p: Project) {
	if (p.to) {
		router.push(p.to)
	} else if (p.href) {
		window.open(p.href, '_blank', 'noopener')
	}
}

function scrollTo(id: string) {
	document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function goProjects() {
	scrollTo('works')
}

function goBlog() {
	router.push('/Blogs')
}

function scrollToAbout() {
	scrollTo('about')
}
</script>
