import * as React from 'react'
import {createRoot} from 'react-dom/client'
import Helix from './Helix'
import projects from './projects.json'

function Portfolio() {
  return <main>
    <Helix greeting="Я Артак" name="Багдасарян" brand="Артак Багдасарян"
      projects={projects} screens={3} background="#c93326" fontHref={null}
      portrait="./monogram.svg" portraitAlt="Монограмма АБ" links={[]}
      cta={{label:'Все шаблоны ↗',href:'#projects'}} count={`( ${projects.length} работ )`}
      bio="Разрабатываю сайты на React. В этой подборке — шаблоны для юридической практики." scrollHint="Листайте вниз ↓" />
    <section id="projects" aria-labelledby="title">
      <h2 id="title">Кликни для просмотра сайта!</h2>
      <div className="catalog">
        {projects.map((project, index) => (
          <article className="catalog-project" key={project.href} aria-labelledby={`project-${index}`}>
            <h3 id={`project-${index}`}>{project.title}</h3>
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
          </article>
        ))}
      </div>
    </section>
  </main>
}
createRoot(document.getElementById('root')!).render(<Portfolio/>)
