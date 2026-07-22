import { meta } from '../content.js'

export default function Sidebar({
  steps,
  activeStepId,
  activeSectionId,
  onNavigate,
  progress,
}) {
  return (
    <nav className="sidebar-inner" aria-label="Passos do guia">
      <a className="brand" href="#topo" onClick={(e) => onNavigate(e, 'topo')}>
        <span className="brand-mark">{'{ }'}</span>
        <span className="brand-text">
          <strong>{meta.title}</strong>
          <em>{meta.subtitle}</em>
        </span>
      </a>

      <div className="rail">
        <span className="rail-line" aria-hidden="true" />
        <span
          className="rail-fill"
          aria-hidden="true"
          style={{ height: `${progress}%` }}
        />

        <ol className="steps">
          {steps.map((step) => {
            const isActive = step.id === activeStepId
            return (
              <li key={step.id} className={isActive ? 'step is-active' : 'step'}>
                <a
                  href={`#${step.id}`}
                  className="step-link"
                  onClick={(e) => onNavigate(e, step.id)}
                  aria-current={isActive ? 'step' : undefined}
                >
                  <span className="step-number">{step.number}</span>
                  <span className="step-title">{step.title}</span>
                </a>

                {isActive && (
                  <ul className="subs">
                    {step.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className={
                            section.id === activeSectionId
                              ? 'sub-link is-current'
                              : 'sub-link'
                          }
                          onClick={(e) => onNavigate(e, section.id)}
                        >
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ol>
      </div>

      <a className="repo-link" href={meta.repo} target="_blank" rel="noreferrer">
        Ver o repositório ↗
      </a>
    </nav>
  )
}
