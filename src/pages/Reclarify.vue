<template>
	<main class="reclarify">
		<section class="rc-hero">
			<Tag variant="outline" theme="success" shape="round" size="small">PDF 色阶工具 · {{ version }}</Tag>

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

			<div class="rc-actions">
				<div class="rc-download-group">
					<button
						type="button"
						class="rc-btn rc-btn-primary"
						:class="{ 'rc-btn-disabled': !isSupported }"
						:disabled="!isSupported"
						@click="download"
					>
						{{ downloadLabel }}
					</button>
					<a class="rc-other-versions" :href="releasesUrl" target="_blank">所有版本</a>
				</div>
				<a class="rc-btn rc-btn-outline" href="https://github.com/AkisuzuLightz/Reclarify" target="_blank"
					>前往 GitHub</a
				>
			</div>

			<p v-if="note" class="rc-download-note">{{ note }}</p>
		</section>

		<section class="section rc-shot-section">
			<Card shape="round" class="rc-shot-card">
				<img class="rc-shot" :src="editorShot" alt="Reclarify 主界面：左侧缩略图、中间预览、右侧色阶调节" />
			</Card>
		</section>

		<section class="section">
			<div class="section-head">
				<Divider class="section-rule" variant="dotted" :size="2" />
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
				<Divider class="section-rule" variant="dotted" :size="2" />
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
				<Divider class="section-rule" variant="dotted" :size="2" />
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
						<ChevronUpIcon class="rc-step-arrow-ico" />
					</div>
				</template>
			</div>
		</section>

		<section class="section cta">
			<Card shape="round">
				<div class="cta-body">
					<h2>就绪，解压即用</h2>
					<p>仅支持 Windows 10 / 11（64 位），无需安装。开源项目，欢迎 Star 与反馈。</p>
					<div class="rc-actions">
						<div class="rc-download-group">
							<button
								type="button"
								class="rc-btn rc-btn-primary"
								:class="{ 'rc-btn-disabled': !isSupported }"
								:disabled="!isSupported"
								@click="download"
							>
								{{ downloadLabel }}
							</button>
							<a class="rc-other-versions" :href="releasesUrl" target="_blank">所有版本</a>
						</div>
						<a class="rc-btn rc-btn-outline" href="https://github.com/AkisuzuLightz/Reclarify" target="_blank"
							>查看源码</a
						>
					</div>
				</div>
			</Card>
		</section>
	</main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Card, Divider, Tag } from '@pixelium/web-vue'
// The library's own pixel chevron icon (its internal ChevronUp uses the same asset).
import ChevronUpIcon from '@hackernoon/pixel-icon-library/icons/SVG/regular/chevron-up.svg'

const REPO = 'AkisuzuLightz/Reclarify'
const releasesUrl = `https://github.com/${REPO}/releases`

type ReleaseAsset = { name: string; browser_download_url: string }

// Latest release version + assets, fetched live from the GitHub API.
// Falls back to a known version if the request fails (offline / rate limit).
const version = ref('v0.3.3')
const assets = ref<ReleaseAsset[]>([])
const note = ref('')

// ---- current system detection ----
type OsKey = 'windows' | 'macos' | 'linux' | 'unknown'
type ArchKey = 'x64' | 'arm64' | 'x86' | 'unknown'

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

function detectArch(): ArchKey {
	const ua = navigator.userAgent.toLowerCase()
	if (/arm64|aarch64/.test(ua)) return 'arm64'
	if (/win64|x64|x86_64|wow64|amd64/.test(ua)) return 'x64'
	if (/i386|i686|x86/.test(ua)) return 'x86'
	return 'unknown'
}

const os = detectOs()
const arch = detectArch()

const osLabel = computed(() => {
	const map: Record<OsKey, string> = {
		windows: 'Windows',
		macos: 'macOS',
		linux: 'Linux',
		unknown: '你的系统'
	}
	const archMap: Record<ArchKey, string> = { x64: 'x64', arm64: 'arm64', x86: 'x86', unknown: '' }
	const a = archMap[arch]
	return map[os] + (a ? ` ${a}` : '')
})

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

// Supported: "下载 Windows x64 版". Unsupported: explain that only Windows
// 10/11 (64-bit) is available, so the button reads as an explanation and is disabled.
const downloadLabel = computed(() =>
	isSupported.value
		? `下载 ${osLabel.value} 版`
		: '仅支持 Windows 10 / 11（64 位）'
)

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
	if (os !== 'windows') {
		note.value = 'Reclarify 目前仅提供 Windows 10 / 11（64 位）版本。'
	}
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

onMounted(loadRelease)

const logo = `${import.meta.env.BASE_URL}reclarify/logo.svg`
const editorShot = `${import.meta.env.BASE_URL}reclarify/app_editor.png`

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
