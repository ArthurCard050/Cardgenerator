## 🎨 CardCrafter Pro

Aplicação profissional para criar cards de redes sociais com design de alta qualidade e interface moderna.

### ✨ Destaques

- 🎯 Interface moderna e intuitiva com animações suaves
- 🎨 Sistema completo de gerenciamento de marca
- 🗑️ Exclusão de projetos com confirmação
- 📱 Design responsivo e profissional
- ⚡ Performance otimizada com Framer Motion
- 🎭 Componentes UI baseados em Radix UI

### 🚀 Configuração Inicial

1. **Instalar dependências:**
```bash
npm install
```

2. **Configurar banco de dados local:**
```bash
npx wrangler d1 migrations apply --local DB
```

3. **(Opcional) Configurar API do Unsplash:**
   - Edite o arquivo `.dev.vars`
   - Adicione sua chave da API do Unsplash (obtenha em https://unsplash.com/developers)

### 🎮 Rodar o Projeto

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

### 🎯 Funcionalidades

- ✅ Criar e gerenciar projetos de cards (single ou carousel)
- ✅ Excluir projetos com diálogo de confirmação
- ✅ Gerenciar configurações de marca (cores, logos, fontes)
- ✅ Upload de imagens para R2 (Cloudflare)
- ✅ Busca de imagens no Unsplash (requer API key)
- ✅ Geração de HTML otimizado para os cards
- ✅ Preview em tempo real dos cards
- ✅ Download de HTML gerado
- ✅ Banco de dados local com D1 (SQLite)
- ✅ Interface com animações e transições suaves

### 🛠️ Tecnologias

**Frontend:**
- React 19 + TypeScript
- TailwindCSS
- Framer Motion (animações)
- Radix UI (componentes acessíveis)
- Lucide React (ícones)

**Backend:**
- Hono (API framework)
- Cloudflare Workers
- D1 Database (SQLite)
- R2 Storage

**Build Tools:**
- Vite
- TypeScript
- ESLint

### 📦 Bibliotecas UI

- `@radix-ui/react-*` - Componentes acessíveis e sem estilo
- `framer-motion` - Animações fluidas
- `class-variance-authority` - Variantes de componentes
- `tailwind-merge` - Merge inteligente de classes Tailwind
