// One-click Cloudflare Pages deploy: build with the site at the domain root
// (base `/`), then force-push the built output to an orphan `cloudflare` branch.
// The Cloudflare Pages project uses Git integration on that branch with
// Production branch `cloudflare`, Build command blank, Build output directory `/`.
//
// Usage:  pnpm deploy:cloudflare
//
// Why local build: the Pixelium component library is a sibling directory
// (../pixelium-design-0.2.3-alpha) that exists only on this machine, not in CI
// or the repo. GitHub Pages (`pnpm deploy`) keeps building with its
// `/SweeTIE.com/` base; this script only changes the base for this build.
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, cpSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const REMOTE = 'https://github.com/AkisuzuLightz/SweeTIE.com.git'
const BRANCH = 'cloudflare'

function run(cmd, args, opts = {}) {
	// On Windows, .cmd shims (pnpm.cmd) require a shell to execute.
	const useShell = opts.shell ?? (process.platform === 'win32' && /\.cmd$/i.test(cmd))
	const res = spawnSync(cmd, args, { cwd: opts.cwd || root, stdio: 'inherit', shell: useShell })
	if (res.status !== 0) {
		throw new Error(`Command failed: ${cmd} ${args.join(' ')}`)
	}
}

function main() {
	console.log('▶ 1/3 构建 Cloudflare 版本 (vite build --base=/)…')
	run(process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm', ['exec', 'vite', 'build', '--base=/'])

	const dist = path.join(root, 'dist')
	const deploy = mkdtempSync(path.join(tmpdir(), 'sweetie-cloudflare-'))
	console.log('▶ 2/3 准备 cloudflare 分支内容…')

	// Copy built output. Cloudflare Pages does not need (and ignores) .nojekyll.
	cpSync(dist, deploy, { recursive: true })

	// Defensive .gitignore: this branch is build output only, never source.
	writeFileSync(
		path.join(deploy, '.gitignore'),
		'node_modules/\ndist/\ndist-single/\n.env\n.env.*\n*.log\n'
	)

	// Cloudflare Pages serves 404.html for unknown paths. The site lives at the
	// domain root here (base `/`), so a real path like /Reclarify is translated
	// to /#/Reclarify — the same fallback as GitHub Pages.
	const notFoundHtml = `<!doctype html>
<html lang="zh-CN">
	<head>
		<meta charset="UTF-8" />
		<title>SweeTIE.com</title>
		<script>
			(function () {
				var path = location.pathname || '/'
				var hash = location.hash.replace(/^#/, '')
				if (!hash) {
					var lower = path.toLowerCase()
					location.replace('/#' + (lower === '/home' || lower === '/home/' ? '/' : path))
				}
			})()
		</script>
	</head>
	<body>
		<div id="app"></div>
	</body>
</html>
`
	writeFileSync(path.join(deploy, '404.html'), notFoundHtml)

	// Fresh orphan commit on cloudflare.
	const git = (args) => run('git', args, { cwd: deploy })
	git(['init', '-q'])
	git(['checkout', '-q', '-b', BRANCH])
	git(['add', '-A'])
	git([
		'-c', 'user.name=AkisuzuLightz',
		'-c', 'user.email=AkisuzuLightz@Gmail.com',
		'commit', '-q', '-m', `deploy: ${new Date().toISOString()}`
	])
	git(['remote', 'add', 'origin', REMOTE])

	console.log('▶ 3/3 推送 cloudflare 分支…')
	git(['push', '-f', 'origin', BRANCH])

	rmSync(deploy, { recursive: true, force: true })

	console.log('\n✅ Cloudflare 分支已更新。Cloudflare Pages 设置：Production branch = cloudflare，Build command 留空，Build output directory = /')
}

try {
	main()
} catch (e) {
	console.error('\n❌ Cloudflare 部署失败：', e.message)
	process.exit(1)
}
