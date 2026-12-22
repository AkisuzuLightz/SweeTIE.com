// One-click deploy: build the site, then force-push the built output to the
// `gh-pages` branch, which GitHub Pages serves.
//
// Usage:  pnpm deploy   (or double-click deploy.cmd on Windows)
//
// Why local build: the Pixelium component library is a sibling directory
// (../pixelium-design-0.2.3-alpha) that exists only on this machine, not in CI
// or the repo. So we build here and publish the result to gh-pages.
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, cpSync, writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const REMOTE = 'https://github.com/AkisuzuLightz/SweeTIE.com.git'
const BRANCH = 'gh-pages'

function run(cmd, args, opts = {}) {
	// On Windows, .cmd shims (pnpm.cmd) require a shell to execute.
	const useShell = opts.shell ?? (process.platform === 'win32' && /\.cmd$/i.test(cmd))
	const res = spawnSync(cmd, args, { cwd: opts.cwd || root, stdio: 'inherit', shell: useShell })
	if (res.status !== 0) {
		throw new Error(`Command failed: ${cmd} ${args.join(' ')}`)
	}
}

function main() {
	console.log('▶ 1/3 构建 (pnpm build)…')
	run(process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm', ['build'])

	const dist = path.join(root, 'dist')
	const deploy = mkdtempSync(path.join(tmpdir(), 'sweetie-ghpages-'))
	console.log('▶ 2/3 准备 gh-pages 内容…')

	// Copy built output, ensure .nojekyll exists.
	cpSync(dist, deploy, { recursive: true })
	writeFileSync(path.join(deploy, '.nojekyll'), '')

	// Defensive .gitignore on the deployed branch too: even though gh-pages is
	// build output, if anyone ever runs `git add -A` here it must NOT pick up
	// node_modules/dist. (Root cause of a past accident.)
	writeFileSync(
		path.join(deploy, '.gitignore'),
		'node_modules/\ndist/\ndist-single/\n.env\n.env.*\n*.log\n'
	)

	// GitHub Pages 404 fallback: serve the SPA for unknown deep paths, and
	// translate a real path (e.g. /SweeTIE.com/Reclarify) into the hash route so
	// `/Reclarify` (no '#') lands on the page too.
	const base = (process.env.PUBLIC_BASE || '/SweeTIE.com/').replace(/\/$/, '')
	const notFoundHtml = `<!doctype html>
<html lang="zh-CN">
	<head>
		<meta charset="UTF-8" />
		<title>SweeTIE.com</title>
		<script>
			(function () {
				var base = ${JSON.stringify(base)}
				var path = location.pathname.slice(base.length) || '/'
				var hash = location.hash.replace(/^#/, '')
				if (!hash) {
					// Map real path -> hash route (e.g. /Home -> #/, /Reclarify -> #/Reclarify)
					var lower = path.toLowerCase()
					location.replace(base + '/#' + (lower === '/home' || lower === '/home/' ? '/' : path))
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

	// Fresh orphan commit on gh-pages.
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

	console.log('▶ 3/3 推送 gh-pages…')
	git(['push', '-f', 'origin', BRANCH])

	rmSync(deploy, { recursive: true, force: true })

	// Safety: never leave the working repo checked out on gh-pages. If it
	// somehow ended up there, switch back to main.
	const cur = spawnSync('git', ['branch', '--show-current'], { cwd: root, encoding: 'utf8' })
	const branch = (cur.stdout || '').trim()
	if (branch === BRANCH) {
		run('git', ['checkout', 'main'])
		console.log('（已切回 main 分支）')
	}

	console.log('\n✅ 部署完成。稍等 1–2 分钟，访问 https://akisuzulightz.github.io/SweeTIE.com/')
}

try {
	main()
} catch (e) {
	console.error('\n❌ 部署失败：', e.message)
	process.exit(1)
}
