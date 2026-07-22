// Converte marcações simples do texto em elementos: `código` e **negrito**.
const TOKEN = /(`[^`]+`|\*\*[^*]+\*\*)/g

export default function RichText({ text }) {
  const parts = String(text).split(TOKEN).filter(Boolean)

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code className="inline-code" key={i}>
              {part.slice(1, -1)}
            </code>
          )
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i}>{part.slice(2, -2)}</strong>
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}
