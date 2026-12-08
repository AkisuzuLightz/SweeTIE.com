// 构建一个真正可以双击打开的单文件版本：
// 所有 JS / CSS / 字体都内联进 dist-single/index.html，不产生任何额外请求。
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'dist-single')

await build({
	root,
	configFile: path.join(root, 'vite.config.ts'),
	base: './',
	build: {
		outDir,
		emptyOutDir: true
	},
	logLevel: 'warn'
})

const htmlPath = path.join(outDir, 'index.html')
let html = readFileSync(htmlPath, 'utf8')

// 1. 内联 CSS，并把 url(./assets/xxx.woff2) 转成 data URI
html = html.replace(
	/<link[^>]*rel="stylesheet"[^>]*href="\.?\/?(assets\/[^"]+\.css)"[^>]*>/g,
	(_, href) => {
		let css = readFileSync(path.join(outDir, href), 'utf8')
		css = css.replace(/url\(\.?\/?(assets\/[^)]+?)\)/g, (match, assetPath) => {
			const assetFile = path.join(outDir, assetPath)
			if (!existsSync(assetFile)) return match
			if (!assetPath.endsWith('.woff2')) return match
			const base64 = readFileSync(assetFile).toString('base64')
			return `url(data:font/woff2;base64,${base64})`
		})
		return `<style>\n${css}\n</style>`
	}
)

// 2. 内联入口 JS（单 chunk，没有外部依赖）
html = html.replace(
	/<script[^>]*type="module"[^>]*src="\.?\/?(assets\/[^"]+\.js)"[^>]*><\/script>/g,
	(_, src) => {
		const js = readFileSync(path.join(outDir, src), 'utf8').replace(/<\/script/gi, '<\\/script')
		return `<script type="module">\n${js}\n</script>`
	}
)

// 3. 去掉 modulepreload 之类的多余标签
html = html.replace(/<link[^>]*rel="modulepreload"[^>]*>/g, '')

writeFileSync(htmlPath, html)
console.log(`single-file build written: ${htmlPath} (${(html.length / 1024 / 1024).toFixed(2)} MB)`)
