<template>
	<main class="reclarify">
		<section class="rc-hero">
			<!-- Dark-mode spotlight beam (layered light cone, sways on load). -->
			<div class="rc-hero-beam" aria-hidden="true">
				<span class="rc-hero-beam-mid-outer"></span>
				<span class="rc-hero-beam-mid"></span>
			</div>

			<Tag variant="outline" color="#3b7ddd" shape="round" size="small">PDF 色阶工具 · {{ version }}</Tag>

			<div class="rc-brand">
				<div class="rc-logo-wrap">
					<img class="rc-logo" :src="logo" alt="Reclarify" />
				</div>
				<p class="rc-tagline">让每一页重新变得清晰</p>
			</div>

			<p class="rc-lead">
				把 PDF 逐页渲染成图片，调亮度色阶，再合并回一个新的 PDF。<br />
				适合整理扫描件和电子版文档：统一提对比、去掉灰底，输出干净、可打印的 PDF。
			</p>

			<DownloadActions
				:is-supported="isSupported"
				:download-label="downloadLabel"
				:releases-url="releasesUrl"
				@download="download"
			/>

		</section>

		<section class="section rc-shot-section" ref="carouselSection">
			<Card shape="round" class="rc-shot-card">
				<div class="rc-carousel" :aria-label="`Reclarify 界面：${shots[activeShot].label}`">
					<img
						v-for="(s, i) in shots"
						:key="s.src"
						class="rc-shot rc-carousel-img"
						:class="{ active: i === activeShot }"
						:src="s.src"
						:alt="`Reclarify 界面：${s.label}`"
					/>
					<button class="rc-carousel-nav prev" type="button" aria-label="上一张" @click="prevShot">
						<span class="rc-nav-ico" :style="maskStyle(angleLeft)" aria-hidden="true"></span>
					</button>
					<button class="rc-carousel-nav next" type="button" aria-label="下一张" @click="nextShot">
						<span class="rc-nav-ico" :style="maskStyle(angleRight)" aria-hidden="true"></span>
					</button>
					<div class="rc-carousel-dots" role="tablist">
						<button
							v-for="(s, i) in shots"
							:key="'dot-' + i"
							type="button"
							class="rc-carousel-dot"
							:class="{ active: i === activeShot }"
							:aria-label="s.label"
							@click="gotoShot(i)"
						></button>
					</div>
				</div>
			</Card>
		</section>

		<Divider class="section-rule" variant="solid" :size="2" />

		<section class="section rc-pinned-section" ref="pinSection">
			<div class="section-head">
				<h2>三步，收进一个窗口</h2>
				<p>
					过去给 PDF 调色阶，要先拆成图片、再逐页调整，最后合并回 PDF——步骤多到抓狂。<br />
					而 Reclarify 把这一整套收进一个应用。
				</p>
			</div>

			<!-- GSAP ScrollTrigger pins the WHOLE section while scroll drives fig1→fig2. -->
			<div class="rc-curtain-pin">
				<Card shape="round" class="rc-figure-card">
					<figure class="rc-curtain">
						<img class="rc-curtain-base" :src="fig1Src" alt="没有 Reclarify：拆分 → 用 Photoshop 逐页调整 → 合并" @load="onFigLoad" />
						<img
							class="rc-curtain-top"
							:src="fig2Src"
							alt="用 Reclarify：一个应用程序搞定"
							:style="{ clipPath: `inset(0 ${(1 - reveal) * 100}% 0 0)` }"
							@load="onFigLoad"
						/>
						<!-- Boundary marker at the true wipe edge (fig2's right edge): gray
						     solid line + a carousel-style right indicator, moving with progress. -->
						<div
							v-show="reveal > 0.001 && reveal < 0.999"
							class="rc-curtain-edge"
							:style="{ left: `${reveal * 100}%` }"
							aria-hidden="true"
						>
							<span class="rc-curtain-arrow" :style="{ '--ico': `url(${angleRight})` }" aria-hidden="true"></span>
						</div>
					</figure>
				</Card>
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

		<Divider class="section-rule" variant="solid" :size="2" />

		<section class="section">
			<div class="section-head">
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

		<Divider class="section-rule" variant="solid" :size="2" />

		<section class="section rc-howto">
			<div class="section-head">
				<h2>使用方法</h2>
				<p>四步搞定：打开、调色、渲染、保存。</p>
			</div>

			<div class="rc-steps">
				<template v-for="(step, i) in steps" :key="i">
					<div class="rc-step">
						<span class="rc-step-no">{{ i + 1 }}</span>
						<div>
							<h3>{{ step.title }}</h3>
							<p>{{ step.desc }}</p>
						</div>
					</div>
					<div v-if="i < steps.length - 1" class="rc-step-arrow" aria-hidden="true">
						<img class="rc-step-arrow-img" :src="downArrow" alt="" />
					</div>
				</template>
			</div>
		</section>

		<Divider class="section-rule" variant="solid" :size="2" />

		<section class="section rc-faq">
			<div class="section-head">
				<h2>常见问题</h2>
				<p>关于使用与输出效果的常见问题。</p>
			</div>

			<div class="rc-faq-list">
				<Collapse class="rc-faq-collapse" variant="line" expand-icon-placement="right">
					<CollapseItem v-for="(q, i) in faqs" :key="q.q" :index="i" :title="q.q">
						<p class="rc-faq-answer">{{ q.a }}</p>
					</CollapseItem>
				</Collapse>
			</div>
		</section>

		<section class="section cta">
			<Card shape="round">
				<div class="cta-body">
					<h2>就绪，解压即用</h2>
					<p>仅支持 Windows 10 / 11（64 位），无需安装。开源项目，欢迎 Star 与反馈。</p>
					<DownloadActions
						:is-supported="isSupported"
						:download-label="downloadLabel"
						:releases-url="releasesUrl"
						github-label="查看源码"
						@download="download"
					/>
				</div>
			</Card>
		</section>
	</main>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { Card, Collapse, CollapseItem, Divider, Tag } from '@pixelium/web-vue/es'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import DownloadActions from '../components/DownloadActions.vue'

gsap.registerPlugin(ScrollTrigger)

const downArrow = `${import.meta.env.BASE_URL}icons/pixel-down-arrow.svg`
const fig1 = `${import.meta.env.BASE_URL}reclarify/fig1.png`
const fig2 = `${import.meta.env.BASE_URL}reclarify/fig2.png`
// Dark-mode variants (inverted brightness) for the curtain figures.
const fig1Dark = `${import.meta.env.BASE_URL}reclarify/fig1-dark.png`
const fig2Dark = `${import.meta.env.BASE_URL}reclarify/fig2-dark.png`

// Reactive dark-mode state: the site theme is applied as a `dark`/`light`
// class on <html> by the shared NavBar, so watch that class.
const isDark = ref(false)
let themeObserver: MutationObserver | null = null
function readThemeClass() {
	isDark.value = document.documentElement.classList.contains('dark')
}

// Pixel icons from the component library's icon set (@hackernoon/pixel-icon-library),
// used as CSS masks so they inherit currentColor and match the pixel style.
const angleLeft = `${import.meta.env.BASE_URL}icons/angle-left.svg`
const angleRight = `${import.meta.env.BASE_URL}icons/angle-right.svg`

// Helper: build an inline mask style for a pixel icon URL.
function maskStyle(url: string) {
	return { maskImage: `url(${url})`, WebkitMaskImage: `url(${url})` }
}

// Curtain figures pick the dark (inverted) variant when the site is dark.
const fig1Src = computed(() => (isDark.value ? fig1Dark : fig1))
const fig2Src = computed(() => (isDark.value ? fig2Dark : fig2))

// ---- hero screenshot carousel: 启动 → 编辑 → 完成 ----
const shots = [
	{ label: '启动', src: `${import.meta.env.BASE_URL}reclarify/app_start.png` },
	{ label: '编辑', src: `${import.meta.env.BASE_URL}reclarify/app_editor.png` },
	{ label: '完成', src: `${import.meta.env.BASE_URL}reclarify/app_done.png` }
]
const activeShot = ref(0)
let carouselTimer: ReturnType<typeof setInterval> | null = null

function gotoShot(i: number) {
	activeShot.value = (i + shots.length) % shots.length
	restartCarousel()
}
function prevShot() {
	gotoShot(activeShot.value - 1)
}
function nextShot() {
	gotoShot(activeShot.value + 1)
}
function restartCarousel() {
	if (carouselTimer) clearInterval(carouselTimer)
	carouselTimer = setInterval(() => {
		activeShot.value = (activeShot.value + 1) % shots.length
	}, 2000)
}

// ---- curtain figure: pinned scroll-jack via GSAP ScrollTrigger (approach B) ----
// GSAP ScrollTrigger pins the WHOLE 「三步」section once the hero carousel leaves
// the viewport, scrubbing `reveal` 0→1 as the user scrolls. Reverses on scroll up.
const pinSection = ref<HTMLElement | null>(null)
const carouselSection = ref<HTMLElement | null>(null)
const reveal = ref(0)
let stInstance: ScrollTrigger | null = null
const PIN_DISTANCE = 900 // px of extra scroll the pinned section occupies (how long you "push")



const REPO = 'AkisuzuLightz/Reclarify'
const releasesUrl = `https://github.com/${REPO}/releases`

type ReleaseAsset = { name: string; browser_download_url: string }

// Latest release version + assets, fetched live from the GitHub API.
// Falls back to a known version if the request fails (offline / rate limit).
const version = ref('v0.3.3')
const assets = ref<ReleaseAsset[]>([])

// ---- current system detection ----
type OsKey = 'windows' | 'macos' | 'linux' | 'unknown'

function detectOs(): OsKey {
	const nav = navigator as Navigator & { userAgentData?: { platform?: string } }
	const uaData = (nav.userAgentData?.platform || '').toLowerCase()
	const ua = navigator.userAgent.toLowerCase()
	const plat = (navigator.platform || '').toLowerCase()
	const hay = `${uaData} ${ua} ${plat}`
	// Check non-Windows first so a stale "Win32" platform can't override an
	// explicit Mac/Linux user agent.
	if (/mac os|macintosh|macintel|\bmac\b/.test(hay)) return 'macos'
	if (/linux|x11|android/.test(hay)) return 'linux'
	if (/windows|win32|win64|\bwin\b/.test(hay)) return 'windows'
	return 'unknown'
}

const os = detectOs()

// Reclarify is Windows x64 only. Pick the asset whose filename matches the
// current system; otherwise fall back to any Windows build.
function pickAsset(): ReleaseAsset | null {
	const list = assets.value
	if (!list.length) return null
	const osTokens: Record<OsKey, RegExp> = {
		windows: /win|windows|x64|setup|\.exe|\.zip/i,
		macos: /mac|macos|darwin|dmg/i,
		linux: /linux|appimage|\.deb|\.tar/i,
		unknown: /win|windows|x64/i
	}
	const rx = osTokens[os]
	// Prefer a zip/exe/installer asset matching the platform token.
	const match = list.find((a) => rx.test(a.name) && /\.(zip|exe|msi|dmg|appimage|deb|tar\.gz)$/i.test(a.name))
	if (match) return match
	// Fallback: the first archive-like asset.
	return list.find((a) => /\.(zip|exe|msi|dmg|appimage|deb|tar\.gz)$/i.test(a.name)) || null
}

const isSupported = computed(() => os === 'windows')

// Available: "下载最新版". Unavailable: "暂不支持您的系统" (button gray + disabled).
const downloadLabel = computed(() => (isSupported.value ? '下载最新版' : '暂不支持您的系统'))

function triggerDownload(url: string) {
	const a = document.createElement('a')
	a.href = url
	a.rel = 'noopener'
	document.body.appendChild(a)
	a.click()
	a.remove()
}

function download() {
	const asset = pickAsset()
	if (asset) {
		triggerDownload(asset.browser_download_url)
		return
	}
	// No compatible asset resolved — send to the releases page.
	window.open(releasesUrl, '_blank', 'noopener')
}

async function loadRelease() {
	try {
		const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
			headers: { Accept: 'application/vnd.github+json' }
		})
		if (!res.ok) return
		const data = (await res.json()) as { tag_name?: string; assets?: ReleaseAsset[] }
		if (data.tag_name) version.value = data.tag_name
		if (Array.isArray(data.assets)) {
			assets.value = data.assets.map((a) => ({ name: a.name, browser_download_url: a.browser_download_url }))
		}
	} catch {
		// Keep the fallback version silently.
	}
}

