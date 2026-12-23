<template>
	<main class="color-delta">
		<div class="cd-backdrop" aria-hidden="true">
			<img class="cd-backdrop-img" :src="heroImage" alt="" />
		</div>

		<section class="cd-hero">
			<div class="cd-hero-content">
				<Tag class="cd-version-tag" color="#ffffff" variant="outline" shape="round" size="small">
					Illustrator 色差偏移面板 · {{ version }}
				</Tag>
				<h1 class="cd-wordmark"><img :src="logo" alt="Color Delta" /></h1>
				<p class="cd-tagline">属于专业设计师的精准调色家</p>

				<div class="cd-hero-body">
					<p class="cd-lead">
						Color Delta 是 Adobe Illustrator 的色差取样与偏移面板。<br />
						它搬的是<strong>色差</strong>，不是颜色——取两个对象的 Δ 原样叠加到其他对象上，<br class="cd-break-wide" />
						保留各自的明暗关系，只让整体朝同一个色彩倾向挪一格。
					</p>

					<div class="cd-actions">
						<div class="cd-download-group">
							<Button color="#c92a63" size="large" @click="download">下载最新版</Button>
							<Link class="cd-other-versions" color="#c92a63" variant="normal" :href="releasesUrl" target="_blank">所有版本</Link>
						</div>
						<Button color="#c92a63" variant="outline" size="large" @click="openRepo">前往 GitHub ↗</Button>
					</div>
				</div>
			</div>
		</section>

		<Divider class="section-rule" variant="solid" :size="2" />

		<section class="section cd-concept">
			<div class="section-head">
				<h2>搬的是<em class="cd-grad-text">色差</em>，不是颜色</h2>
				<p>不是把对象改成目标色，而是把一份色差应用到更多对象上。</p>
			</div>

			<div class="cd-compare">
				<Card shape="round" class="cd-compare-card">
					<p>
						<span class="cd-compare-tag">吸管</span>解决「变成什么」——从画布取色，把对象<strong>变成</strong>目标色。
					</p>
				</Card>
				<Card shape="round" class="cd-compare-card">
					<p>
						<span class="cd-compare-tag">重新着色</span>也解决「变成什么」——按 Illustrator 的规则重新分配颜色。
					</p>
				</Card>
				<Card shape="round" class="cd-compare-card cd-compare-hi">
					<p>
						<span class="cd-compare-tag">Color Delta</span>只关心「偏了多少」——每个对象保留自己的明暗，整体<strong>偏移</strong>同一份 ΔC。
					</p>
				</Card>
			</div>

			<Card shape="round" class="cd-lab">
				<div class="cd-lab-inner">
					<div class="cd-lab-head">
						<h3>色差试算 <span class="cd-lab-mode">RGB</span></h3>
						<Button color="#c92a63" size="small" variant="outline" @click="resetLab">↺ 重置为示例</Button>
					</div>

					<div class="cd-lab-pickers">
						<Card shape="round" class="cd-pick" :bordered="false">
							<span class="cd-pick-role">源色彩 <span class="cd-pick-var">C<sub>source</sub></span></span>
							<ColorPicker
								v-model="sourcePicker"
								class="cd-pick-color"
								mode="rgb"
								size="large"
								shape="round"
								:include-alpha="false"
								aria-label="源色彩"
							/>
						</Card>
						<Card shape="round" class="cd-pick" :bordered="false">
							<span class="cd-pick-role">目标色彩 <span class="cd-pick-var">C<sub>target</sub></span></span>
							<ColorPicker
								v-model="targetPicker"
								class="cd-pick-color"
								mode="rgb"
								size="large"
								shape="round"
								:include-alpha="false"
								aria-label="目标色彩"
							/>
						</Card>
						<Card shape="round" class="cd-pick" :bordered="false">
							<span class="cd-pick-role">旧对象色彩 <span class="cd-pick-var">C<sub>old</sub></span></span>
							<ColorPicker
								v-model="oldPicker"
								class="cd-pick-color"
								mode="rgb"
								size="large"
								shape="round"
								:include-alpha="false"
								aria-label="旧对象色彩"
							/>
						</Card>
					</div>

					<div class="cd-equation" aria-live="polite">
						<div class="cd-eq-line">
							<span class="cd-eq-name">ΔC</span>
							<span class="cd-eq-sym">=</span>
							<span class="cd-eq-name">C<sub>target</sub> − C<sub>source</sub></span>
							<span class="cd-eq-sym">=</span>
							<span class="cd-chan"><i>R</i><b>{{ signed(delta[0]) }}</b></span>
							<span class="cd-chan"><i>G</i><b>{{ signed(delta[1]) }}</b></span>
							<span class="cd-chan"><i>B</i><b>{{ signed(delta[2]) }}</b></span>
						</div>
						<div class="cd-eq-line">
							<span class="cd-eq-name">C<sub>new</sub></span>
							<span class="cd-eq-sym">=</span>
							<span class="cd-eq-name">C<sub>old</sub> + ΔC</span>
							<span class="cd-eq-sym">=</span>
							<span class="cd-eq-swatch" :style="{ backgroundColor: newHex }" aria-hidden="true"></span>
							<code class="cd-eq-result">{{ newHex }}</code>
							<span class="cd-eq-rgb">RGB {{ newRgb.join(', ') }}</span>
							<span v-if="clamped" class="cd-eq-clamp">已按 0–255 截断</span>
						</div>
					</div>
				</div>
			</Card>

			<p class="cd-lab-caption">
				此演示仅计算 RGB 通道的差值。Color Delta 还支持 HSB、CMYK、Lab，可单独开关通道、手改差值，或一次复制四套差值。
			</p>
		</section>

		<Divider class="section-rule" variant="solid" :size="2" />

		<section class="section cd-modes-section">
			<div class="section-head">
				<h2>四种色彩模式</h2>
				<p>同一份色差，可以用 RGB、HSB、CMYK 或 Lab 表示。选一个模式，看同一组示例的另一种读法。</p>
			</div>

			<Tab v-model:active="activeMode" class="cd-mode-tabs" justify="center" :tab-min-width="80">
				<TabPanel v-for="m in modes" :key="m.key" :index="m.key" :title="m.name">
					<Card shape="round" :class="['cd-mode-panel', `is-${m.key}`]">
						<div class="cd-mode-panel-inner">
							<div class="cd-mode-intro">
								<span class="cd-mode-code">{{ m.name }}</span>
								<p class="cd-mode-desc">{{ m.desc }}</p>
								<Tag class="cd-mode-tag" size="small" shape="round" variant="plain" color="#ff8fb3">{{ m.tag }}</Tag>
							</div>
							<div class="cd-mode-readout">
								<p class="cd-mode-readout-label">同一份 ΔC 的 {{ m.name }} 写法</p>
								<div class="cd-mode-values">
									<span v-for="(ch, i) in m.channels" :key="ch" class="cd-chan">
										<i>{{ ch }}</i><b>{{ m.delta[i] }}</b>
									</span>
								</div>
								<p class="cd-mode-result">新对象 → <strong>{{ m.result }}</strong></p>
								<p class="cd-mode-sampleline">同一组 README 示例：源 #FFCC00 → 目标 #FFB400 · 旧对象 #0066FF</p>
							</div>
						</div>
					</Card>
				</TabPanel>
			</Tab>
		</section>

		<Divider class="section-rule" variant="solid" :size="2" />

		<section class="section cd-details">
			<div class="section-head">
				<h2>六个面板细节</h2>
				<p>从通道开关到状态栏，六处常用的面板细节。</p>
			</div>

			<div class="cd-toolkit-grid">
				<Card
					v-for="(t, i) in toolkit"
					:key="t.title"
					shape="round"
					class="cd-tile"
					:class="{ 'cd-tile--wide': i === 0, 'cd-tile--full': i === 5 }"
				>
					<div class="cd-tile-inner">
						<span class="cd-tile-ico" aria-hidden="true"><Icon :size="18"><component :is="t.icon" /></Icon></span>
						<div class="cd-tile-copy">
							<h3>{{ t.title }}</h3>
							<p>{{ t.desc }}</p>
						</div>
						<span class="cd-tile-no" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
					</div>
				</Card>
			</div>
		</section>

		<Divider class="section-rule" variant="solid" :size="2" />

		<section class="section cd-howto">
			<div class="section-head">
				<h2>使用方法</h2>
				<p>依次完成取样、计算、应用。改错了，随时 Ctrl+Z 撤销。</p>
			</div>

			<div class="cd-howto-layout">
				<Card shape="round" class="cd-preview-card">
					<figure class="cd-preview">
						<img
							class="cd-preview-img"
							:src="previewImage"
							alt="Color Delta 面板界面：取样、差值、应用三区与底部状态栏"
							width="290"
							height="606"
						/>
						<figcaption class="cd-preview-cap">Color Delta 面板</figcaption>
					</figure>
				</Card>

				<ol class="cd-steps cd-steps--stacked">
					<template v-for="(s, i) in steps" :key="s.title">
						<li class="cd-step-item">
							<Card shape="round" class="cd-step">
								<span class="cd-step-ico" aria-hidden="true"><span :style="maskStyle(s.icon)"></span></span>
								<h3>{{ s.title }}</h3>
								<p>{{ s.desc }}</p>
							</Card>
						</li>
						<li v-if="i < steps.length - 1" class="cd-step-arrow" aria-hidden="true">
							<img class="cd-step-arrow-img" :src="downArrow" alt="" />
						</li>
					</template>
				</ol>
			</div>
		</section>

		<Divider class="section-rule" variant="solid" :size="2" />

		<section class="section cd-install">
			<div class="section-head">
				<h2>安装到 Illustrator</h2>
				<p>无需安装程序或账号，下载后选择一种方式加载脚本。</p>
			</div>

			<div class="cd-install-grid">
				<Card shape="round" class="cd-spec-card">
					<div class="cd-spec">
						<div class="cd-spec-art" aria-hidden="true">
							<span class="cd-spec-pixels">
								<span
									v-for="(color, i) in specPixels"
									:key="i"
									class="cd-spec-pixel"
									:style="{ backgroundColor: color }"
								></span>
							</span>
							<img class="cd-spec-ai" :src="illustratorIcon" alt="" />
						</div>
						<p class="cd-spec-title">环境要求</p>
						<dl class="cd-spec-list">
							<div><dt>系统</dt><dd>Windows / macOS</dd></div>
							<div><dt>应用</dt><dd>Adobe Illustrator CC 2019 – 2026</dd></div>
						</dl>
					</div>
				</Card>

				<div class="cd-ways">
					<Card shape="round" class="cd-way">
						<h3><span class="cd-way-badge">长期使用</span>放进脚本文件夹</h3>
						<p>
							把 <code>Color Delta.jsx</code> 复制到 Illustrator 的脚本文件夹并重启 Illustrator，
							之后从 <code>文件 → 脚本 → Color Delta</code> 运行。
						</p>
						<p class="cd-path">
							<span class="cd-path-os">Windows</span><code>&lt;安装目录&gt;\Adobe Illustrator 2026\Presets\zh_CN\脚本\</code>
						</p>
						<p class="cd-path">
							<span class="cd-path-os">macOS</span><code>/Applications/Adobe Illustrator 2026/Presets.localized/zh_CN/脚本/</code>
						</p>
					</Card>
					<Card shape="round" class="cd-way">
						<h3><span class="cd-way-badge">临时使用</span>直接运行脚本</h3>
						<p>
							在 Illustrator 中依次选择 <code>文件 → 脚本 → 其他脚本…</code>，选中下载的
							<code>Color Delta.jsx</code>，点击打开即可。
						</p>
					</Card>
				</div>
			</div>
		</section>

		<Divider class="section-rule" variant="solid" :size="2" />

		<section class="section cd-faq">
			<div class="section-head">
				<h2>常见问题</h2>
				<p>关于使用、兼容性与限制的常见问题。</p>
			</div>

			<div class="cd-faq-list">
				<Collapse class="cd-faq-collapse" variant="line" expand-icon-placement="right">
					<CollapseItem v-for="(q, i) in faqs" :key="q.q" :index="i" :title="q.q">
						<p class="cd-faq-answer">{{ q.a }}</p>
					</CollapseItem>
				</Collapse>
			</div>
		</section>

		<section class="section cd-cta">
			<Card shape="round" class="cd-cta-card">
				<div class="cd-cta-body">
					<span class="cd-cta-glyph" aria-hidden="true">Δ</span>
					<h2>开始使用 Color Delta</h2>
					<div class="cd-actions">
						<div class="cd-download-group">
							<Button color="#c92a63" size="large" @click="download">下载最新版</Button>
							<Link class="cd-other-versions" color="#c92a63" variant="normal" :href="releasesUrl" target="_blank">所有版本</Link>
						</div>
						<Button color="#c92a63" variant="outline" size="large" @click="openRepo">查看源码 ↗</Button>
					</div>
				</div>
			</Card>
		</section>
	</main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Component } from 'vue'
