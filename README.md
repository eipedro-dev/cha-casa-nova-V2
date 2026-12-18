# Chá de Casa Nova 🏠

Aplicação web full stack para organizar a lista de presentes de um chá de casa nova. Os anfitriões cadastram os presentes num painel administrativo e compartilham um link. Os convidados escolhem um item e decidem como presentear: **reservando** para comprar e entregar pessoalmente, ou **contribuindo via Pix**.

> **Demo:** [front-end](https://SEU-PROJETO.vercel.app) · [API](https://SEU-SERVICO.onrender.com/health)
> Painel: `/admin` (senha de demonstração informada abaixo, na seção "Demo")

<p align="center">
  <img src="docs/screenshots/home.png" width="200" alt="Convite" />
  <img src="docs/screenshots/presentes.png" width="200" alt="Lista de presentes" />
  <img src="docs/screenshots/detalhes.png" width="200" alt="Detalhes do presente" />
  <img src="docs/screenshots/pix.png" width="200" alt="Pagamento via Pix" />
</p>

<p align="center">
  <img src="docs/screenshots/admin.png" width="820" alt="Painel administrativo" />
</p>

## Funcionalidades

**Convidados**
- Convite com data, endereço e link para o Google Maps.
- Lista de presentes com imagem, descrição, preço estimado e link de sugestão de compra (Mercado Livre, Shopee etc.).
- **Reserva de presente** informando só o nome. O item fica indisponível na hora e ninguém compra repetido.
- **Pix manual sem gateway**: QR Code e "Pix copia e cola" gerados com o valor do presente.
- Filtro entre presentes disponíveis e todos, além de estados de carregamento, erro e lista vazia.

**Anfitriões (painel `/admin`)**
- Login com senha e sessão via JWT.
- Resumo com total de presentes, disponíveis, reservados e valor reservado.
- CRUD completo de presentes, com validação no cliente e no servidor.
- Nome de quem reservou e data da reserva. **Esse nome só aparece no painel**: a API pública nunca o expõe.
- Liberar uma reserva, que devolve o presente à lista. Busca por presente ou convidado.

## Stack

| Camada | Tecnologias |
| --- | --- |
| Front-end | React 19, TypeScript, Vite, Tailwind CSS, React Router 7, React Compiler, lucide-react, qrcode.react |
| Back-end | Node.js, Express 5, TypeScript, Zod, JWT, express-rate-limit |
| Banco | PostgreSQL + Prisma 7 (driver adapter `pg`) |
| Deploy | Vercel (web), Render (API), Neon (Postgres) |

## Decisões técnicas

- **Reserva atômica, sem condição de corrida.** A reserva é um único `UPDATE ... WHERE status = 'AVAILABLE'`. Se dois convidados clicarem ao mesmo tempo, só um consegue; o outro recebe `409 Conflict` e a interface atualiza o card.
- **Privacidade por DTO.** As rotas públicas e as do painel usam formatos de resposta diferentes (`PublicGiftDTO` e `AdminGiftDTO`). O campo `reservedBy` simplesmente não existe na resposta pública.
- **Pix BR Code gerado localmente.** O payload EMV (com CRC16-CCITT) é montado na API a partir da chave, do recebedor e do valor do presente. Não depende de gateway e foi conferido contra o exemplo oficial do Banco Central.
- **API em camadas.** `routes → controllers → services → repositories`, com `validators` (Zod) e `middlewares` (auth, erros, rate limit). Os erros de domínio (`AppError`, `NotFoundError`, `ConflictError`) viram respostas HTTP num único error handler.
- **Segurança.** A senha do admin é comparada em tempo constante (`timingSafeEqual`). O login e a reserva têm rate limit. URLs de compra aceitam só `http(s)`, o que bloqueia `javascript:`. O CORS é restrito à origem do front.
- **Performance.** O painel admin é carregado sob demanda (`React.lazy`), então os convidados baixam menos JavaScript. A ilustração do convite foi convertida de um SVG de 1,28 MB para um WebP de 167 KB.
- **Acessibilidade.** Os modais usam `<dialog>` nativo, com foco preso e fechamento por Esc. Também há labels, `aria-*` e estados de foco visíveis.

## Como rodar localmente

Pré-requisitos: Node.js 20.19+ e Docker (ou qualquer Postgres).

```bash
# 1. Banco de dados
docker compose up -d

# 2. API
cd api
cp .env.example .env          # ajuste ADMIN_PASSWORD e JWT_SECRET
npm install
npm run db:migrate            # cria as tabelas
npm run db:seed               # cadastra presentes de exemplo
npm run dev                   # http://localhost:3333

# 3. Front-end (em outro terminal)
cd web
cp .env.example .env
npm install
npm run dev                   # http://localhost:5173
```

> Sem Docker? Use `npx prisma dev` dentro de `api/` para subir um Postgres local e copie a URL exibida para `DATABASE_URL`.

### Variáveis de ambiente

**API (`api/.env`)**

| Variável | Descrição |
| --- | --- |
| `DATABASE_URL` | Connection string do Postgres |
| `CORS_ORIGIN` | Origens liberadas, separadas por vírgula |
| `ADMIN_PASSWORD` | Senha do painel (mínimo de 8 caracteres) |
| `JWT_SECRET` | Segredo do token (mínimo de 32 caracteres) |
| `PIX_KEY`, `PIX_RECEIVER_NAME`, `PIX_CITY` | Dados do Pix exibidos aos convidados |

**Web (`web/.env`)**

| Variável | Descrição |
| --- | --- |
| `VITE_API_URL` | URL da API |
| `VITE_DEMO_MODE` | `false` esconde o aviso de chave Pix fictícia |
| `VITE_DEMO_PASSWORD_HINT` | Opcional: mostra a senha de demonstração na tela de login |

## API

| Método | Rota | Acesso | Descrição |
| --- | --- | --- | --- |
| `GET` | `/gifts` | público | Lista presentes (sem dados de quem reservou) |
| `POST` | `/gifts/:id/reserve` | público | Reserva um presente `{ name }` |
| `GET` | `/gifts/:id/pix` | público | Chave Pix e payload "copia e cola" com o valor |
| `POST` | `/auth/login` | público | `{ password }` → `{ token }` |
| `GET` | `/auth/me` | admin | Valida a sessão |
| `GET` | `/admin/gifts` | admin | Lista completa, com `reservedBy` e `reservedAt` |
| `POST` | `/admin/gifts` | admin | Cadastra presente |
| `PUT` | `/admin/gifts/:id` | admin | Edita presente |
| `DELETE` | `/admin/gifts/:id` | admin | Exclui presente |
| `POST` | `/admin/gifts/:id/release` | admin | Libera uma reserva |

## Estrutura

```text
├── api/
│   ├── prisma/              # schema, migrations e seed
│   └── src/
│       ├── config/          # env (validado com Zod) e cliente Prisma
│       ├── controllers/
│       ├── middlewares/     # auth, erros, rate limit
│       ├── repositories/
│       ├── routes/
│       ├── services/
│       ├── utils/           # erros de domínio, gerador de Pix
│       └── validators/
└── web/
    └── src/
        ├── components/      # admin, gifts, layout, ui
        ├── hooks/
        ├── lib/             # cliente HTTP, formatação, dados do evento
        ├── pages/           # public e admin
        ├── services/
        └── types/
```

## Deploy

1. **Banco:** crie um projeto no [Neon](https://neon.tech) e copie a connection string.
2. **API:** no [Render](https://render.com), use **New → Blueprint** apontando para este repositório. O `render.yaml` já configura build, migrations e health check. Preencha `DATABASE_URL`, `CORS_ORIGIN` e `ADMIN_PASSWORD`. Para popular o banco, rode `npm run db:seed` uma vez com a `DATABASE_URL` do Neon.
3. **Web:** na [Vercel](https://vercel.com), importe o repositório com **Root Directory = `web`** e defina `VITE_API_URL` com a URL da API. O `vercel.json` cuida das rotas da SPA.

## Demo

A senha do painel na demo é `SENHA-DA-DEMO`. A chave Pix exibida é fictícia.

## Próximos passos

- Confirmação automática de Pix (gateway ou webhook do banco)
- Notificação aos anfitriões quando um presente for reservado
- Histórico de reservas e cancelamento pelo convidado
- Upload de imagens dos presentes
- Personalização do evento pelo painel (tema, data e endereço) e suporte a outros eventos (casamento, chá de bebê)

## Licença

[MIT](LICENSE)
