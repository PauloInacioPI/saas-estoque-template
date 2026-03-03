<p align="center">
  <img src="https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-8.x-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind-3.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
</p>

<h1 align="center">&#128230; SaaS Controle de Estoque</h1>

<p align="center">
  <b>Template pronto para implementar</b> — todos os controllers retornam <code>501 Not Implemented</code>.<br>
  Sua missao: transformar os stubs em um sistema SaaS completo e funcional.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-template-orange?style=flat-square" />
  <img src="https://img.shields.io/badge/controllers-stubs%20501-red?style=flat-square" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" />
</p>

---

## O que e este projeto?

Um sistema **multi-tenant** de controle de estoque onde multiplas empresas usam o mesmo sistema, mas cada uma so ve **seus proprios dados**. E assim que todo SaaS funciona (Notion, Slack, etc).

```
    Empresa A                    Empresa B
   (Padaria)                   (Pet Shop)
       |                           |
  Seus produtos              Seus produtos
  Suas categorias            Suas categorias
  Seu estoque                Seu estoque
       |                           |
       +--- MESMO SISTEMA ---------+
             DADOS ISOLADOS
```

## Funcionalidades para implementar

| Modulo | O que faz | Controller |
|--------|-----------|------------|
| **Auth** | Registro + Login (bcrypt + JWT) | `authController.js` |
| **Categorias** | CRUD completo | `categoriaController.js` |
| **Produtos** | CRUD + JOIN + filtros | `produtoController.js` |
| **Movimentacoes** | Entrada/Saida de estoque com transacao SQL | `movimentacaoController.js` |
| **Dashboard** | Estatisticas (COUNT, SUM, alertas) | `dashboardController.js` |
| **Usuarios** | Gerenciamento (somente admin) | `usuarioController.js` |

## Arquitetura

```
saas-estoque-template/
|
|-- backend/                    # Node.js + Express
|   |-- src/
|   |   |-- controllers/        # <- AQUI voce implementa (stubs 501)
|   |   |-- database/
|   |   |   |-- connection.js   # Pool de conexoes MySQL
|   |   |   |-- migration.sql   # 5 tabelas prontas
|   |   |-- middlewares/
|   |   |   |-- auth.js         # JWT middleware (pronto)
|   |   |-- routes/             # Rotas definidas (prontas)
|   |   |-- app.js              # Express server (pronto)
|   |-- .env.example            # Variaveis de ambiente
|   |-- package.json
|
|-- frontend/                   # React + TypeScript + Vite
|   |-- src/
|   |   |-- components/         # AppLayout, Sidebar, StatCard
|   |   |-- contexts/           # AuthContext
|   |   |-- pages/              # Dashboard, Produtos, Login...
|   |   |-- services/api.ts     # apiFetch generico com Bearer token
|   |   |-- types/index.ts      # Interfaces TypeScript
|   |-- vite.config.ts          # Proxy /api -> localhost:3737
|   |-- package.json
```

## Stack

| Tecnologia | Funcao |
|------------|--------|
| **Express** | Framework web (rotas, middleware, error handler) |
| **MySQL** | Banco relacional (5 tabelas, FK, indices) |
| **mysql2** | Driver MySQL com Promises |
| **bcryptjs** | Hash de senhas (salt + hash) |
| **jsonwebtoken** | Tokens JWT para autenticacao |
| **React 18** | Biblioteca de UI |
| **TypeScript** | Tipagem estatica |
| **Vite** | Bundler + dev server com proxy |
| **Tailwind CSS** | Classes utilitarias para estilizacao |
| **React Router 6** | Roteamento SPA |
| **lucide-react** | Icones |

## Banco de Dados — 5 Tabelas

```sql
empresas          -- Tenant (cada empresa e um tenant)
  |
  |-- users       -- Usuarios (admin, gerente, estoquista)
  |-- categorias  -- Categorias de produtos
  |-- produtos    -- Produtos (FK -> categorias)
  |-- movimentacoes  -- Entrada/saida de estoque (FK -> produtos, users)
```

Todas as tabelas tem `empresa_id` — isso garante o **isolamento multi-tenant**.

## Roles (RBAC)

| Role | Permissao |
|------|-----------|
| `admin` | Tudo — CRUD + gerenciar usuarios + config |
| `gerente` | CRUD de produtos, categorias, movimentacoes |
| `estoquista` | Apenas registrar entrada/saida de estoque |

## Como comecar

### 1. Clone o repositorio

```bash
git clone https://github.com/PauloInacioPI/saas-estoque-template.git
cd saas-estoque-template
```

### 2. Instale as dependencias

```bash
# Backend
cd backend
npm install

# Frontend (em outro terminal)
cd frontend
npm install
```

### 3. Configure o banco de dados

```bash
# Copie o .env de exemplo
cd backend
cp .env.example .env
# Edite o .env com suas credenciais MySQL
```

### 4. Rode a migration

```bash
mysql -u root -p < src/database/migration.sql
```

### 5. Inicie o backend

```bash
cd backend
npm run dev
# Servidor rodando em http://localhost:3737
```

### 6. Inicie o frontend

```bash
cd frontend
npm run dev
# Abrira em http://localhost:5174
```

### 7. Teste o health check

```bash
curl http://localhost:3737/health
# {"status":"ok","timestamp":"2026-03-03T..."}
```

## O que esta pronto vs o que voce implementa

| Componente | Status |
|------------|--------|
| Estrutura de pastas | ✅ Pronto |
| Rotas (Express) | ✅ Pronto |
| Middleware JWT | ✅ Pronto |
| Migration SQL | ✅ Pronto |
| Connection pool | ✅ Pronto |
| Frontend (paginas/componentes) | ✅ Pronto |
| `apiFetch` com token | ✅ Pronto |
| `AuthContext` | ✅ Pronto |
| **authController** | &#128312; Stub — implementar |
| **categoriaController** | &#128312; Stub — implementar |
| **produtoController** | &#128312; Stub — implementar |
| **movimentacaoController** | &#128312; Stub — implementar |
| **dashboardController** | &#128312; Stub — implementar |
| **usuarioController** | &#128312; Stub — implementar |

## Variaveis de ambiente

```env
NODE_ENV=development
PORT=3737

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=saas_estoque

JWT_SECRET=trocar_por_uma_chave_secreta_longa_e_aleatoria
JWT_EXPIRES_IN=7d
```

> **Nunca commite o `.env`** — ele ja esta no `.gitignore`.

## Scripts disponiveis

### Backend
| Comando | Descricao |
|---------|-----------|
| `npm run dev` | Inicia com nodemon (auto-restart) |
| `npm start` | Inicia em producao |

### Frontend
| Comando | Descricao |
|---------|-----------|
| `npm run dev` | Dev server (porta 5174) |
| `npm run build` | Build para producao |
| `npm run preview` | Preview do build |

---

<p align="center">
  Feito com &#10084;&#65039; para a <b>Apostila SaaS Controle de Estoque</b>
</p>
