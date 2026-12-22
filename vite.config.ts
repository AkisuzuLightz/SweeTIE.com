import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import Vue from '@vitejs/plugin-vue'
import VueJsx from '@vitejs/plugin-vue-jsx'
import DefineRender from '@vue-macros/define-render/vite'
import Markdown from 'unplugin-vue-markdown/vite'
import viteSvgLoader from './plugin/svg-loader'

const root = path.dirname(fileURLToPath(import.meta.url))
const nm = (name: string) => path.resolve(root, 'node_modules', name)

const libraryRoot = path.resolve(root, '../pixelium-design-0.2.3-alpha/packages/web-vue/lib')
const localeRoot = path.resolve(root, '../pixelium-design-0.2.3-alpha/packages/locale/src')

export default defineConfig({
	// Project pages are served from https://<user>.github.io/SweeTIE.com/
	base: '/SweeTIE.com/',
	plugins: [
		// .md files are compiled to Vue components; each gets a default
		// <div class="markdown-body"> wrapper (styled in src/style-md.css).
		Vue({ include: [/\.vue$/, /\.md$/] }),
		Markdown(),
		VueJsx(),
		DefineRender(),
		viteSvgLoader({ iconsFile: path.join(libraryRoot, 'icons/icons.txt') })
	],
	resolve: {
		alias: [
			// Consume the component library straight from its TypeScript source.
			{ find: /^@pixelium\/web-vue$/, replacement: path.join(libraryRoot, 'index.ts') },
			{ find: /^@pixelium\/locale(?=\/|$)/, replacement: localeRoot },

			// The library lives outside this project's node_modules, so every bare
			// import it makes is pinned to this project's copies.
			{ find: /^vue$/, replacement: nm('vue/dist/vue.runtime.esm-bundler.js') },
			{ find: /^vue\/jsx-runtime$/, replacement: nm('vue/jsx-runtime/index.js') },
			{ find: /^vue-router(?=\/|$)/, replacement: nm('vue-router') },
			{ find: /^@floating-ui\/dom(?=\/|$)/, replacement: nm('@floating-ui/dom') },
			{ find: /^@hackernoon\/pixel-icon-library(?=\/|$)/, replacement: nm('@hackernoon/pixel-icon-library') },
			{ find: /^pixelarticons(?=\/|$)/, replacement: nm('pixelarticons') },
			{ find: /^mitt(?=\/|$)/, replacement: nm('mitt') },
			{ find: /^nanoid(?=\/|$)/, replacement: nm('nanoid') },
			{ find: /^overlayscrollbars\/overlayscrollbars\.css$/, replacement: nm('overlayscrollbars/styles/overlayscrollbars.css') },
			{ find: /^overlayscrollbars\/overlayscrollbars\.scriptingenabled\.css$/, replacement: nm('overlayscrollbars/styles/overlayscrollbars.scriptingenabled.css') },
			{ find: /^overlayscrollbars(?=\/|$)/, replacement: nm('overlayscrollbars') },
			{ find: /^overlayscrollbars-vue(?=\/|$)/, replacement: nm('overlayscrollbars-vue') },
			{ find: /^parsnip-kit(?=\/|$)/, replacement: nm('parsnip-kit') }
		]
	},
	server: {
		host: '127.0.0.1',
		port: 5180,
		strictPort: true,
		watch: {
			// Editors may write through temporary directories; watching them
			// can throw EBUSY on Windows.
			ignored: ['**/*.tmpdir/**', '**/*.tmp/**']
		},
		fs: {
			allow: [root, path.resolve(root, '..')]
		}
	},
	build: {
		outDir: path.resolve(root, 'dist'),
		emptyOutDir: true
	}
})
