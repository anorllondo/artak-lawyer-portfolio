import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'esbuild'

const { outputFiles: [bundle] } = await build({
  entryPoints: ['src/main.tsx'],
  bundle: true,
  minify: true,
  write: false,
})

const version = createHash('sha256').update(bundle.contents).digest('hex').slice(0, 12)
const filename = `portfolio-${version}.js`
const htmlPath = 'dist/index.html'
const html = await readFile(htmlPath, 'utf8')
const scriptPath = /src="\.\/portfolio(?:-[a-f0-9]{12})?\.js"/
if (!scriptPath.test(html)) throw new Error('В dist/index.html не найден скрипт портфолио')

await writeFile(`dist/${filename}`, bundle.contents)
await writeFile(htmlPath, html.replace(scriptPath, `src="./${filename}"`))
console.log(`dist/${filename}`)
