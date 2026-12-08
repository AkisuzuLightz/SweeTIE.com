<template>
	<div class="page">
		<header class="nav">
			<a class="brand" href="#top">
				<span class="brand-mark" aria-hidden="true">
					<i></i><i></i><i></i><i></i>
				</span>
				<span class="brand-text">
					SweeTIE.com
				</span>
			</a>

			<nav class="nav-links">
				<Link href="#top" variant="normal">主页</Link>
				<Link href="#" variant="normal">Clarify</Link>
				<Link href="https://github.com/shika-works/pixelium-design" target="_blank" variant="normal">Pixelium</Link>
				<Link href="https://github.com/AkisuzuLightz" target="_blank" variant="normal"
					>GitHub</Link
				>
				<span class="nav-line" aria-hidden="true"></span>
				<Switch v-model="isDark" size="small" shape="round" />
			</nav>
		</header>

		<main id="top">
			<section class="hero">
				<Tag variant="outline" theme="success" shape="round" size="small">
					v0.2.3-alpha 鹿鹿大作
				</Tag>

				<h1>
					复古像素美学
					<span class="hero-accent">现代 Vue 组件库</span>
				</h1>

				<p class="hero-lead">
					90+ 个开箱即用的 Vue 3 组件，OKlab 色板、暗色模式、按需引入与完整类型推导，<br />
					把早期游戏的质感带回现代前端工程。
				</p>

				<Space :margin="12" justify="center" class="hero-actions">
					<Button size="large">开始使用</Button>
					<Button size="large" variant="outline" theme="info">浏览组件</Button>
				</Space>

				<div class="stats">
					<div class="stat">
						<strong><CountTo :to="99999" />+</strong>
						<span>个组件</span>
					</div>
					<div class="stat">
						<strong><CountTo :to="10000" />%</strong>
						<span>TypeScript</span>
					</div>
					<div class="stat">
						<strong><CountTo :to="2" /></strong>
						<span>套主题</span>
					</div>
				</div>
			</section>

			<section id="features" class="section">
				<div class="section-head">
					<Tag variant="plain" theme="primary" size="small" shape="rect">FEATURES</Tag>
					<h2>为像素而生，也为工程而生</h2>
					<p>手感复古，内里是现代前端该有的一切。</p>
				</div>

				<div class="feature-grid">
					<Card v-for="feature in features" :key="feature.title" class="feature" shape="round">
						<div class="feature-body">
							<span class="feature-icon" aria-hidden="true">{{ feature.icon }}</span>
							<h3>{{ feature.title }}</h3>
							<p>{{ feature.desc }}</p>
						</div>
					</Card>
				</div>
			</section>

			<section id="components" class="section">
				<div class="section-head">
					<Tag variant="plain" theme="sakura" size="small" shape="rect">COMPONENTS</Tag>
					<h2>你需要的基础组件，这里都有</h2>
					<p>从按钮到表格，从日期选择到上传，全部遵循同一套像素语言。</p>
				</div>

				<div class="component-tags">
					<Tag v-for="name in components" :key="name" variant="outline" theme="info" shape="rect">
						{{ name }}
					</Tag>
				</div>
			</section>

			<section id="start" class="section cta">
				<Card shape="rect">
					<div class="cta-body">
						<h2>现在就开始</h2>
						<p>一条命令接入你的 Vue 3 项目，剩下的交给像素。</p>
						<Space :margin="10" justify="center">
							<Button size="large">快速上手</Button>
							<Button size="large" variant="outline" theme="sakura">阅读文档</Button>
						</Space>
					</div>
				</Card>
			</section>
		</main>

		<footer class="footer">
			<Divider :margin="16" soft />
			<div class="footer-inner">
				<span>© 2026 Pixelium Design · MIT License</span>
				<span class="footer-sep" aria-hidden="true">·</span>
				<span>Made with pixels &amp; care</span>
			</div>
		</footer>
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import {
	Button,
	Card,
	CountTo,
	Divider,
	Link,
	Space,
	Switch,
	Tag,
	useThemeMode
} from '@pixelium/web-vue'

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

const features = [
	{
		icon: '👾',
		title: '像素美学',
		desc: '硬边像素、复古色板，还原早期游戏的质感与秩序感。'
	},
	{
		icon: '🎨',
		title: 'OKlab 色板',
		desc: '基于 OKlab 色彩模型生成完整色板，明度变化时色相保持一致。'
	},
	{
		icon: '🌙',
		title: '暗色模式',
		desc: '跟随系统偏好，也可以手动切换，无需额外配置。'
	},
	{
		icon: '🧩',
		title: '按需引入',
		desc: '每个组件独立导出，未使用的代码会在打包时自动剔除。'
	},
	{
		icon: '✅',
		title: '类型安全',
		desc: '100% TypeScript 源码，附带完整声明文件与严格类型检查。'
	},
	{
		icon: '📐',
		title: '响应式布局',
		desc: 'Grid + Flex 与断点适配，移动端同样精致。'
	}
]

const components = [
	'Button',
	'Card',
	'Tag',
	'Table',
	'Dialog',
	'DatePicker',
	'Upload',
	'Menu',
	'Slider',
	'Rate',
	'Progress',
	'Typewriter'
]
</script>