// Build (or refresh) the pinned ScrollTrigger after layout + images settle.
let figsLoaded = 0
function initScrollTrigger() {
	if (!pinSection.value || !carouselSection.value) return
	if (stInstance) {
		stInstance.refresh()
		return
	}
	stInstance = ScrollTrigger.create({
		trigger: carouselSection.value,
		start: 'bottom top',
		end: `+=${PIN_DISTANCE}`,
		pin: pinSection.value,
		pinSpacing: true,
		scrub: true,
		onUpdate: (self) => {
			reveal.value = self.progress
		}
	})
}
// Wait until both curtain images have loaded (their height determines the pin
// position). Until then the images are 0-height and ScrollTrigger would mismeasure.
function onFigLoad() {
	figsLoaded++
	if (figsLoaded >= 2) {
		nextTick(initScrollTrigger)
	}
}

onMounted(() => {
	loadRelease()
	restartCarousel()
	readThemeClass()
	themeObserver = new MutationObserver(readThemeClass)
	themeObserver.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ['class']
	})
	// Also init on nextTick in case images are cached (already loaded, no @load fires).
	nextTick(() => {
		initScrollTrigger()
	})
})

onBeforeUnmount(() => {
	if (carouselTimer) clearInterval(carouselTimer)
	themeObserver?.disconnect()
	themeObserver = null
	if (stInstance) {
		stInstance.kill()
		stInstance = null
	}
})