import { Button, Card, Collapse, CollapseItem, ColorPicker, Divider, Icon, Link, Tab, TabPanel, Tag } from '@pixelium/web-vue/es'
import IconChannel from 'pixelarticons/svg/sliders.svg'
import IconPaint from 'pixelarticons/svg/art-text.svg'
import IconSwatch from 'pixelarticons/svg/colors-swatch.svg'
import IconCopy from 'pixelarticons/svg/copy.svg'
import IconInfo from 'pixelarticons/svg/info-box.svg'
import IconSave from 'pixelarticons/svg/save.svg'

const BASE = import.meta.env.BASE_URL

const logo = `${BASE}color-delta/logo.svg`
const heroImage = `${BASE}color-delta/hero.png`
const previewImage = `${BASE}color-delta/preview.png`
const illustratorIcon = `${BASE}color-delta/illustrator.svg`
const downArrow = `${BASE}icons/pixel-down-arrow.svg`

const REPO = 'AkisuzuLightz/Color-Delta'
const repoUrl = `https://github.com/${REPO}`
const releasesUrl = `${repoUrl}/releases`

type ReleaseAsset = { name: string; browser_download_url: string }

// Latest release comes live from GitHub; fall back to the current version
// when offline or rate-limited.
const version = ref('v0.10.3')
const assets = ref<ReleaseAsset[]>([])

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

