# Guidebook — Boilerplate Express

Página estática (Vite + React) que apresenta o passo a passo do
[grabeTaka/Boilerplate-express](https://github.com/grabeTaka/Boilerplate-express)
com menu lateral: cada passo é um tópico, cada subpasso é um item dentro dele.

## Rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
├── content.js              # todo o texto do guia (única fonte de conteúdo)
├── App.jsx                 # layout, scrollspy e renderização
├── styles.css              # identidade visual
└── components/
    ├── Sidebar.jsx         # menu lateral com trilho de progresso
    ├── Block.jsx           # despacha cada tipo de bloco
    ├── CodeBlock.jsx       # bloco de código com botão copiar
    └── RichText.jsx        # formata `código` e **negrito** no texto
```

## Editar o conteúdo

Tudo vive em `src/content.js`. Um passo tem esta forma:

```js
{
  id: 'passo-11',          // usado na âncora da URL
  number: '11',
  title: 'Testes',
  kicker: 'Qualidade',     // rótulo pequeno acima do título
  lead: 'Texto de abertura, aceita `código` e **negrito**.',
  sections: [
    {
      id: 'passo-11-vitest',   // vira um subpasso no menu
      title: 'Vitest',
      blocks: [
        { type: 'p', text: 'Parágrafo.' },
        { type: 'h', text: 'Subtítulo dentro do subpasso' },
        { type: 'code', lang: 'bash', code: 'npm i -D vitest' },
        { type: 'tree', code: 'src/\n└── app.test.ts' },
        { type: 'list', items: ['item um', 'item dois'] },
        { type: 'note', text: 'Chamada de atenção.' },
        { type: 'links', items: [{ label: 'Vitest', href: 'https://vitest.dev' }] },
      ],
    },
  ],
}
```

O menu lateral, o scrollspy e as âncoras se atualizam sozinhos a partir dessa
estrutura — não há nada a registrar em outro lugar.

## Detalhes de implementação

- **Scrollspy** por posição de scroll (sem dependência externa): o subpasso ativo
  é o último cujo topo passou da linha de leitura.
- **Trilho lateral** preenche conforme o progresso pela lista de subpassos.
- `prefers-reduced-motion` desliga o scroll suave e as transições.
- Responsivo: abaixo de 900px o menu vira gaveta, aberta pelo botão "Passos".
- As fontes (Archivo, Source Serif 4, JetBrains Mono) vêm do Google Fonts pelo
  `index.html`; há fallbacks locais se você preferir remover o link.
# boilerplate-express-guidebook
