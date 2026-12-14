import { createHash } from 'node:crypto'
import { access, readFile, writeFile } from 'node:fs/promises'
import { build } from 'esbuild'

const projects = JSON.parse(await readFile('src/projects.json', 'utf8'))
const visitingCards = await Promise.all(projects.filter(project => project.visitingCard).map(async ({ slug, title, href }) => {
  if (!/^[a-z][a-z0-9-]*$/.test(slug) || href !== `./sites/${slug}/index.html`) {
    throw new Error(`Некорректный адрес проекта: ${title}`)
  }
  const sides = [
    { file: `${slug}-front.webp`, label: 'Лицевая сторона', alt: 'Рукописное имя над крупной фамилией' },
    { file: `${slug}-back.webp`, label: 'Оборот', alt: 'Контактный блок, демо QR-код и иллюстрация' },
  ]
  await Promise.all(sides.map(({ file }) => access(`dist/vizitki/assets/${file}`)))
  const name = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const figures = sides.map(({ file, label, alt }) => `
      <figure>
        <img src="./assets/${file}" alt="${alt}" width="1200" height="667">
        <figcaption>
          <span>${label}</span>
          <button type="button" class="view-card" aria-label="На весь экран: ${label}" hidden>На весь экран</button>
        </figcaption>
      </figure>`).join('')
  return {
    slug,
    html: `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Визитка · ${name} · Портфолио Артака</title>
  <link rel="stylesheet" href="./site.css">
</head>
<body>
  <header class="masthead">
    <nav class="page" aria-label="Портфолио">
      <a class="back-link" href="../index.html#project-${slug}">Вернуться к проекту</a>
    </nav>
  </header>
  <main class="page">
    <header class="heading">
      <div>
        <p>Визитка</p>
        <h1>${name}</h1>
      </div>
      <a class="site-link" href="../sites/${slug}/index.html">Открыть сайт</a>
    </header>
    <div class="spread">${figures}
    </div>
  </main>
  <dialog class="card-viewer" aria-label="Полноэкранный просмотр визитки">
    <div class="viewer-toolbar">
      <button type="button" class="flip-card">Другая сторона</button>
      <button type="button" class="close-viewer" autofocus>Закрыть</button>
    </div>
    <div class="viewer-stage">
      <img alt="" width="1200" height="667">
    </div>
    <p class="viewer-side" aria-live="polite"></p>
  </dialog>
  <script src="./viewer.js" defer></script>
</body>
</html>
`,
  }
}))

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

await Promise.all(visitingCards.map(({ slug, html }) => writeFile(`dist/vizitki/${slug}.html`, html)))
await writeFile(`dist/${filename}`, bundle.contents)
await writeFile(htmlPath, html.replace(scriptPath, `src="./${filename}"`))
console.log(`dist/${filename}`)
