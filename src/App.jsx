import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Block from './components/Block.jsx'
import RichText from './components/RichText.jsx'
import { meta, steps } from './content.js'

const SCROLL_OFFSET = 96

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState(steps[0].sections[0].id)
  const [menuOpen, setMenuOpen] = useState(false)
  const ticking = useRef(false)

  // Mapa plano: id do subpasso -> id do passo, na ordem em que aparecem na página.
  const flat = useMemo(
    () =>
      steps.flatMap((step) =>
        step.sections.map((section) => ({
          sectionId: section.id,
          stepId: step.id,
        }))
      ),
    []
  )

  const activeStepId = useMemo(() => {
    const found = flat.find((item) => item.sectionId === activeSectionId)
    return found ? found.stepId : steps[0].id
  }, [flat, activeSectionId])

  const progress = useMemo(() => {
    const index = flat.findIndex((item) => item.sectionId === activeSectionId)
    if (index < 0) return 0
    return ((index + 1) / flat.length) * 100
  }, [flat, activeSectionId])

  // Scrollspy: o subpasso ativo é o último cujo topo já passou da linha de leitura.
  useEffect(() => {
    function update() {
      ticking.current = false
      let current = flat[0].sectionId

      for (const item of flat) {
        const el = document.getElementById(item.sectionId)
        if (!el) continue
        if (el.getBoundingClientRect().top <= SCROLL_OFFSET + 24) {
          current = item.sectionId
        } else {
          break
        }
      }

      setActiveSectionId((prev) => (prev === current ? prev : current))
    }

    function onScroll() {
      if (ticking.current) return
      ticking.current = true
      window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [flat])

  const navigate = useCallback((event, id) => {
    event.preventDefault()
    const el = document.getElementById(id)
    if (!el) return

    const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
    window.history.replaceState(null, '', `#${id}`)
    setMenuOpen(false)
  }, [])

  // Abre a seção certa quando a página carrega com hash na URL.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (!hash) return
    const el = document.getElementById(hash)
    if (!el) return
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET,
      behavior: 'auto',
    })
  }, [])

  return (
    <div className={menuOpen ? 'layout is-menu-open' : 'layout'}>
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen((v) => !v)}
        aria-expanded={menuOpen}
      >
        {menuOpen ? 'Fechar' : 'Passos'}
      </button>

      <aside className="sidebar">
        <Sidebar
          steps={steps}
          activeStepId={activeStepId}
          activeSectionId={activeSectionId}
          onNavigate={navigate}
          progress={progress}
        />
      </aside>

      <div
        className="scrim"
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <main className="content">
        <header className="hero" id="topo">
          <p className="hero-eyebrow">Express 4 · TypeScript · guia de reprodução</p>
          <h1 className="hero-title">
            {meta.title}
            <span>{meta.subtitle}</span>
          </h1>
          <p className="hero-lead">{meta.lead}</p>
          <ul className="chips">
            {meta.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </header>

        {steps.map((step) => (
          <article className="step-block" key={step.id} id={step.id}>
            <div className="step-head">
              <span className="step-index">{step.number}</span>
              <div>
                <p className="step-kicker">{step.kicker}</p>
                <h2 className="step-name">{step.title}</h2>
              </div>
            </div>

            <p className="step-lead">
              <RichText text={step.lead} />
            </p>

            {step.sections.map((section) => (
              <section className="section" key={section.id} id={section.id}>
                <h3 className="section-title">
                  <a
                    href={`#${section.id}`}
                    onClick={(e) => navigate(e, section.id)}
                  >
                    {section.title}
                  </a>
                </h3>
                {section.blocks.map((block, i) => (
                  <Block block={block} key={i} />
                ))}
              </section>
            ))}
          </article>
        ))}

        <footer className="footer">
          <p>
            Conteúdo derivado do README de{' '}
            <a href={meta.repo} target="_blank" rel="noreferrer">
              grabeTaka/Boilerplate-express
            </a>
            .
          </p>
        </footer>
      </main>
    </div>
  )
}
