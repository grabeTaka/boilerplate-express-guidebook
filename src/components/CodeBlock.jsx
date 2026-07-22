import { useState } from 'react'

export default function CodeBlock({ code, lang = 'txt' }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <figure className="code">
      <div className="code-bar">
        <span className="code-lang">{lang}</span>
        <button type="button" className="code-copy" onClick={copy}>
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      <pre className="code-body">
        <code>{code}</code>
      </pre>
    </figure>
  )
}
