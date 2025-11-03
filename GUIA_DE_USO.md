# 📖 Guia de Uso - CardCrafter Pro

## 🎯 Visão Geral

O CardCrafter Pro é uma aplicação completa para criar cards profissionais para Instagram com design moderno e funcionalidades avançadas.

## 🚀 Primeiros Passos

### 1. Configurar o Projeto

```bash
# Instalar dependências
npm install

# Configurar banco de dados
npx wrangler d1 migrations apply --local DB

# Iniciar servidor de desenvolvimento
npm run dev
```

### 2. Acessar a Aplicação

Abra seu navegador em `http://localhost:5173`

## 📋 Funcionalidades Principais

### ✨ Criar Novo Projeto

1. Clique no botão **"Novo Projeto"** no canto superior direito
2. Preencha as informações:
   - **Nome do Projeto**: Identificação do seu card
   - **Tipo de Post**: Escolha entre Post Único ou Carrossel
   - **Conteúdo**: Adicione os textos dos cards
   - **Cores da Marca**: Personalize as cores
   - **Imagens**: Adicione imagens (opcional)

### 🎨 Gerenciar Marca

1. Clique em **"Configurações"** no header
2. Configure:
   - Cores primárias e secundárias
   - Logo da marca
   - Fonte personalizada
   - Tagline e descrição

### 🗑️ Excluir Projeto

1. No card do projeto, clique no ícone **⋮** (três pontos)
2. Selecione **"Excluir Projeto"**
3. Confirme a exclusão no diálogo

### 📥 Gerar e Baixar HTML

1. No card do projeto, clique em **"Gerar HTML"**
2. Aguarde a geração
3. Use os botões:
   - **👁️ Visualizar**: Ver preview do card
   - **</> Ver Código**: Visualizar o HTML gerado
   - **⬇️ Download**: Baixar o arquivo HTML

## 🎨 Personalização

### Cores da Marca

- **Primária**: Cor principal do design
- **Secundária**: Cor de destaque
- **Texto**: Cor do texto principal
- **Fundo**: Cor de fundo dos cards

### Tipos de Post

- **Post Único**: Um card individual
- **Carrossel**: Múltiplos cards deslizáveis

## 💡 Dicas

1. **Organize seus projetos**: Use nomes descritivos
2. **Teste as cores**: Visualize antes de gerar o HTML final
3. **Salve configurações de marca**: Reutilize em múltiplos projetos
4. **Use imagens de qualidade**: Para melhores resultados visuais

## 🔧 Solução de Problemas

### Banco de dados não inicializado

```bash
npx wrangler d1 migrations apply --local DB
```

### Erro ao buscar imagens do Unsplash

Configure a API key no arquivo `.dev.vars`:
```
UNSPLASH_ACCESS_KEY=sua_chave_aqui
```

### Projeto não compila

```bash
# Limpar e reinstalar
rm -r node_modules
rm package-lock.json
npm install
```

## 📞 Suporte

Para problemas ou dúvidas, verifique:
- Logs do console do navegador (F12)
- Terminal onde o servidor está rodando
- Arquivo README.md para mais detalhes técnicos
