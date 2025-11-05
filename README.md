# Task Manager - Sistema de Gerenciamento de Tarefas

Sistema completo de gerenciamento de tarefas com backend em Node.js/Express e frontend em Next.js.

## Estrutura do Projeto

```
tbl-allan-apitasks/
├── backend/          # API REST em Node.js + Express + SQLite
└── frontend/         # Interface em Next.js + TypeScript + Tailwind CSS
```

## Funcionalidades

- ✅ **CRUD Completo de Tarefas**
  - Criar novas tarefas
  - Listar todas as tarefas
  - Editar tarefas existentes
  - Deletar tarefas
  - Marcar como concluída/pendente

- 🔍 **Filtros**
  - Todas as tarefas
  - Tarefas pendentes
  - Tarefas concluídas

- 🎨 **Interface Moderna**
  - Design responsivo
  - Interface intuitiva
  - Animações e transições suaves

## Como Executar

### Backend (API)

```bash
cd backend
npm install
npm start
```

A API estará disponível em: `http://localhost:3001`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

O frontend estará disponível em: `http://localhost:4000`

## Tecnologias Utilizadas

### Backend
- Node.js
- Express.js
- SQLite
- Sequelize ORM
- CORS

### Frontend
- Next.js 16
- TypeScript
- Tailwind CSS
- Heroicons
- React Hooks

## API Endpoints

- `GET /tasks` - Listar todas as tarefas
- `GET /tasks?status=pendente` - Listar tarefas pendentes
- `GET /tasks?status=concluida` - Listar tarefas concluídas
- `POST /tasks` - Criar nova tarefa
- `PUT /tasks/:id` - Atualizar tarefa
- `DELETE /tasks/:id` - Deletar tarefa

## Autor

Sistema desenvolvido para gerenciamento eficiente de tarefas.