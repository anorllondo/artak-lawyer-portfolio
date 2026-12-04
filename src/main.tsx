import * as React from 'react'
import {createRoot} from 'react-dom/client'
import Helix from './Helix'
import projectData from './projects.json'

const projects = projectData.map(project => ({
  ...project,
  visitingCardHref: project.visitingCard ? `./vizitki/${project.slug}.html` : undefined,
}))

function Portfolio() {
  React.useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView()
  }, [])

  return <>
  <main>
    <Helix greeting="Я Артак" name="Багдасарян" brand="Артак Багдасарян"
      projects={projects} screens={3} background="#c93326" fontHref={null}
      portrait="./monogram.svg" portraitAlt="Монограмма АБ" links={[]}
      cta={{label:'Все шаблоны ↗',href:'#projects'}} count={`( ${projects.length} работ )`}
      bio="Разрабатываю сайты на React. В этой подборке — шаблоны для юридической практики." scrollHint="Листайте вниз ↓" />
    <section id="projects" aria-labelledby="title">
      <h2 id="title">Кликни для просмотра сайта!</h2>
      <div className="catalog">
        {projects.map(project => (
          <article className="catalog-project" key={project.slug} id={`project-${project.slug}`} aria-labelledby={`title-${project.slug}`}>
            <h3 id={`title-${project.slug}`}>{project.title}</h3>
            <div className="catalog-previews">
              <a className="catalog-preview macbook" href={project.href} aria-label={`Открыть сайт «${project.title}», превью для компьютера`}>
                <span className="macbook-screen">
                  <img src={project.src} loading="lazy" decoding="async" alt="" width="1440" height="900" />
                </span>
              </a>
              <a className="catalog-preview iphone" href={project.href} aria-label={`Открыть сайт «${project.title}», превью для телефона`}>
                <img src={project.mobileSrc} loading="lazy" decoding="async" alt="" width="390" height="844" />
              </a>
            </div>
            {project.visitingCardHref && <a className="catalog-card-link" href={project.visitingCardHref} aria-label={`Визитка «${project.title}»`}>
              <span>Визитка</span>
              <span className="catalog-card-previews">
                <img src={`./vizitki/assets/${project.slug}-front.webp`} loading="lazy" decoding="async" alt="" width="1200" height="667" />
                <img src={`./vizitki/assets/${project.slug}-back.webp`} loading="lazy" decoding="async" alt="" width="1200" height="667" />
              </span>
            </a>}
          </article>
        ))}
      </div>
    </section>
  </main>
  <footer className="portfolio-credits">
    <a href="https://21st.dev/@kedhareswer/components/helix-ribbon-hero">Helix Ribbon Hero · Kedhareswer Naidu</a>
    <a href="./LICENSE-Helix.txt">Лицензия MIT</a>
  </footer>
  </>
}
createRoot(document.getElementById('root')!).render(<Portfolio/>)
