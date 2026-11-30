import * as React from 'react'
import {createRoot} from 'react-dom/client'
import Helix from './Helix'
import projects from './projects.json'

function Portfolio() {
  return <main>
    <Helix greeting="Я Артак" name="Багдасарян" brand="Артак Багдасарян"
      projects={projects} screens={3} background="#c93326" fontHref={null}
      portrait="./portrait.webp" portraitAlt="Артак Багдасарян" links={[]}
      cta={{label:'Все шаблоны ↗',href:'#projects'}} count="( 7 работ )"
      bio="Разрабатываю сайты на React. В этой подборке семь шаблонов для юридической практики." scrollHint="Листайте вниз ↓" />
    <section id="projects" aria-labelledby="title">
      <h2 id="title">Шаблоны сайтов</h2>
      <div className="catalog">{projects.map(p=><a key={p.href} href={p.href}>
        <img src={p.src} loading="lazy" alt="" width="960" height="640"/>
        <span>{p.title}<b aria-hidden="true">↗</b></span></a>)}</div>
    </section>
  </main>
}
createRoot(document.getElementById('root')!).render(<Portfolio/>)
