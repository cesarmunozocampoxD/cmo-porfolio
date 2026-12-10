import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { parse } from 'yaml'

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---/

// Same rule as src/shared/lib/markdown.js: only the leading frontmatter block decides.
const isDraft = (source) => {
  const match = source.match(FRONTMATTER)
  return Boolean(match && parse(match[1])?.draft)
}

// Draft posts and lessons are filtered out at runtime; this keeps their text out of the bundle too.
const stripDrafts = () => ({
  name: 'strip-drafts',
  apply: 'build',
  enforce: 'pre',
  load(id) {
    const [file, query] = id.split('?')
    if (query !== 'raw' || !file.endsWith('.md') || !file.includes('/src/content/')) return null
    const source = readFileSync(file, 'utf-8')
    return isDraft(source) ? `export default ${JSON.stringify('---\ndraft: true\n---\n')}` : null
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [stripDrafts(), react()],
  base: '/cmo-porfolio/',
  server: {
    port: 80
  }
})
