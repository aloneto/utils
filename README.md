# ESI Exata - Headless Commerce Starter

Starter minimalista para acelerar a criação de uma stack headless commerce híbrida (B2C/B2B) com frontend Next.js, API REST documentada em OpenAPI e banco PostgreSQL.

## Estrutura

- `openapi.yaml`: especificação OpenAPI 3.0 da API ESI Exata com autenticação JWT, catálogo, carrinho, checkout, pedidos e integrações Pix/Bling.
- `schema.sql`: script de criação das tabelas, índices e views do PostgreSQL.
- `frontend_next/`: scaffold Next.js 15 com TailwindCSS, paleta preto/dourado/branco e páginas estáticas responsivas.

## Frontend

1. A partir da raiz do repositório, entre na pasta do frontend:

   ```bash
   cd frontend_next
   ```

2. Instale as dependências e suba o servidor de desenvolvimento:

   ```bash
   npm install
   npm run dev
   ```

- O projeto usa o diretório `app/` do Next.js, rotas estáticas e Tailwind configurado com a paleta da marca.
- Ajuste variáveis de ambiente (`NEXT_PUBLIC_API_URL`) conforme for integrar a API.

## API

Implemente a API conforme o contrato em `openapi.yaml`. Sugestão de stack: Node.js + Express/Fastify, autenticação JWT, gateway Pix/Cartão (Pagar.me) e integração com Bling via webhooks.

## Banco de dados

Execute `schema.sql` no PostgreSQL (ex. RDS). O schema inclui:

- Usuários, organizações e vínculos B2B (`user_orgs`).
- Catálogo sem variações com índices GIN trigram para busca.
- Carrinho, pedidos, itens e intents de pagamento.
- Log de webhooks para auditoria.

## Próximos passos

- Conectar o frontend aos endpoints reais (SSR/CSR conforme necessidade).
- Implementar autenticação segura com refresh token e cookies HttpOnly.
- Integrar cálculo de frete e Pix/Card.
- Configurar CI/CD, observabilidade e WAF/CDN.
