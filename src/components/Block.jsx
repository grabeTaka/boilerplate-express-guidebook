import CodeBlock from './CodeBlock.jsx'
import RichText from './RichText.jsx'

export default function Block({ block }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="prose">
          <RichText text={block.text} />
        </p>
      )

    case 'h':
      return <h4 className="block-heading">{block.text}</h4>

    case 'code':
      return <CodeBlock code={block.code} lang={block.lang} />

    case 'tree':
      return (
        <pre className="tree">
          <code>{block.code}</code>
        </pre>
      )

    case 'list':
      return (
        <ul className="prose-list">
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      )

    case 'note':
      return (
        <aside className="note">
          <span className="note-label">atenção</span>
          <p>
            <RichText text={block.text} />
          </p>
        </aside>
      )

    case 'links':
      return (
        <div className="links">
          {block.title && <h4 className="block-heading">{block.title}</h4>}
          <ul>
            {block.items.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )

    default:
      return null
  }
}
