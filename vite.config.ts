import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import Vue from '@vitejs/plugin-vue'
import Markdown from 'unplugin-vue-markdown/vite'
import viteSvgLoader from './plugin/svg-loader'

const root = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
	// Project pages are served from https://<user>.github.io/SweeTIE.com/
	base: '/SweeTIE.com/',
	plugins: [
		// .md files are compiled to Vue components; each gets a default
		// <div class="markdown-body"> wrapper (styled in src/style-md.css).
		Vue({ include: [/\.vue$/, /\.md$/] }),
		Markdown(),
		viteSvgLoader({ iconsFile: path.join(root, 'plugin/pixelium-icons.txt') })
	],
	server: {
		host: '127.0.0.1',
		port: 5180,
		strictPort: true,
		watch: {
			// Editors may write through temporary directories; watching them
			// can throw EBUSY on Windows.
			ignored: ['**/*.tmpdir/**', '**/*.tmp/**']
		}
	},
	build: {
		outDir: path.resolve(root, 'dist'),
		emptyOutDir: true
	}
})
