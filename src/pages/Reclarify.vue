<template>
	<main class="reclarify">
		<section class="rc-hero">
			<Tag variant="outline" theme="success" shape="round" size="small">PDF 色阶工具 · {{ version }}</Tag>

			<div class="rc-brand">
				<img class="rc-logo" :src="logo" alt="Reclarify logo" />
				<h1>
					Reclarify
					<span class="rc-tagline">让每一页重新变得清晰</span>
				</h1>
			</div>

			<p class="rc-lead">
				把 PDF 逐页渲染成图片，调亮度色阶，再合并回一个新的 PDF。<br />
				适合整理扫描件和电子版文档：统一提对比、去掉灰底，输出干净、可打印的 PDF。
			</p>

			<Space :margin="12" justify="center" class="rc-actions">
				<a class="rc-btn rc-btn-primary" href="https://github.com/AkisuzuLightz/Reclarify" target="_blank"
					>前往 GitHub</a
				>
				<a class="rc-btn rc-btn-outline" href="https://github.com/AkisuzuLightz/Reclarify/releases" target="_blank"
					>下载发布版</a
				>
			</Space>
		</section>

		<section class="section rc-shot-section">
			<Card shape="round" class="rc-shot-card">
				<img class="rc-shot" :src="editorShot" alt="Reclarify 主界面：左侧缩略图、中间预览、右侧色阶调节" />
			</Card>
		</section>

		<section class="section">
			<div class="section-head">
				<Tag variant="plain" theme="primary" size="small" shape="rect">WHY</Tag>
				<h2>三步，收进一个窗口</h2>
				<p>
					过去给 PDF 逐页调色阶，要先拆成图片、用 Photoshop 等大型软件逐页调整，再合并回 PDF——步骤多到抓狂。Reclarify 把这一整套收进一个应用。
				</p>
			</div>

			<div class="feature-grid">
				<Card v-for="item in flow" :key="item.title" class="feature" shape="round">
					<div class="feature-body">
						<span class="feature-icon" aria-hidden="true">{{ item.icon }}</span>
						<h3>{{ item.title }}</h3>
						<p>{{ item.desc }}</p>
					</div>
				</Card>
			</div>
		</section>

		<section class="section">
			<div class="section-head">
				<Tag variant="plain" theme="sakura" size="small" shape="rect">FEATURES</Tag>
				<h2>为整理扫描件而设计</h2>
				<p>只动亮度，不动颜色；所见即所得。</p>
			</div>

			<div class="feature-grid">
				<Card v-for="item in features" :key="item.title" class="feature" shape="round">
					<div class="feature-body">
						<span class="feature-icon" aria-hidden="true">{{ item.icon }}</span>
						<h3>{{ item.title }}</h3>
						<p>{{ item.desc }}</p>
					</div>
				</Card>
			</div>
		</section>

		<section class="section rc-howto">
			<div class="section-head">
				<Tag variant="plain" theme="info" size="small" shape="rect">HOW TO</Tag>
				<h2>怎么用</h2>
			</div>

			<div class="rc-steps">
				<div v-for="(step, i) in steps" :key="i" class="rc-step">
					<span class="rc-step-no">{{ i + 1 }}</span>
					<div>
						<h3>{{ step.title }}</h3>
						<p>{{ step.desc }}</p>
					</div>
				</div>
			</div>
		</section>

		<section class="section cta">
			<Card shape="rect">
				<div class="cta-body">
					<h2>就绪，解压即用</h2>
					<p>仅支持 Windows 10 / 11（64 位），无需安装。开源项目，欢迎 Star 与反馈。</p>
					<Space :margin="10" justify="center">
						<a class="rc-btn rc-btn-primary" href="https://github.com/AkisuzuLightz/Reclarify" target="_blank"
							>查看源码</a
						>
						<a class="rc-btn rc-btn-outline" href="https://github.com/AkisuzuLightz/Reclarify/releases" target="_blank"
							>下载 Reclarify</a
						>
					</Space>
				</div>
			</Card>
		</section>
	</main>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Card, Space, Tag } from '@pixelium/web-vue'

// Latest release version, fetched live from the GitHub API.
// Falls back to a known version if the request fails (offline / rate limit).
const version = ref('v0.3.3')

onMounted(async () => {
	try {
		const res = await fetch('https://api.github.com/repos/AkisuzuLightz/Reclarify/releases/latest', {
			headers: { Accept: 'application/vnd.github+json' }
		})
		if (res.ok) {
			const data = (await res.json()) as { tag_name?: string }
			if (data.tag_name) version.value = data.tag_name
		}
	} catch {
		// Keep the fallback version silently.
	}
})

const logo = '/reclarify/logo.svg'
const editorShot = '/reclarify/app_editor.png'

const flow = [
	{
		icon: '📄',
		title: '拖入 PDF',
		desc: '把 PDF 拖进窗口，或点「打开 PDF」，自动逐页载入。'
	},
	{
		icon: '🎚️',
		title: '调亮度色阶',
		desc: '在右侧调黑场 / 中间调 / 白场，预览实时变化，按住空格对比原图。'
	},
	{
		icon: '💾',
		title: '渲染并保存',
		desc: '点「渲染 PDF」，完成后把文件拖到你想要的文件夹即可。'
	}
]

const features = [
	{
		icon: '🎨',
		title: '只调亮度，不改颜色',
		desc: '色相与饱和度保持不变，彩色插图、印章不会变色。'
	},
	{
		icon: '🌗',
		title: '全局 + 单页',
		desc: '一套参数套用全书，个别页可以单独微调。'
	},
	{
		icon: '👁️',
		title: '所见即所得',
		desc: '按住空格随时对比原图，调整结果一目了然。'
	},
	{
		icon: '🖱️',
		title: '拖入 / 拖出',
		desc: '把 PDF 拖进窗口就开始，渲染完把文件拖到文件夹就保存。'
	},
	{
		icon: '📐',
		title: '输出稳定',
		desc: '300 dpi、JPEG 4:4:4、页面尺寸与原文件一致。'
	},
	{
		icon: '⚡',
		title: '自动色阶',
		desc: '「自动」按直方图自动定黑白场，再点「全部应用」套用到所有页。'
	}
]

const steps = [
	{
		title: '打开 PDF',
		desc: '启动 Reclarify.exe，把 PDF 拖进窗口，或点「打开 PDF」。'
	},
	{
		title: '调整色阶',
		desc: '在右侧调黑场 / 中间调 / 白场，预览实时变化；单页调好后点「全部应用」套用到所有页。'
	},
	{
		title: '渲染 PDF',
		desc: '点「渲染 PDF」，等待逐页处理完成。'
	},
	{
		title: '保存结果',
		desc: '渲染完成后，把中间的图标拖到目标文件夹，或点「保存到…」选择位置。'
	}
]
</script>
