# Indique Vortex - Frontend (SPA)

> Sistema de indicação (referral system) desenvolvido com Vanilla JavaScript + Vite + SASS

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Vite-7.1.9-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![SASS](https://img.shields.io/badge/SASS-1.93.2-CC6699?logo=sass&logoColor=white)](https://sass-lang.com/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

---

## Sobre o Projeto

Single Page Application (SPA) desenvolvida como parte do desafio técnico do processo seletivo para estágio no Laboratório Vortex. A aplicação implementa um sistema completo de cadastro de usuários com programa de pontos por indicação.

### Funcionalidades

- ✅ **Cadastro de Usuários** com validação em tempo real
- 🔐 **Sistema de Autenticação** com JWT
- 🎯 **Programa de Indicação** com links únicos personalizados
- 📊 **Dashboard de Perfil** exibindo pontuação e estatísticas
- 📋 **Copiar Link** com feedback visual
- 🎨 **Interface Responsiva** adaptada para todos os dispositivos
- ⚡ **SPA** com navegação fluida sem reload de página

---

## Tecnologias Utilizadas

### Core

- **Vanilla JavaScript (ES6+)** - Linguagem base
- **Vite 7.1.9** - Build tool e dev server
- **SASS 1.93.2** - Pré-processador CSS

### Por que essas tecnologias?

#### **Vanilla JavaScript + Vite**

Optei por JavaScript puro com Vite pelos seguintes motivos:

- **Simplicidade sem Overengineering**: Para uma aplicação deste porte, usar frameworks como React, Vue ou Angular seria adicionar complexidade desnecessária. O projeto não demanda gerenciamento de estado complexo ou componentes reutilizáveis em larga escala.

- **Performance**: Vite oferece Hot Module Replacement (HMR) extremamente rápido durante o desenvolvimento e gera builds altamente otimizados para produção.

- **Curva de Aprendizado**: Embora não conhecesse o Vite previamente, sua configuração foi intuitiva e bem documentada, não apresentando dificuldades durante o setup.

- **Fundamentos Sólidos**: Trabalhar com vanilla JS demonstra domínio dos fundamentos da linguagem, manipulação de DOM e APIs nativas do navegador, sem dependência de abstrações de frameworks.

#### **SASS (SCSS)**

A escolha do SASS foi **estratégica** pelos seguintes pontos:

- **Produtividade**: Escrever todo o CSS manualmente seria muito mais demorado. O SASS acelera significativamente o desenvolvimento.

- **Organização**: Recursos como nesting facilitam a escrita de estilos organizados e legíveis, mantendo a hierarquia visual do HTML.

- **CSS Moderno**: Utilizei custom properties (variáveis CSS nativas) em conjunto com SASS, combinando o melhor dos dois mundos: variáveis CSS para temas dinâmicos e SASS para facilitar a sintaxe.

- **Sem Frameworks de UI**: Atendendo ao requisito do desafio de não usar Bootstrap, Tailwind ou Material UI, o SASS foi essencial para manter produtividade sem sacrificar customização.

---

## Estrutura do Projeto

```
sistema-indicacao/
├── app/                          # Código fonte do frontend
│   ├── src/                      # Scripts JavaScript
│   │   ├── main.js              # Entry point da aplicação
│   │   ├── router.js            # Sistema de rotas SPA
│   │   ├── api.js               # Comunicação com backend
│   │   └── utils.js             # Funções auxiliares
│   ├── pages/                   # Páginas da aplicação
│   │   ├── login.html
│   │   ├── register.html
│   │   └── profile.html
│   ├── styles/                  # Arquivos SCSS
│   │   ├── main.scss           # Importa todos os módulos
│   │   ├── _variables.scss     # Variáveis e tokens
│   │   ├── _reset.scss         # Reset CSS
│   │   └── pages/              # Estilos por página
│   └── public/                 # Assets estáticos
│       └── favicon.ico
├── dist/                        # Build de produção (gerado)
├── package.json                 # Dependências do projeto
├── vite.config.js              # Configuração do Vite
└── README.md                    # Este arquivo
```

---

## Como Executar o Projeto

### Pré-requisitos

Certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- npm ou yarn
- Backend rodando em `http://localhost:5172` (veja [indique-vortex-backend](https://github.com/CleytonRam/indique-vortex-backend))

### 1️ Clone o repositório

```bash
git clone https://github.com/CleytonRam/indique-vortex-frontend.git
cd indique-vortex-frontend
```

### 2️ Instale as dependências

```bash
npm install
```

### 3️ Execute em modo de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em: **http://localhost:3000**

### 4️ Build para produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`

Para visualizar o build de produção:

```bash
npm run preview
```

---

## Design e Responsividade

### Abordagem de Estilização

- **CSS Custom Properties**: Utilização de variáveis CSS nativas para cores, espaçamentos e tipografia
- **SASS Nesting**: Organização hierárquica dos estilos


---

## 🔌 Integração com Backend

A aplicação consome a API REST desenvolvida em ASP.NET Core:

- **Base URL**: `https://localhost:7203/api`
- **Autenticação**: JWT Bearer Token armazenado em memória
- **CORS**: Configurado no backend para aceitar requisições do frontend

### Endpoints Consumidos

```javascript
// Registro
POST /api/auth/register?refCode={codigo}

// Login
POST /api/auth/login

// Perfil do usuário
GET /api/users/me
```

---

## Colaboração com IA

Durante o desenvolvimento deste projeto, utilizei ferramentas de IA (principalmente **ChatGPT** e **Claude**) como assistentes de desenvolvimento.

### Como Utilizei IA no Frontend

#### 1. **Estilização CSS/SASS**
Utilizei IA para explorar diferentes abordagens de estilização e descobrir propriedades CSS que acelerariam o desenvolvimento:
- Sugestões de como estruturar layouts complexos
- Técnicas de centralização e alinhamento
- Animações e transições suaves
- Responsividade e media queries

#### 2. **Conceitos Técnicos**
Quando encontrava conceitos que não dominava completamente, a IA serviu como "tutor":
- **Funcionamento prático de Flexbox**: Entendi na prática como `justify-content`, `align-items` e `flex-direction` funcionam em diferentes cenários
- **Grid Layout**: Aprendi quando usar Grid vs Flexbox
- **Manipulação de DOM**: Melhores práticas para manipular elementos dinamicamente

#### 3. **Estrutura de Pastas**
Pedi sugestões sobre como organizar o projeto de forma profissional e escalável, resultando na estrutura atual com separação clara entre `src/`, `pages/` e `styles/`.

#### 4. **Validações e Regex**
Usei IA para gerar e entender expressões regulares para validação de email e senha.

#### 5. **Debugging**
Quando encontrava bugs específicos, descrevia o problema e analisava as sugestões da IA, sempre testando e entendendo a solução antes de aplicar.

### 📚 Principais Aprendizados

- **Flexbox na Prática**: Antes tinha conhecimento teórico, mas usar IA para criar exemplos práticos solidificou meu entendimento sobre como distribuir espaço e alinhar elementos.

- **CSS Custom Properties**: Aprendi a usar variáveis CSS de forma eficiente, criando um sistema de design escalável.

- **SASS Nesting**: Entendi como usar nesting sem cair em "nesting hell", mantendo especificidade controlada.

- **Organização de Código**: A importância de separar concerns (lógica, apresentação, dados) para facilitar manutenção.

- **Async/Await**: Melhorei minha compreensão sobre promises e tratamento de erros em chamadas assíncronas.

### Reflexão sobre o Uso de IA

A IA foi uma ferramenta **de aceleração de aprendizado**, não uma "solução mágica". Minha abordagem foi:

1. **Entender antes de implementar**: Nunca copiei código sem compreender o que cada linha fazia
2. **Questionar as sugestões**: Sempre perguntava "por que essa é a melhor abordagem?"
3. **Testar e adaptar**: Adaptei as sugestões ao contexto específico do projeto
4. **Documentar o aprendizado**: Anotei conceitos novos para referência futura

A IA acelerou meu desenvolvimento, mas o código final é resultado de **compreensão e decisões técnicas conscientes**, não apenas cópia de outputs gerados.

---

## Requisitos Atendidos

- [x] Página de cadastro com validação front-end
- [x] Validação de e-mail com formato correto (regex)
- [x] Validação de senha (mínimo 8 caracteres, letras e números)
- [x] Página de perfil pós-login
- [x] Exibição de nome, pontuação e link de indicação
- [x] Botão "Copiar Link" funcional com feedback visual
- [x] Sistema de pontos por indicação integrado com backend
- [x] CSS puro/SASS (sem frameworks de UI)
- [x] Design responsivo para mobile e desktop
- [x] SPA com navegação fluida
- [x] README completo e documentado
- [x] Seção "Colaboração com IA" detalhada

---

## Funcionalidades Extra Implementadas

Além dos requisitos mínimos, implementei:

- ✨ **Feedback Visual**: Toasts e mensagens de sucesso/erro
- 🔄 **Loading States**: Indicadores de carregamento durante requisições
- 🎨 **Animações**: Transições suaves entre páginas e estados
- 🔐 **Persistência de Sessão**: Token JWT gerenciado em memória
- 📱 **PWA-Ready**: Estrutura preparada para ser Progressive Web App
- ♿ **Acessibilidade**: HTML semântico e navegação por teclado

---

## Melhorias Futuras

Funcionalidades que poderiam ser implementadas:

- [ ] **Modo Dark**: Toggle entre tema claro e escuro
- [ ] **Testes Automatizados**: Jest + Testing Library
- [ ] **PWA Completo**: Service Workers e instalação offline
- [ ] **Dashboard Expandido**: Gráficos de crescimento de indicações
- [ ] **Notificações**: Sistema de notificações em tempo real
- [ ] **Compartilhamento Social**: Botões para compartilhar link em redes sociais
- [ ] **Gamificação**: Badges e conquistas por níveis de pontuação

---

## Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview

# Linter
npm run lint

# Formatação de código
npm run format
```

---

## Repositórios Relacionados

- **Backend (API)**: [indique-vortex-backend](https://github.com/CleytonRam/indique-vortex-backend)

---

## Autor

**Cleyton Glauco Ramsay Zaina Castrillon**

- GitHub: [@CleytonRam](https://github.com/CleytonRam)
- Email: cleytonglauco@gmail.com
- LinkedIn: [Cleyton Ramsay](https://www.linkedin.com/in/cleyton-ramsay-8637b525b/)

---

## Licença

Este projeto foi desenvolvido como parte do processo seletivo para estágio no **Laboratório Vortex - UNIFOR**.

---

