// Conteúdo do guia, derivado do README de grabeTaka/Boilerplate-express.
// Cada item de `steps` vira um tópico no menu lateral; cada `sections` vira um subpasso.

export const meta = {
  title: 'Boilerplate Express',
  subtitle: 'Passo a passo',
  repo: 'https://github.com/grabeTaka/Boilerplate-express',
  lead: 'Guia de reprodução de um boilerplate de API Express + TypeScript. Não é sobre subir a aplicação: é sobre reconstruir o boilerplate do zero, na ordem em que cada peça faz sentido.',
  stack: ['Express 4', 'TypeScript', 'tsx', 'Docker Compose', 'Postgres 16', 'Knex', 'Axios'],
}

export const steps = [
  {
    id: 'passo-1',
    number: '01',
    title: 'Iniciar o repositório',
    kicker: 'Fundação',
    lead: 'O ponto de partida é um `package.json` configurado para ES Modules — a escolha que dita a sintaxe de import do projeto inteiro.',
    sections: [
      {
        id: 'passo-1-init',
        title: 'npm init',
        blocks: [
          { type: 'code', lang: 'bash', code: 'npm init -y' },
        ],
      },
      {
        id: 'passo-1-package',
        title: 'Ajustes no package.json',
        blocks: [
          {
            type: 'p',
            text: '**`"type": "module"`** — este boilerplate usa **ES Modules** (ESM), com `import`/`export` e imports relativos explícitos com a extensão `.ts` (ex.: `import app from \'./app.ts\'`). O `"module"` é o que habilita essa sintaxe; combinado com o `tsx` (Passo 4), o `.ts` é resolvido em runtime sem precisar compilar.',
          },
          {
            type: 'note',
            text: 'Não use `"commonjs"` aqui: importar `./app.ts` com extensão só faz sentido no mundo ESM + `tsx`.',
          },
          {
            type: 'p',
            text: 'Preencha também **`"main"`**, **`"name"`**, **`"license"`** e **`"engines"`** (fixe a versão do Node que você usa).',
          },
        ],
      },
      {
        id: 'passo-1-gitignore',
        title: '.gitignore',
        blocks: [
          { type: 'p', text: 'Crie um `.gitignore` cobrindo pelo menos:' },
          {
            type: 'code',
            lang: 'gitignore',
            code: 'node_modules/\ndist/\n.env\ncoverage/\n*.log',
          },
        ],
      },
    ],
  },

  {
    id: 'passo-2',
    number: '02',
    title: 'Adicionar o TypeScript',
    kicker: 'Fundação',
    lead: 'TypeScript só como dependência de desenvolvimento: nada é compilado em dev, o `tsx` roda o `.ts` direto.',
    sections: [
      {
        id: 'passo-2-install',
        title: 'Instalação',
        blocks: [
          {
            type: 'code',
            lang: 'bash',
            code: 'npm i -D typescript @types/node\nnpx tsc --init',
          },
        ],
      },
      {
        id: 'passo-2-tsconfig',
        title: 'tsconfig.json',
        blocks: [
          { type: 'p', text: 'No `tsconfig.json`, habilite:' },
          {
            type: 'code',
            lang: 'json',
            code: '{\n  "compilerOptions": {\n    "allowImportingTsExtensions": true,\n    "noEmit": true\n  }\n}',
          },
          {
            type: 'p',
            text: '`allowImportingTsExtensions` libera o `import \'./app.ts\'`; `noEmit` deixa claro que o `tsc` aqui é só checagem de tipos, não build.',
          },
        ],
      },
    ],
  },

  {
    id: 'passo-3',
    number: '03',
    title: 'Express e a estrutura',
    kicker: 'Aplicação',
    lead: 'Duas responsabilidades separadas desde o início: `app.ts` monta a aplicação, `server.ts` sobe o servidor HTTP.',
    sections: [
      {
        id: 'passo-3-install',
        title: 'Instalação',
        blocks: [
          {
            type: 'code',
            lang: 'bash',
            code: 'npm i express\nnpm i -D @types/express',
          },
        ],
      },
      {
        id: 'passo-3-estrutura',
        title: 'Estrutura inicial',
        blocks: [
          {
            type: 'tree',
            code: 'src/\n├── server.ts    # sobe o HTTP server (app.listen)\n└── app.ts       # cria e configura a aplicação',
          },
          {
            type: 'p',
            text: 'Separar os dois é o que deixa a aplicação testável: um teste importa o `app` sem abrir porta nenhuma.',
          },
        ],
      },
      {
        id: 'passo-3-app',
        title: 'src/app.ts',
        blocks: [
          {
            type: 'code',
            lang: 'ts',
            code: "import express, { type Express, type Request, type Response } from 'express';\n\nconst app: Express = express();\n\napp.use(express.json());\n\napp.get('/api/health', (_req: Request, res: Response) => {\n  res.status(200).json({ message: 'Serve is running' });\n});\n\nexport default app;",
          },
        ],
      },
      {
        id: 'passo-3-server',
        title: 'src/server.ts',
        blocks: [
          {
            type: 'code',
            lang: 'ts',
            code: "import app from './app.ts';\n\nconst port = process.env.PORT ?? 3000;\n\napp.listen(port, () => {\n  console.info(`server running on port ${port}!`);\n});",
          },
        ],
      },
    ],
  },

  {
    id: 'passo-4',
    number: '04',
    title: 'Ambiente de desenvolvimento',
    kicker: 'Aplicação',
    lead: 'Hot reload com `tsx watch`: ele executa TypeScript direto e reinicia o processo a cada alteração.',
    sections: [
      {
        id: 'passo-4-script',
        title: 'Script start:dev',
        blocks: [
          {
            type: 'code',
            lang: 'json',
            code: '{\n  "scripts": {\n    "start:dev": "tsx watch ./src/server.ts"\n  }\n}',
          },
          { type: 'p', text: 'Rode com:' },
          { type: 'code', lang: 'bash', code: 'npm run start:dev' },
        ],
      },
    ],
  },

  {
    id: 'passo-5',
    number: '05',
    title: 'Variáveis de ambiente',
    kicker: 'Aplicação',
    lead: 'O `.env` vira a fonte única de configuração — usado pelo Compose, pelo `knexfile.ts` e pelo cliente HTTP.',
    sections: [
      {
        id: 'passo-5-dotenv',
        title: 'dotenv',
        blocks: [
          { type: 'code', lang: 'bash', code: 'npm i dotenv' },
          {
            type: 'p',
            text: 'Nos arquivos que precisam do `.env` antes de qualquer outra coisa (como o `knexfile.ts`), o import `import \'dotenv/config\'` vai no topo do arquivo.',
          },
        ],
      },
    ],
  },

  {
    id: 'passo-6',
    number: '06',
    title: 'Docker e Docker Compose',
    kicker: 'Infraestrutura',
    lead: 'Empacote a API em um contêiner e suba junto com um Postgres usando Compose.',
    sections: [
      {
        id: 'passo-6-dockerfile',
        title: 'Dockerfile',
        blocks: [
          {
            type: 'code',
            lang: 'dockerfile',
            code: '# Use uma imagem oficial do Node.js baseada no Alpine (versão leve)\nFROM node:24-alpine\n\n# Defina o diretório de trabalho dentro do contêiner\nWORKDIR /usr/src/app\n\n# Copie apenas os arquivos de dependência primeiro para aproveitar o cache\nCOPY package*.json ./\n\n# Instale as dependências da aplicação\nRUN npm install\n\n# Copie todo o resto dos arquivos do projeto para o contêiner\nCOPY . .\n\n# Exponha a porta que o seu Express está utilizando\nEXPOSE 3000\n\n# Comando para iniciar a aplicação\nCMD ["npm", "run", "start:dev"]',
          },
        ],
      },
      {
        id: 'passo-6-compose',
        title: 'docker-compose.yml',
        blocks: [
          {
            type: 'code',
            lang: 'yaml',
            code: 'services:\n\n  app:\n    build: .\n    container_name: express_app\n\n    ports:\n      - "${PORT}:${PORT}"\n\n    volumes:\n      - .:/usr/src/app\n      - /usr/src/app/node_modules\n\n    environment:\n      - NODE_ENV=${NODE_ENV}\n      - PORT=${PORT}\n      - DATABASE_URL=postgres://${DB_USER}:${DB_PASSWORD}@db:5432/${DB_NAME}\n\n    depends_on:\n      db:\n        condition: service_healthy\n\n  db:\n    image: postgres:16-alpine\n    container_name: express_db\n    restart: unless-stopped\n\n    ports:\n      - "5432:5432"\n\n    environment:\n      - POSTGRES_USER=${DB_USER}\n      - POSTGRES_DB=${DB_NAME}\n      - POSTGRES_PASSWORD=${DB_PASSWORD}\n\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U ${DB_USER} -d ${DB_NAME}"]\n      interval: 5s\n      timeout: 5s\n      retries: 5\n      start_period: 10s\n\nvolumes:\n  pgdata:',
          },
          {
            type: 'note',
            text: 'As variáveis (`PORT`, `NODE_ENV`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`) vêm do `.env` do Passo 5.',
          },
        ],
      },
      {
        id: 'passo-6-up',
        title: 'Subir tudo',
        blocks: [
          { type: 'code', lang: 'bash', code: 'docker compose up --build' },
          {
            type: 'p',
            text: 'O `depends_on` com `condition: service_healthy` faz a API esperar o healthcheck do Postgres — sem isso a primeira conexão costuma falhar por corrida de inicialização.',
          },
        ],
      },
    ],
  },

  {
    id: 'passo-7',
    number: '07',
    title: 'Knex: query builder e migrations',
    kicker: 'Banco',
    lead: 'Conexão única vinda da `DATABASE_URL` e o schema versionado em migrations.',
    sections: [
      {
        id: 'passo-7-install',
        title: 'Instalação',
        blocks: [
          {
            type: 'code',
            lang: 'bash',
            code: 'npm i knex pg\nnpm i -D @types/pg',
          },
        ],
      },
      {
        id: 'passo-7-knexfile',
        title: 'knexfile.ts',
        blocks: [
          { type: 'p', text: 'Na raiz do projeto:' },
          {
            type: 'code',
            lang: 'ts',
            code: "import 'dotenv/config';\nimport type { Knex } from \"knex\";\n\nconst config: { [key: string]: Knex.Config } = {\n  development: {\n    client: \"pg\",\n    connection: process.env.DATABASE_URL,\n    pool: {\n      min: 2,\n      max: 10,\n    },\n    migrations: {\n      tableName: \"knex_migrations\",\n    },\n  },\n}\n\nexport default config;",
          },
        ],
      },
      {
        id: 'passo-7-travas',
        title: 'Pontos que costumam travar',
        blocks: [
          {
            type: 'list',
            items: [
              '**ESM:** como o projeto usa `"type": "module"`, o export **precisa** ser `export default config;`. Usar `module.exports = config;` quebra com `ReferenceError: module is not defined in ES module scope`.',
              '**`import \'dotenv/config\'`** no topo garante que o knexfile enxergue o `.env`.',
              '**Connection string única:** a conexão vem de `process.env.DATABASE_URL` (mesmo modelo do `src/config/database.ts`) — o knex faz o parse de usuário, senha, host, porta e banco a partir dela.',
              '**Host do banco:** dentro do Docker a `DATABASE_URL` aponta pro serviço `db` (`@db:5432`). Esse hostname **não** resolve no host — pra rodar migrations, use o container (`docker compose exec app npx knex migrate:latest`) ou aponte a `DATABASE_URL` pra `localhost`.',
            ],
          },
          {
            type: 'note',
            text: 'As mensagens `Failed to load external module ts-node/register…` são inofensivas — o Node 24 carrega `.ts` nativamente, então o Knex ignora esses loaders antigos e segue.',
          },
        ],
      },
      {
        id: 'passo-7-migrations',
        title: 'Criar e rodar migrations',
        blocks: [
          {
            type: 'code',
            lang: 'bash',
            code: 'npx knex migrate:make add_products_table -x ts   # cria a migration em .ts\nnpx knex migrate:latest                           # aplica as migrations pendentes\nnpx knex migrate:down                             # desfaz a última migration',
          },
          {
            type: 'note',
            text: 'Precisa do Postgres no ar. Se aparecer `connect ECONNREFUSED 127.0.0.1:5432`, o banco não está de pé — suba com `docker compose up -d db` (Passo 6) antes.',
          },
        ],
      },
      {
        id: 'passo-7-exemplos',
        title: 'Exemplos de migration (sem relação, 1:1, 1:N, N:N)',
        blocks: [
          {
            type: 'p',
            text: 'Toda migration exporta duas funções: `up()` aplica a mudança e `down()` desfaz. O `down` tem que ser o **espelho** do `up` — se o `up` cria a tabela, o `down` derruba; se o `up` adiciona coluna, o `down` remove. É isso que faz o `migrate:down` funcionar.',
          },

          { type: 'h', text: '1. Tabela sem relação' },
          {
            type: 'p',
            text: 'O caso mais simples: `id` autoincremento como chave primária e `timestamps(true, true)`, que cria `created_at` e `updated_at` já com `defaultTo(now())`.',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "// create_products_table\nimport type { Knex } from 'knex';\n\nexport async function up(knex: Knex): Promise<void> {\n  await knex.schema.createTable('products', (table) => {\n    table.increments('id').primary();\n    table.string('name').notNullable();\n    table.timestamps(true, true);\n  });\n}\n\nexport async function down(knex: Knex): Promise<void> {\n  await knex.schema.dropTableIfExists('products');\n}",
          },
          {
            type: 'list',
            items: [
              '`table.increments(\'id\')` → `serial` no Postgres (inteiro autoincremento). Já vem como PK, o `.primary()` é redundante mas explícito.',
              '`table.timestamps(true, true)` → primeiro `true` usa `timestamptz`, segundo `true` preenche o default com o horário atual.',
              '`dropTableIfExists` em vez de `dropTable`: o `down` não quebra se a tabela já não existir.',
            ],
          },

          { type: 'h', text: '2. Relação 1:N (um para muitos)' },
          {
            type: 'p',
            text: 'A chave estrangeira mora sempre no lado **N**. Um usuário tem muitos produtos, então `user_id` fica em `products`. Aqui a coluna é adicionada numa tabela que já existe, com `alterTable`:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "// add_user_id_to_products_table\nimport type { Knex } from 'knex';\n\nexport async function up(knex: Knex): Promise<void> {\n  await knex.schema.alterTable('products', (table) => {\n    table\n      .integer('user_id')\n      .unsigned()\n      .references('id')\n      .inTable('users')\n      .onUpdate('CASCADE')\n      .onDelete('CASCADE')\n      .index();\n  });\n}\n\nexport async function down(knex: Knex): Promise<void> {\n  await knex.schema.alterTable('products', (table) => {\n    table.dropColumn('user_id');\n  });\n}",
          },
          {
            type: 'list',
            items: [
              '`.unsigned()` casa com o tipo gerado por `increments()` — sem isso o Postgres reclama de tipos incompatíveis na FK.',
              '`.references(\'id\').inTable(\'users\')` cria a foreign key. A tabela `users` **precisa** já existir: a migration dela tem que ter timestamp anterior no nome do arquivo.',
              '`onDelete(\'CASCADE\')` apaga os produtos junto com o usuário; `onUpdate(\'CASCADE\')` propaga a troca de `id`. Se preferir manter o registro órfão, use `SET NULL` (e não coloque `notNullable`).',
              '`.index()` na FK: o Postgres indexa a PK automaticamente, mas **não** o lado da FK — e é por esse lado que quase todo `JOIN`/filtro passa.',
              'Sem `notNullable()` a relação é opcional (produto pode não ter dono). Adicionar coluna `notNullable` numa tabela com dados exige um `defaultTo`, senão a migration falha.',
            ],
          },

          { type: 'h', text: '3. Relação 1:1 (um para um)' },
          {
            type: 'p',
            text: 'É um 1:N com uma restrição a mais: `.unique()` na FK. Isso impede que dois carrinhos apontem para o mesmo produto — o "muitos" vira "um".',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "// create_carts_table\nimport type { Knex } from 'knex';\n\nexport async function up(knex: Knex): Promise<void> {\n  await knex.schema.createTable('carts', (table) => {\n    table.increments('id').primary();\n    table.string('name').notNullable();\n    table\n      .integer('product_id')\n      .unsigned()\n      .notNullable()\n      .unique()\n      .references('id')\n      .inTable('products')\n      .onUpdate('CASCADE')\n      .onDelete('CASCADE');\n    table.timestamps(true, true);\n  });\n}\n\nexport async function down(knex: Knex): Promise<void> {\n  await knex.schema.dropTableIfExists('carts');\n}",
          },
          {
            type: 'note',
            text: 'Tire o `.unique()` e essa mesma migration vira um 1:N. É literalmente a única diferença entre os dois casos.',
          },
          {
            type: 'p',
            text: 'O `.unique()` já cria um índice, então não precisa de `.index()` junto. E como aqui a tabela é criada do zero, a FK vai declarada dentro do `createTable` — não precisa de um `alterTable` separado.',
          },

          { type: 'h', text: '4. Relação N:N (muitos para muitos)' },
          {
            type: 'p',
            text: 'N:N não existe direto no banco: você cria uma **tabela de junção** (pivot) com as duas FKs. Um produto tem várias categorias e uma categoria tem vários produtos:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "// create_product_categories_table\nimport type { Knex } from 'knex';\n\nexport async function up(knex: Knex): Promise<void> {\n  await knex.schema.createTable('product_categories', (table) => {\n    table\n      .integer('product_id')\n      .unsigned()\n      .notNullable()\n      .references('id')\n      .inTable('products')\n      .onDelete('CASCADE');\n\n    table\n      .integer('category_id')\n      .unsigned()\n      .notNullable()\n      .references('id')\n      .inTable('categories')\n      .onDelete('CASCADE');\n\n    table.primary(['product_id', 'category_id']);  // PK composta: sem id próprio\n    table.index('category_id');\n  });\n}\n\nexport async function down(knex: Knex): Promise<void> {\n  await knex.schema.dropTableIfExists('product_categories');\n}",
          },
          {
            type: 'list',
            items: [
              '**PK composta** em vez de `increments(\'id\')`: o par já identifica a linha e a PK garante que o mesmo produto não seja ligado duas vezes à mesma categoria.',
              '**Ordem importa:** `table.primary([\'product_id\', \'category_id\'])` cria um índice que serve para buscas por `product_id` (e pelo par). Buscas só por `category_id` **não** aproveitam esse índice — por isso o `table.index(\'category_id\')` extra.',
              '`onDelete(\'CASCADE\')` nos dois lados: apagou o produto ou a categoria, o vínculo some junto. É o comportamento esperado numa pivot pura.',
              'Sem `timestamps` aqui porque a tabela só guarda o vínculo. Se a relação tiver dados próprios (quantidade, preço, data de entrada), aí sim vale um `id` próprio e colunas extras.',
            ],
          },
          {
            type: 'note',
            text: 'A ordem de execução é a ordem alfabética do timestamp no nome do arquivo. Crie primeiro as tabelas referenciadas (`users`, `products`, `categories`) e só depois as que apontam para elas — senão o `migrate:latest` quebra com `relation "users" does not exist`.',
          },
        ],
      },
    ],
  },

  {
    id: 'passo-8',
    number: '08',
    title: 'Query builder no repository',
    kicker: 'Banco',
    lead: 'O `knex` é injetado no repository pelo construtor (Injeção de Dependência), então todas as queries partem de `this.knex`. A instância é criada uma única vez em `src/config/database.ts` e conectada em `src/modules/product/routes/index.ts` (composition root). Todo acesso ao banco fica isolado no repository — use cases e controllers nunca falam com o knex direto.',
    sections: [
      {
        id: 'passo-8-metodos',
        title: 'Métodos do ProductRepository',
        blocks: [
          {
            type: 'note',
            text: 'Dica de tipagem: use `this.knex<ProductRow>(\'products\')` para o knex tipar as linhas retornadas de acordo com as colunas da tabela.',
          },
          { type: 'h', text: 'insert + returning (create)' },
          {
            type: 'p',
            text: 'Insere e devolve a linha criada. Em Postgres o `.returning(\'*\')` traz todas as colunas de volta (inclusive `id`, `created_at`…). O resultado é sempre um array, por isso o destructuring `[row]`:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "async create(data: ProductInput): Promise<Product> {\n    const [row] = await this.knex<ProductRow>('products')\n        .insert(ProductFactory.toDatabase(data))\n        .returning('*');\n    return ProductFactory.toDomain(row);\n}",
          },
          { type: 'h', text: 'where + update + returning (update)' },
          {
            type: 'p',
            text: 'Filtra pelo `id` e atualiza. `.where({ id })` gera `WHERE id = ?`:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "async update(id: number, data: ProductInput): Promise<Product> {\n    const [row] = await this.knex<ProductRow>('products')\n        .where({ id })\n        .update(ProductFactory.toDatabase(data))\n        .returning('*');\n    return ProductFactory.toDomain(row);\n}",
          },
          { type: 'h', text: 'where + del (delete)' },
          { type: 'p', text: 'Remove e devolve o que foi apagado:' },
          {
            type: 'code',
            lang: 'ts',
            code: "async delete(id: number): Promise<Product> {\n    const [row] = await this.knex<ProductRow>('products')\n        .where({ id })\n        .del()\n        .returning('*');\n    return ProductFactory.toDomain(row);\n}",
          },
          { type: 'h', text: 'where + select + limit (findOne)' },
          { type: 'p', text: 'Busca um registro. `.limit(1)` garante no máximo uma linha:' },
          {
            type: 'code',
            lang: 'ts',
            code: "async findOne(id: number): Promise<Product> {\n    const [row] = await this.knex<ProductRow>('products')\n        .where({ id })\n        .select('*')\n        .limit(1);\n    return ProductFactory.toDomain(row);\n}",
          },
          { type: 'h', text: 'where(objeto) dinâmico (findAll com filtros)' },
          {
            type: 'p',
            text: 'Passar um objeto pro `.where()` gera `col = val AND …` para cada chave. A factory monta esse objeto só com os filtros preenchidos, então um objeto vazio (`{}`) vira "sem filtro" e retorna tudo:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "async findAll(filters: ProductFilters = {}): Promise<Product[]> {\n    const rows = await this.knex<ProductRow>('products')\n        .where(ProductFactory.toDatabaseFilters(filters))\n        .select('*');\n    return ProductFactory.toDomainList(rows);\n}",
          },
        ],
      },
      {
        id: 'passo-8-joins',
        title: 'Joins: ler dados relacionados',
        blocks: [
          {
            type: 'p',
            text: 'Quando a tabela tem foreign key (Passo 07), o repository quase sempre precisa devolver colunas das duas tabelas. Em vez de repetir o `join` em cada método, o padrão é isolar isso num **`baseQuery()` privado** e derivar todos os `find*` dele.',
          },

          { type: 'h', text: 'O padrão baseQuery()' },
          {
            type: 'code',
            lang: 'ts',
            code: "private baseQuery(): Knex.QueryBuilder<CartWithProductRow, CartWithProductRow[]> {\n    return this.knex<CartWithProductRow>('carts')\n        .innerJoin('products', 'carts.product_id', 'products.id')\n        .select(CartFactory.selectColumns);\n}\n\nasync findOne(id: number): Promise<Cart> {\n    const [row] = await this.baseQuery().where('carts.id', id).limit(1);\n    return CartFactory.toDomain(row);\n}",
          },
          {
            type: 'list',
            items: [
              '**`private`:** o join é detalhe interno do repository. Ninguém de fora monta query — use case e controller só chamam `findOne`/`findAll`.',
              '**`Knex.QueryBuilder<Row, Row[]>`:** o tipo de retorno de uma query ainda **não executada**. O primeiro parâmetro é a linha, o segundo o resultado final. É isso que permite continuar encadeando (`.where()`, `.limit()`) depois do `baseQuery()`.',
              '**Nada de `await` dentro do `baseQuery()`:** a query só dispara quando alguém dá `await` no builder. Por isso cada chamada devolve um builder novo, pronto pra receber filtros diferentes.',
              '**`CartWithProductRow`** é o tipo da linha *depois* do join — tem as colunas de `carts` mais as de `products` que você trouxe.',
            ],
          },
          {
            type: 'note',
            text: 'Repare no `.where(\'carts.id\', id)` em vez de `.where({ id })`. Com join, as duas tabelas têm coluna `id` — o objeto gera `WHERE id = ?` e o Postgres responde `column reference "id" is ambiguous`. **Depois de um join, qualifique sempre: `tabela.coluna`.**',
          },

          { type: 'h', text: 'selectColumns na factory' },
          {
            type: 'p',
            text: 'A lista de colunas do `select` mora na factory, junto do resto do mapeamento banco ↔ domínio. Colunas com nome repetido nas duas tabelas precisam de **alias**, senão uma sobrescreve a outra no objeto de resultado:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "static readonly selectColumns = [\n    'carts.id',\n    'carts.name',\n    'carts.product_id',\n    'carts.created_at',\n    'carts.updated_at',\n    'products.name as product_name', // alias: senão colide com carts.name\n];",
          },
          {
            type: 'p',
            text: 'Nunca use `select(\'*\')` com join: além da colisão de nomes, você traz colunas que ninguém pediu. Listar explicitamente também documenta o contrato da consulta.',
          },

          { type: 'h', text: 'innerJoin — relação obrigatória' },
          {
            type: 'p',
            text: 'O `innerJoin` só devolve linhas que têm par dos **dois** lados. É o certo quando a FK é `notNullable` (todo carrinho tem produto, como no exemplo acima). Se a FK for opcional, o inner join **some silenciosamente** com os registros sem par — bug clássico de "sumiu produto da listagem".',
          },

          { type: 'h', text: 'leftJoin — relação opcional' },
          {
            type: 'p',
            text: 'Mantém todas as linhas da tabela da esquerda; quando não há par à direita, as colunas da direita vêm `null`. É o caso do `user_id` opcional em `products` (Passo 07):',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "private baseQuery(): Knex.QueryBuilder<ProductWithUserRow, ProductWithUserRow[]> {\n    return this.knex<ProductWithUserRow>('products')\n        .leftJoin('users', 'products.user_id', 'users.id')\n        .select(ProductFactory.selectColumns);\n}",
          },
          {
            type: 'list',
            items: [
              'Produto sem dono continua aparecendo, com `user_name: null`.',
              'O tipo da linha tem que refletir isso: `user_name: string | null`. A factory decide o que fazer com o nulo ao montar o domínio.',
              'A regra prática: **FK `notNullable` → `innerJoin`; FK que aceita nulo → `leftJoin`.**',
            ],
          },

          { type: 'h', text: 'Dois joins — atravessando a pivot (N:N)' },
          {
            type: 'p',
            text: 'Numa tabela de junção (`product_categories`), o `baseQuery()` parte da pivot e junta as duas pontas. Os joins se encadeiam na ordem em que você escreve:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "private baseQuery(): Knex.QueryBuilder<ProductCategoryWithRelationsRow, ProductCategoryWithRelationsRow[]> {\n    return this.knex<ProductCategoryWithRelationsRow>('product_categories')\n        .innerJoin('products', 'product_categories.product_id', 'products.id')\n        .innerJoin('categories', 'product_categories.category_id', 'categories.id')\n        .select(ProductCategoryFactory.selectColumns);\n}",
          },
          {
            type: 'p',
            text: 'Aqui os dois `innerJoin` fazem sentido porque as FKs da pivot são `notNullable` — uma linha na pivot sem produto ou sem categoria não existe. E é essa consulta que justifica o `table.index(\'category_id\')` da migration: sem ele, filtrar por categoria varre a pivot inteira.',
          },

          { type: 'h', text: 'findAll com filtros sobre o join' },
          {
            type: 'p',
            text: 'Mesma ideia do `findAll` sem join, só que o objeto de filtros precisa vir com as chaves **qualificadas**:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "async findAll(filters: CartFilters = {}): Promise<Cart[]> {\n    const rows = await this.baseQuery()\n        .where(CartFactory.toDatabaseFilters(filters));\n    return CartFactory.toDomainList(rows);\n}\n\n// na factory — as chaves saem qualificadas por causa do join:\nstatic toDatabaseFilters(filters: CartFilters) {\n    const where: Record<string, unknown> = {};\n    if (filters.name) where['carts.name'] = filters.name;\n    if (filters.productId) where['carts.product_id'] = filters.productId;\n    return where;\n}",
          },
          {
            type: 'p',
            text: 'Filtros vazios (`{}`) viram "sem filtro" e o `baseQuery()` retorna tudo. Como o builder é encadeável, dá pra somar ordenação e paginação em cima: `.orderBy(\'carts.created_at\', \'desc\').limit(20)`.',
          },
          {
            type: 'note',
            text: 'Um join **N:N não é 1 linha por produto** — um produto em 3 categorias volta 3 vezes. Se o retorno esperado é um produto com uma lista de categorias, agrupe na factory (`toDomainList`) ou use agregação no banco (`json_agg`). Só o join não resolve isso.',
          },
        ],
      },
      {
        id: 'passo-8-extensoes',
        title: 'Extensões comuns',
        blocks: [
          { type: 'p', text: 'Para quando o repository crescer.' },
          { type: 'h', text: 'Busca parcial (ILIKE, case-insensitive)' },
          {
            type: 'code',
            lang: 'ts',
            code: "this.knex<ProductRow>('products').whereILike('name', `%${termo}%`);",
          },
          { type: 'h', text: 'Ordenação e paginação' },
          {
            type: 'code',
            lang: 'ts',
            code: "this.knex<ProductRow>('products')\n    .select('*')\n    .orderBy('created_at', 'desc')\n    .limit(20)\n    .offset(40); // página 3 (20 por página)",
          },
          { type: 'h', text: 'Vários where encadeados / operadores' },
          {
            type: 'code',
            lang: 'ts',
            code: "this.knex<ProductRow>('products')\n    .where('name', 'ilike', '%camisa%')\n    .andWhere('id', '>', 100)\n    .whereIn('id', [1, 2, 3])\n    .whereNotNull('name');",
          },
          { type: 'h', text: 'Contagem / agregação' },
          {
            type: 'code',
            lang: 'ts',
            code: "const [{ count }] = await this.knex<ProductRow>('products').count('* as count');",
          },
          { type: 'h', text: 'Transação' },
          { type: 'p', text: 'Todas as operações passam ou nenhuma persiste:' },
          {
            type: 'code',
            lang: 'ts',
            code: "await this.knex.transaction(async (trx) => {\n    const [product] = await trx<ProductRow>('products')\n        .insert({ name: 'x' })\n        .returning('*');\n    await trx('audit_log').insert({ action: 'create', product_id: product.id });\n});",
          },
          { type: 'h', text: 'first()' },
          { type: 'p', text: 'Atalho pra pegar só a primeira linha (evita o `[row]` + `.limit(1)`):' },
          {
            type: 'code',
            lang: 'ts',
            code: "const row = await this.knex<ProductRow>('products').where({ id }).first();",
          },
          { type: 'h', text: 'SQL cru (raw)' },
          {
            type: 'p',
            text: 'Escape hatch pra quando o builder não cobre o caso. Use bindings (`?`) pra evitar SQL injection:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "const { rows } = await this.knex.raw('SELECT * FROM products WHERE name = ?', [nome]);",
          },
          {
            type: 'note',
            text: 'Para inspecionar o SQL gerado sem rodar, encadeie `.toSQL()` ou dê `console.log` na query — o knex tem um `toString()` legível.',
          },
        ],
      },
    ],
  },

  {
    id: 'passo-9',
    number: '09',
    title: 'Middlewares',
    kicker: 'Fluxo da requisição',
    lead: 'Os middlewares ficam em `src/shared/middleware/` e resolvem duas coisas: centralizar o tratamento de erros (em vez de repetir `try/catch` em toda rota) e rodar verificações antes da rota. Um middleware é só uma função `(req, res, next)`; chamar `next()` passa a bola pro próximo, e `next(err)` pula direto pro tratamento de erro.',
    sections: [
      {
        id: 'passo-9-error',
        title: 'errorHandler.ts',
        blocks: [
          {
            type: 'p',
            text: 'O error handler do Express é reconhecido pela assinatura de **4 parâmetros** (`err, req, res, next`) e precisa ser o **último** `app.use`, depois de todas as rotas. Junto vem o `AppError`, pra lançar erros com status HTTP significativo:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: '// src/shared/middleware/errorHandler.ts\nexport class AppError extends Error {\n    constructor(public readonly statusCode: number, message: string) {\n        super(message);\n        this.name = "AppError";\n    }\n}\n\nexport const errorHandler = (err, _req, res, _next) => {\n    if (err instanceof AppError) {\n        return res.status(err.statusCode).json({ message: err.message });\n    }\n    console.error(err);\n    return res.status(500).json({ message: "Internal server error" });\n};',
          },
          { type: 'p', text: 'Registrado no `app.ts`, **por último**:' },
          {
            type: 'code',
            lang: 'ts',
            code: "app.use('/api/products', productRouter)\napp.use(errorHandler) // depois de todas as rotas",
          },
          {
            type: 'p',
            text: 'Agora as camadas de negócio podem lançar erros com significado, sem tratar status na rota:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: 'const product = await this.repository.findOne(id);\nif (!product) throw new AppError(404, "Product not found");\n// cliente recebe: 404 { "message": "Product not found" }',
          },
        ],
      },
      {
        id: 'passo-9-async',
        title: 'asyncHandler.ts',
        blocks: [
          {
            type: 'p',
            text: 'No **Express 4**, erros de handlers `async` **não chegam sozinhos** ao error handler — só o que passa por `next(err)`. O `asyncHandler` é um wrapper que captura a rejeição da Promise e faz esse `next()` automaticamente, dispensando `try/catch` nas rotas:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: '// src/shared/middleware/asyncHandler.ts\nexport const asyncHandler =\n    (handler) =>\n    (req, res, next) => {\n        Promise.resolve(handler(req, res, next)).catch(next);\n    };',
          },
          {
            type: 'p',
            text: 'Uso na rota — só o caminho feliz; qualquer erro cai no `errorHandler`:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "productRouter.get('/:id', asyncHandler(async (req, res) => {\n    const result = await productController.findOne(Number(req.params.id));\n    res.status(200).json(result);\n}));",
          },
          {
            type: 'note',
            text: 'No Express 5 isso passou a ser automático e o wrapper deixaria de ser necessário; como o runtime aqui é o 4, ele ainda é.',
          },
        ],
      },
      {
        id: 'passo-9-auth',
        title: 'ensureAuth.ts',
        blocks: [
          {
            type: 'p',
            text: 'Verifica se a requisição traz o header `Authorization`. Se não vier, encaminha um `401` pro error handler; se vier, segue com `next()`. Como é síncrono, **não** precisa do `asyncHandler`:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: '// src/shared/middleware/ensureAuth.ts\nexport const ensureAuth = (req, _res, next) => {\n    const { authorization } = req.headers;\n    if (!authorization) {\n        return next(new AppError(401, "Missing authorization header"));\n    }\n    return next();\n};',
          },
          { type: 'p', text: 'Dá pra aplicar em três granularidades:' },
          {
            type: 'code',
            lang: 'ts',
            code: "productRouter.get('/', ensureAuth, handler); // 1. só nesta rota\nproductRouter.use(ensureAuth);               // 2. em todas as rotas do router\napp.use(ensureAuth);                         // 3. na app inteira (cuidado com rotas públicas, ex: /api/health)",
          },
          {
            type: 'p',
            text: 'No projeto ele está no nível do router de produtos (opção 2). Teste rápido:',
          },
          {
            type: 'code',
            lang: 'bash',
            code: 'curl -i http://localhost:3000/api/products                          # 401\ncurl -i http://localhost:3000/api/products -H "Authorization: Bearer abc123"  # passa',
          },
          {
            type: 'note',
            text: 'Ele só verifica a **presença** do header — não valida o token. Validar (formato `Bearer`, JWT, etc.) é o passo seguinte quando for implementar autenticação de verdade.',
          },
        ],
      },
      {
        id: 'passo-9-fluxo',
        title: 'O fluxo completo de um erro',
        blocks: [
          {
            type: 'tree',
            code: 'rota async lança / ensureAuth barra\n      ↓\nasyncHandler (.catch) ou next(new AppError(...))\n      ↓\nnext(err)  →  Express detecta "next com argumento"\n      ↓\nerrorHandler  →  AppError usa seu status; qualquer outro vira 500',
          },
          {
            type: 'links',
            title: 'Links úteis (como construir um middleware)',
            items: [
              { label: 'Escrever middlewares (guia oficial)', href: 'https://expressjs.com/en/guide/writing-middleware.html' },
              { label: 'Usar/registrar middlewares (guia oficial)', href: 'https://expressjs.com/en/guide/using-middleware.html' },
              { label: 'Tratamento de erros no Express (guia oficial)', href: 'https://expressjs.com/en/guide/error-handling.html' },
              { label: 'API de app.use / router (referência v5)', href: 'https://expressjs.com/en/5x/api/#app.use' },
              { label: 'next() e o fluxo de handlers (referência v5)', href: 'https://expressjs.com/en/5x/api/#req' },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'passo-10',
    number: '10',
    title: 'Serviços externos (axios)',
    kicker: 'Integrações',
    lead: 'Para consumir APIs de terceiros o boilerplate usa o axios. A ideia é a mesma do knex no repository: uma instância única configurada num só lugar, injetada nos services pelo construtor. Assim a regra de negócio não conhece o axios direto — fica testável e o transporte é trocável.',
    sections: [
      {
        id: 'passo-10-install',
        title: 'Instalação',
        blocks: [{ type: 'code', lang: 'bash', code: 'npm i axios' }],
      },
      {
        id: 'passo-10-http',
        title: 'src/config/http.ts',
        blocks: [
          {
            type: 'p',
            text: 'Centraliza a configuração da chamada externa numa instância criada com `axios.create`. Toda `baseURL`, `timeout` e headers padrão ficam aqui — os services só chamam `this.http.get(\'/rota\')`:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "// src/config/http.ts\nimport 'dotenv/config';\nimport axios, { type AxiosInstance } from 'axios';\n\nconst httpClient: AxiosInstance = axios.create({\n  baseURL: process.env.EXTERNAL_API_URL ?? 'https://jsonplaceholder.typicode.com',\n  timeout: 5000,\n  headers: {\n    'Content-Type': 'application/json',\n  },\n});\n\nexport default httpClient;",
          },
          { type: 'h', text: 'Por que uma instância e não o axios global' },
          {
            type: 'list',
            items: [
              '**`baseURL`** — os services usam só o caminho relativo (`/todos/1`); trocar o host da API externa é mexer em uma linha (ou no `.env`).',
              '**`timeout`** — sem ele uma API externa lenta trava a requisição indefinidamente. 5s é um ponto de partida razoável.',
              '**`headers`** — cabeçalhos padrão (`Content-Type`, e mais tarde tokens de auth) aplicados a todas as chamadas.',
              '**`import \'dotenv/config\'`** no topo garante que o `EXTERNAL_API_URL` seja lido do `.env` (mesmo modelo do `knexfile.ts` e do `src/config/database.ts`).',
            ],
          },
          {
            type: 'note',
            text: 'A `baseURL` cai num fallback (`jsonplaceholder.typicode.com`) quando `EXTERNAL_API_URL` não está definida — útil pra rodar o exemplo sem configurar nada.',
          },
        ],
      },
      {
        id: 'passo-10-service',
        title: 'src/shared/service/',
        blocks: [
          {
            type: 'p',
            text: 'O service recebe o `AxiosInstance` pelo construtor e traduz a resposta crua (`{ data }`) para o domínio. Tipar o retorno (`this.http.get<Todo>`) faz o axios devolver `data` já tipado:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "// src/shared/service/index.ts\nimport type { AxiosInstance } from 'axios';\nimport type { Todo, TodoInput, TodoServiceInterface } from './interface.ts';\n\nexport class TodoService implements TodoServiceInterface {\n    constructor(private readonly http: AxiosInstance) {}\n\n    async getTodo(id: number): Promise<Todo> {\n        const { data } = await this.http.get<Todo>(`/todos/${id}`);\n        return data;\n    }\n\n    async createTodo(data: TodoInput): Promise<Todo> {\n        const { data: created } = await this.http.post<Todo>('/todos', data);\n        return created;\n    }\n}",
          },
          {
            type: 'p',
            text: 'Uma **interface** define o formato do recurso externo e o contrato do service — os use cases dependem da interface, não da classe concreta:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "// src/shared/service/interface.ts\nexport interface Todo {\n    id: number;\n    userId: number;\n    title: string;\n    completed: boolean;\n}\n\nexport type TodoInput = Omit<Todo, 'id'>;\n\nexport interface TodoServiceInterface {\n    getTodo(id: number): Promise<Todo>;\n    createTodo(data: TodoInput): Promise<Todo>;\n}",
          },
        ],
      },
      {
        id: 'passo-10-composition',
        title: 'Composition root',
        blocks: [
          {
            type: 'p',
            text: 'A instância única é criada uma vez e injetada no service — mesmo lugar onde o router é montado (como o knex é passado ao repository no Passo 8):',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "import httpClient from '../../config/http.ts';\nimport { TodoService } from '../../shared/service/index.ts';\n\nconst todoService = new TodoService(httpClient);",
          },
        ],
      },
      {
        id: 'passo-10-padroes',
        title: 'Padrões comuns',
        blocks: [
          { type: 'h', text: 'Query params' },
          {
            type: 'p',
            text: 'O axios serializa o objeto `params` na URL (`?completed=true&_limit=10`):',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "this.http.get<Todo[]>('/todos', { params: { completed: true, _limit: 10 } });",
          },
          { type: 'h', text: 'Auth por requisição / headers extras' },
          {
            type: 'code',
            lang: 'ts',
            code: "this.http.get<Todo>(`/todos/${id}`, {\n    headers: { Authorization: `Bearer ${token}` },\n});",
          },
          { type: 'h', text: 'Convertendo o erro pro AppError' },
          {
            type: 'p',
            text: 'O axios lança em status >= 400; `isAxiosError` dá acesso a `response.status`. Combina com o `errorHandler` do Passo 9:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "import axios from 'axios';\nimport { AppError } from '../middleware/errorHandler.ts';\n\ntry {\n    const { data } = await this.http.get<Todo>(`/todos/${id}`);\n    return data;\n} catch (err) {\n    if (axios.isAxiosError(err) && err.response?.status === 404) {\n        throw new AppError(404, 'Todo not found');\n    }\n    throw new AppError(502, 'External service unavailable');\n}",
          },
          { type: 'h', text: 'Header de auth pra todas as chamadas (interceptor)' },
          {
            type: 'p',
            text: 'Injeta o token antes de cada requisição, sem repetir em cada método:',
          },
          {
            type: 'code',
            lang: 'ts',
            code: "httpClient.interceptors.request.use((config) => {\n    config.headers.Authorization = `Bearer ${process.env.EXTERNAL_API_TOKEN}`;\n    return config;\n});",
          },
          {
            type: 'note',
            text: 'Lembre de adicionar `EXTERNAL_API_URL` (e um eventual `EXTERNAL_API_TOKEN`) ao `.env` do Passo 5.',
          },
        ],
      },
    ],
  },

  {
    id: 'referencias',
    number: '↗',
    title: 'Links de apoio',
    kicker: 'Apêndice',
    lead: 'Referências para consultar caso trave em algum passo.',
    sections: [
      {
        id: 'referencias-lista',
        title: 'Documentação e tutoriais',
        blocks: [
          {
            type: 'links',
            items: [
              { label: 'Express — docs oficiais (v5)', href: 'https://expressjs.com/en/5x/api/' },
              { label: 'Swagger + Express + TypeScript (tutorial)', href: 'https://medium.com/@devsfutureinc/how-to-create-a-express-typescript-swagger-node-js-template-6387a2a02afd' },
              { label: 'tsx — docs oficiais', href: 'https://tsx.hirok.io/' },
              { label: 'Docker Compose — referência de services', href: 'https://docs.docker.com/reference/compose-file/services/' },
              { label: 'Knex.js — docs oficiais', href: 'https://knexjs.org/guide/' },
              { label: 'Axios — docs oficiais', href: 'https://axios-http.com/docs/intro' },
              { label: 'Knex.js com TypeScript + PostgreSQL (LuizTools)', href: 'https://www.luiztools.com.br/post/tutorial-de-knex-js-com-typescript-postgresql/' },
              { label: 'Iniciando um projeto Node + Express + TypeScript', href: 'https://dev.to/carlosorioli/iniciando-um-projeto-nodejs-express-com-typescript-4bfl' },
            ],
          },
        ],
      },
    ],
  },
]
