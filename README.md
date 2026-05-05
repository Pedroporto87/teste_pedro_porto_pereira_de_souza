# Teste Técnico - Recomendador de Produtos RD Station

**Versão**: 1.0.0  
**Data de última atualização**: 05 de maio de 2026

Este é um projeto de teste técnico para a vaga de **Desenvolvedor Front-end (Entry Level)** na RD Station. O objetivo é implementar a lógica de recomendação de produtos em uma aplicação React.js.

## 📁 Estrutura do Projeto

Este é um **monorepo** gerenciado com Yarn workspaces e Lerna:

```
monorepo/
├── backend/                  # API JSON Server (simula servidor REST)
├── frontend/                 # Aplicação React.js
├── docs/                     # Documentação
├── package.json              # Configuração root
├── lerna.json                # Configuração Lerna
└── README.md                 # Instruções de setup (este arquivo)
```

## 🚀 Pré-requisitos

Antes de iniciar o projeto, você precisa ter instalado:

- **Node.js**: versão 18.3 ou superior
- **Yarn**: versão 1.22.22+ (será ativado automaticamente via Corepack)

### Verificar versão do Node.js

```bash
node --version
```

Se sua versão for inferior a 18.3, instale uma versão mais recente usando:

- **Com nvm**:
  ```bash
  nvm install 18.3
  nvm use 18.3
  ```

- **Com n**:
  ```bash
  n 18.3
  ```

## 📦 Como Inicializar o Projeto

### 1️⃣ Clonar o repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd tech-interview-frontend-entry-level-main
```

### 2️⃣ Acessar a pasta do monorepo

```bash
cd monorepo
```

### 3️⃣ Instalar dependências

Execute o script de instalação:

**No Linux/macOS:**
```bash
bash install.sh
```

**No Windows (PowerShell):**
```powershell
.\install.ps1
```

**Manualmente (qualquer SO):**
```bash
yarn install
cd backend && yarn install
cd ../frontend && yarn install
cd ..
```

### 4️⃣ Iniciar o projeto

#### Opção A: Iniciar tudo de uma vez (Recomendado)

**No Linux/macOS/Windows (PowerShell):**
```bash
yarn start
```

#### Opção B: Iniciar serviços separadamente

**Terminal 1 - Backend (API JSON Server):**
```bash
yarn start:backend
```

**Terminal 2 - Frontend (Aplicação React):**
```bash
yarn start:frontend
```

#### Opção C: No Windows (se houver problemas)

Se você encontrar erros de shell script no Windows, execute os comandos separadamente:

**Terminal 1:**
```bash
cd backend
yarn start
```

**Terminal 2:**
```bash
cd frontend
yarn start
```

## 🌐 URLs Locais

Após iniciar os serviços, acesse:

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend (API)**: [http://localhost:3001/products](http://localhost:3001/products)

## 📝 Scripts Disponíveis

Na raiz do projeto, você pode usar os seguintes scripts:

| Comando | Descrição |
|---------|-----------|
| `yarn start` | Inicia backend e frontend simultaneamente |
| `yarn dev` | Alias para `yarn start` |
| `yarn start:frontend` | Inicia apenas o frontend (React) |
| `yarn start:backend` | Inicia apenas o backend (JSON Server) |
| `yarn test` | Executa testes do frontend |
| `yarn build` | Gera build de produção do frontend |

## 🔧 Troubleshooting

### Erro: "spawn cmd.exe ENOENT" ou similar no Windows

Se você ver erros ao tentar iniciar o projeto no Windows, use uma das seguintes soluções:

1. **Inicie os serviços separadamente:**
   ```bash
   cd backend
   yarn start
   ```
   
   Em outro terminal:
   ```bash
   cd frontend
   yarn start
   ```

2. **Use o script específico do Windows:**
   ```powershell
   .\install.ps1
   ```

### Erro: "Yarn not found" ou "Yarn command not found"

Execute:

```bash
corepack enable
corepack prepare yarn@1.22.22 --activate
```

### Porta 3000 ou 3001 já em uso

Mude para outras portas (exemplo):

**Frontend (React):**
```bash
PORT=3002 yarn start:frontend
```

**Backend (JSON Server):**
```bash
yarn start:backend -- --port 3002
```

### Node_modules corrompido

Limpe e reinstale:

```bash
yarn cache clean
rm -rf node_modules backend/node_modules frontend/node_modules
yarn install
cd backend && yarn install
cd ../frontend && yarn install
cd ..
```

## 📚 Sobre o Projeto

### Foco do Desenvolvimento

Este projeto foi estruturado para que você implemente a lógica de recomendação de produtos. Os arquivos principais onde você trabalha são:

1. **`src/App.js`** - Componente principal que gerencia o formulário e a lista de recomendações
2. **`src/components/Form/Form.js`** - Formulário para capturar preferências do usuário
3. **`src/services/recommendation.service.js`** - Serviço que contém a lógica de recomendação

### Tecnologias Utilizadas

- **React 18.2.0** - Framework JavaScript para UI
- **Tailwind CSS 3.4.1** - Framework CSS utilitário
- **Axios 1.16.0** - Cliente HTTP para APIs
- **json-server 1.0.0-alpha.23** - Servidor REST mocaído
- **React Scripts 5.0.1** - Build tools para React

## 🧪 Testes

Para executar os testes:

```bash
yarn test
```

Para gerar build de produção:

```bash
yarn build
```

## 📖 Documentação Adicional

Consulte a pasta `docs/` para mais informações:

- **SETUP_E_CORRECOES.md** - Problemas encontrados no setup e soluções
- **IMPLEMENTACAO.md** - Guia de implementação da funcionalidade
- **LOGICA_DE_RECOMENDACAO.md** - Documentação da lógica de recomendação
- **PLANO_DE_ACAO.md** - Plano de ação para o projeto
- **MELHORIAS_DE_INTERFACE.md** - Sugestões de melhorias na UI
- **TESTES_E_EXTENSIBILIDADE.md** - Guia de testes e extensibilidade

## ⚖️ Licença

Licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 🤝 Suporte

Se encontrar problemas ao inicializar o projeto, verifique:

1. ✅ Versão do Node.js (deve ser >= 18.3)
2. ✅ Yarn instalado corretamente
3. ✅ Dependências instaladas (`yarn install`)
4. ✅ Portas 3000 e 3001 disponíveis
5. ✅ Acessar os links das URLs locais

Para mais detalhes sobre problemas conhecidos, veja `docs/SETUP_E_CORRECOES.md`.

---

**Última revisão**: 05 de maio de 2026  
**Status**: ✅ Pronta para avaliação
