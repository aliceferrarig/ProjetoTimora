# Agenda Noir — Plataforma SaaS de Agendamentos Premium

Sistema completo de agendamentos online com design premium e visual sofisticado.
Desenvolvido com React, Vite, Tailwind e Supabase.

---

## ✦ Funcionalidades

- **Landing Page** premium com hero, funcionalidades, depoimentos, FAQ, planos e footer
- **Autenticação** completa (login, cadastro, recuperação de senha) via Supabase Auth
- **Dashboard** com métricas, gráficos (Recharts) e agendamentos do dia
- **Agendamentos** — CRUD completo, detecção de conflitos, visualização em lista e calendário
- **Clientes** — Cadastro com histórico de atendimentos
- **Serviços** — Gerenciamento com duração, preço e categoria
- **Profissionais** — Equipe com especialidades e métricas
- **Configurações** — Dados do negócio e conta

---

## 🚀 Como rodar

### 1. Instalar dependências
\`\`\`bash
npm install
\`\`\`

### 2. Configurar Supabase
1. Crie um projeto em [supabase.com](https://supabase.com)
2. Execute o arquivo `supabase-schema.sql` no SQL Editor do Supabase
3. Copie `.env.example` para `.env` e preencha suas credenciais

\`\`\`bash
cp .env.example .env
\`\`\`

### 3. Rodar o projeto
\`\`\`bash
npm run dev
\`\`\`

### 4. Build para produção
\`\`\`bash
npm run build
```

---

## 🗃️ Banco de Dados (Supabase)

Execute o arquivo `supabase-schema.sql` no SQL Editor do seu projeto Supabase.

### Tabelas criadas:
| Tabela | Descrição |
|--------|-----------|
| `clients` | Clientes cadastrados |
| `services` | Serviços oferecidos |
| `professionals` | Equipe de profissionais |
| `appointments` | Agendamentos com relacionamentos |

Todas as tabelas têm **Row Level Security (RLS)** habilitado — cada usuário vê apenas seus próprios dados.

---

## 🎨 Design

- **Paleta**: Preto (#0a0a0b), Dourado (#c9a96e), Verde-petróleo (#2d6a5e), Vinho (#7c2d3e)
- **Tipografia**: Cormorant Garamond (serif, títulos) + DM Sans (sans-serif, corpo)
- **Estilo**: Elegante, cinematográfico, luxury dark — grid de pontos, gradientes radiais, microinterações

---

## 📦 Tecnologias

- **React 18** + Vite
- **Supabase** (Auth + Database + RLS)
- **Recharts** (gráficos)
- **Lucide React** (ícones)
- CSS-in-JS puro (zero dependências de UI)

---

## 🔐 Segurança

- Autenticação via Supabase Auth (JWT)
- Row Level Security em todas as tabelas
- Sem dados compartilhados entre usuários
- Conformidade com LGPD

---

*Desenvolvido com elegância para negócios premium. ✦*