function download() {
	const asset = assets.value.find((a) => /\.jsx$/i.test(a.name))
	if (asset) {
		const a = document.createElement('a')
		a.href = asset.browser_download_url
		a.rel = 'noopener'
		document.body.appendChild(a)
		a.click()
		a.remove()
		return
	}
	window.open(releasesUrl, '_blank', 'noopener')
}

function openRepo() {
	window.open(repoUrl, '_blank', 'noopener')
}

onMounted(loadRelease)

// ---- interactive RGB delta lab ----
type RGB = [number, number, number]

const LAB_DEFAULTS = { source: '#ffcc00', target: '#ffb400', old: '#0066ff' }
const sourceHex = ref(LAB_DEFAULTS.source)
const targetHex = ref(LAB_DEFAULTS.target)
const oldHex = ref(LAB_DEFAULTS.old)

function hexToRgb(hex: string): RGB {
	const h = hex.replace('#', '')
	return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

function rgbToHex(r: number, g: number, b: number): string {
	const to = (n: number) =>
		Math.max(0, Math.min(255, Math.round(n)))
			.toString(16)
			.padStart(2, '0')
			.toUpperCase()
	return `#${to(r)}${to(g)}${to(b)}`
}

const sourceRgb = computed(() => hexToRgb(sourceHex.value))
const targetRgb = computed(() => hexToRgb(targetHex.value))
const oldRgb = computed(() => hexToRgb(oldHex.value))
const delta = computed<RGB>(() => [
	targetRgb.value[0] - sourceRgb.value[0],
	targetRgb.value[1] - sourceRgb.value[1],
	targetRgb.value[2] - sourceRgb.value[2]
])
const rawNew = computed<RGB>(() => [
	oldRgb.value[0] + delta.value[0],
	oldRgb.value[1] + delta.value[1],
	oldRgb.value[2] + delta.value[2]
])
const clamped = computed(() => rawNew.value.some((n) => n < 0 || n > 255))
const newRgb = computed<RGB>(() => rawNew.value.map((n) => Math.min(255, Math.max(0, n))) as RGB)
const newHex = computed(() => rgbToHex(...newRgb.value))

// Pixelium ColorPicker works in rgb() strings; keep hex as the source of truth for the math.
function toCssRgb(rgb: RGB): string {
	return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`
}

function cssRgbToHex(value: string): string {
	const nums = (value.match(/[\d.]+/g) || []).map(Number)
	return nums.length >= 3 ? rgbToHex(nums[0], nums[1], nums[2]) : value
}

const sourcePicker = computed({
	get: () => toCssRgb(sourceRgb.value),
	set: (value: string) => {
		sourceHex.value = cssRgbToHex(value)
	}
})
const targetPicker = computed({
	get: () => toCssRgb(targetRgb.value),
	set: (value: string) => {
		targetHex.value = cssRgbToHex(value)
	}
})
const oldPicker = computed({
	get: () => toCssRgb(oldRgb.value),
	set: (value: string) => {
		oldHex.value = cssRgbToHex(value)
	}
})

function signed(n: number): string {
	if (n > 0) return `+${n}`
	if (n < 0) return `−${Math.abs(n)}`
	return '0'
}

function resetLab() {
	sourceHex.value = LAB_DEFAULTS.source
	targetHex.value = LAB_DEFAULTS.target
	oldHex.value = LAB_DEFAULTS.old
}

function maskStyle(url: string) {
	return { maskImage: `url(${url})`, WebkitMaskImage: `url(${url})` }
}

// ---- page copy ----
type ToolkitItem = { icon: Component; title: string; desc: string }

const activeMode = ref('rgb')

const modes = [
	{
		key: 'rgb',
		name: 'RGB',
		tag: '与 HSB 完全无损',
		desc: '红、绿、蓝三条通道逐通道相减。与 HSB 互为公式换算，完全无损。',
		channels: ['R', 'G', 'B'],
		delta: ['0', '−24', '0'],
		result: 'RGB 0, 78, 255'
	},
	{
		key: 'hsb',
		name: 'HSB',
		tag: '与 RGB 完全无损',
		desc: '色相走最短路径，落在 ±180° 内；对纯黑（B=0）与纯灰（S=0）无意义。',
		channels: ['H', 'S', 'B'],
		delta: ['−5.65°', '0', '0'],
		result: 'RGB 0, 126, 255'
	},
	{
		key: 'cmyk',
		name: 'CMYK',
		tag: '参考色换算',
		desc: 'CMYK 对象与 CMYK 差值相加完全无损；跨模式换算经 RGB 中转，以参考色为准。',
		channels: ['C', 'M', 'Y', 'K'],
		delta: ['0', '+9.4', '0', '0'],
		result: 'CMYK 100, 69.4, 0, 0'
	},
	{
		key: 'lab',
		name: 'Lab',
		tag: '附 ΔE',
		desc: '适合做明暗与色相的感知微调；面板还会显示不带方向的色差总量 ΔE。',
		channels: ['L', 'a', 'b'],
		delta: ['−5.79', '+12.43', '−3.97'],
		result: 'RGB 41, 78, 245'
	}
]

const specPixels = [
	'#4467fc',
	'#6a5cf2',
	'#a354dd',
	'#d24ebb',
	'#f34d9a',
	'#ff6f6e',
	'#6e63f8',
	'#9b58e8',
	'#ce55c8',
	'#f45b89',
	'#ff7b52',
	'#ff9b45',
	'#c7c4ff',
	'#dca9f8',
	'#f7b2de',
	'#ffc7c5',
	'#ffd7b0',
	'#ffe7c1'
]

const toolkit: ToolkitItem[] = [
	{
		icon: IconChannel,
		title: '通道独立开关',
		desc: '每个通道都能勾选、手改数值；取消勾选就按 0 算。'
	},
	{
		icon: IconPaint,
		title: '填充、描边、文本',
		desc: '只改填充、只改描边或两者都改。文本、路径文本也有效，范围可选路径、文本、编组内。'
	},
	{
		icon: IconSwatch,
		title: '专色处理',
		desc: '跳过、转印刷色后偏移，或直接偏移专色本身。'
	},
	{
		icon: IconCopy,
		title: '复制全部差值',
		desc: '一次复制 RGB / HSB / CMYK / Lab 四套差值，并附带 ΔE。'
	},
	{
		icon: IconInfo,
		title: '状态栏提示',
		desc: '成功时显示处理数量；出错时给出 E01–E15 错误码，悬停可看原因与下一步。'
	},
	{
		icon: IconSave,
		title: '自动记住设置',
		desc: '源色、目标色、差值、模式与开关会存入 Illustrator 偏好，关闭面板或切换文档后仍然保留。'
	}
]

const steps = [
	{
		icon: `${BASE}icons/pipette.svg`,
		title: '取样',
		desc: '在画布中选中源色彩对象，点击色块下方的「取样」；目标色彩同理。多选时取最上层对象。源与目标反了，可点「⇅ 交换」。'
	},
	{
		icon: `${BASE}icons/calculator.svg`,
		title: '计算',
		desc: '点击「计算」得到 ΔC。可手改数值、取消某个通道，或切换 RGB / HSB / CMYK / Lab。取样后不会自动计算，需要点击「计算」。'
	},
	{
		icon: `${BASE}icons/paint-bucket.svg`,
		title: '应用',
		desc: '框选或按住 Shift 多选要改色的对象，点击「应用」。填充 / 描边、对象范围与专色处理可在应用前设置。'
	}
]

const faqs = [
	{
		q: '它和吸管、重新着色有什么不一样？',
		a: '吸管或填色用于把对象直接设为目标色，更快。Color Delta 保留每个对象自身的明暗关系，只把同一份色差叠加到其他对象上。'
	},
	{
		q: '应用之后，对象的色彩模式会变吗？',
		a: '不会。应用只是按当前模式的差值写回新颜色；只有选「转印刷色后偏移」处理专色时，才会把所选对象转成印刷色。'
	},
	{
		q: '关闭面板或切换文档后，取样还在吗？',
		a: '会保留。自 v0.3.5 起，源色、目标色、差值与设置都会存入 Illustrator 偏好（colordelta.preferences）。面板是全局的，切换文档后可直接在新选中的对象上应用。'
	},
	{
		q: '哪些对象会被跳过？',
		a: '渐变、图案会被跳过并计入状态栏。位图、网格、图表、符号实例、实时上色等没有可用的纯色填充，不支持；实时效果请先「对象 > 扩展外观」，复合形状要勾选「高级 · 展开复合形状」。'
	},
	{
		q: '改错了能撤销吗？',
		a: '能。Ctrl+Z（Windows）/ ⌘Z（macOS）。有时一次脚本改动需要多次撤销。'
	}
]
</script>