const logo = `${import.meta.env.BASE_URL}reclarify/logo.svg`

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

// 常见问题 —— 摘自 Reclarify 仓库的 README「常见问题」。
const faqs = [
	{
		q: '文字无法搜索、复制？',
		a: '这是设计使然。每页被渲染成图片，换取跨设备一致的显示效果。'
	},
	{
		q: '文件比原来大？',
		a: '图片比矢量文字占空间，纯文字的 PDF 转图后体积会明显增加。'
	},
	{
		q: '放大后文字发虚？',
		a: '预览按 150 dpi 渲染，放大到 400% 会看到插值痕迹，不影响输出质量。'
	},
	{
		q: '渲染完关掉程序，文件不见了？',
		a: '临时文件在退出时自动清理。请在关闭前把文件拖出，或点「保存到…」。'
	},
	{
		q: '预览里看不到的噪点，导出后出现了？',
		a: '预览以较低分辨率渲染，扫描件里的纸纹、灰尘和压缩噪点在缩小时被平均抹掉了；导出使用 300 dpi，这些细节会被完整保留，一旦色阶较为激进（特别是白场较低时），原本很淡的底噪就会被推到深色、显现为细小的黑点。处理办法：把白场调高一些（例如 235–240 而不是 225），通常就能去掉底噪；或者把黑场调低，让色阶的作用不那么激进。'
	}
]
</script>
