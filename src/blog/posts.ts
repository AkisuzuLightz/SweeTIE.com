import type { Component } from 'vue'
import Readme from '../../README.md'
import readmeRaw from '../../README.md?raw'

export interface BlogPost {
	slug: string
	title: string
	date: string
	summary: string
	cover?: string
	component: Component
}

interface MarkdownModule {
	default: Component
	date?: string | Date
}

interface ParsedBlogMarkdown {
	title: string
	summary: string
	cover?: string
}

function normalizeDate(value: unknown): string {
	if (value instanceof Date) return value.toISOString().slice(0, 10)
	return typeof value === 'string' ? value : ''
}

function stripFrontmatter(source: string): string {
	return source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
}

function toPlainText(markdown: string): string {
	return markdown
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/`([^`]+)`/g, '$1')
		.replace(/<[^>]+>/g, '')
		.replace(/[*_~]/g, '')
		.replace(/\s+/g, ' ')
		.trim()
}

function firstImage(markdown: string): string | undefined {
	const mdImage = markdown.match(/!\[[^\]]*\]\(\s*([^\s)]+)(?:\s+["'][^"']*["'])?\s*\)/)
	if (mdImage) return mdImage[1].replace(/^<|>$/g, '')
	const htmlImage = markdown.match(/<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/i)
	return htmlImage?.[1]
}

// Blog Markdown contract: the first H1 is the title, the first paragraph after
// it is the excerpt, and the first image before the H1 is the cover image.
function parseBlogMarkdown(source: string): ParsedBlogMarkdown {
	const lines = stripFrontmatter(source).split(/\r?\n/)
	let h1Index = -1
	let inFence = false
	for (let i = 0; i < lines.length; i++) {
		if (/^\s*(```|~~~)/.test(lines[i])) {
			inFence = !inFence
			continue
		}
		if (!inFence && /^#\s+\S/.test(lines[i])) {
			h1Index = i
			break
		}
	}
	if (h1Index === -1) return { title: '', summary: '' }

	const title = lines[h1Index]
		.trim()
		.replace(/^#\s+/, '')
		.replace(/\s+#+\s*$/, '')
		.trim()
	const cover = firstImage(lines.slice(0, h1Index).join('\n'))

	let i = h1Index + 1
	while (i < lines.length && !lines[i].trim()) i++
	const paragraph: string[] = []
	while (i < lines.length && lines[i].trim()) {
		paragraph.push(lines[i].trim())
		i++
	}

	return { title, summary: toPlainText(paragraph.join(' ')), cover }
}

function normalizeCover(url: string | undefined): string | undefined {
	if (!url) return undefined
	if (/^(?:https?:|data:|\/\/)/i.test(url)) return url
	if (url.startsWith(import.meta.env.BASE_URL)) return url
	if (url.startsWith('/')) return `${import.meta.env.BASE_URL.replace(/\/$/, '')}${url}`
	return `${import.meta.env.BASE_URL}${url}`
}

const markdownModules = import.meta.glob<MarkdownModule>('./*.md', { eager: true })
const markdownRawModules = import.meta.glob<string>('./*.md', {
	query: '?raw',
	import: 'default',
	eager: true
})

const markdownPosts = Object.entries(markdownModules).map(([file, mod]): BlogPost => {
	const slug = file.replace(/^\.\//, '').replace(/\.md$/, '')
	const parsed = parseBlogMarkdown(markdownRawModules[file] ?? '')
	return {
		slug,
		title: parsed.title || slug,
		date: normalizeDate(mod.date),
		summary: parsed.summary,
		cover: normalizeCover(parsed.cover),
		component: mod.default
	}
})

// README.md is the special /Blogs/About article and follows the same Markdown
// contract for its title and excerpt.
const aboutParsed = parseBlogMarkdown(readmeRaw)
const aboutPost: BlogPost = {
	slug: 'About',
	title: aboutParsed.title || 'About',
	date: '2026-12-20',
	summary: aboutParsed.summary,
	cover: normalizeCover(aboutParsed.cover),
	component: Readme
}

// Photos used when an article has no cover of its own.
const fallbackCovers = [
	'blog/covers/cat-golden.jpg',
	'blog/covers/fruit-peaches.jpg',
	'blog/covers/fruit-blackberries.jpg',
	'blog/covers/cat-six-weeks.jpg',
	'blog/covers/fruit-oranges.jpg',
	'blog/covers/fruit-citrus.jpg'
].map((file) => `${import.meta.env.BASE_URL}${file}`)

export const blogPosts: BlogPost[] = [...markdownPosts, aboutPost]
	.sort((a, b) => b.date.localeCompare(a.date))
	.map((post, index) =>
		post.cover ? post : { ...post, cover: fallbackCovers[index % fallbackCovers.length] }
	)

export function findBlogPost(slug: string): BlogPost | undefined {
	const normalized = slug.toLowerCase()
	return blogPosts.find((post) => post.slug.toLowerCase() === normalized)
}
