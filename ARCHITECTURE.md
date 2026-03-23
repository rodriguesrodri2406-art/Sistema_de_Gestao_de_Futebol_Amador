# Arquitetura do Projeto

## Visão Geral

Sistema de Gestão de Futebol Amador construído com React + Vite, utilizando LocalStorage para persistência de dados em desenvolvimento.

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                      │
├─────────────────────────────────────────────────────────┤
│  Componentes    │  Páginas  │  Contextos  │  Hooks      │
│  (Antd + CSS)   │  (Routes) │  (Auth)     │  (Storage)  │
├─────────────────────────────────────────────────────────┤
│                  Serviços & API                          │
│  DataService  │  StorageService  │  AuthContext         │
├─────────────────────────────────────────────────────────┤
│              LocalStorage (Navegador)                    │
│         futebol_data = {times, jogadores, ...}          │
└─────────────────────────────────────────────────────────┘
```

## Estrutura de Pastas

```
src/
├── componentes/              # Componentes reutilizáveis
│   ├── antd/                # Componentes customizados Ant Design
│   ├── cadastrapessoa/       # Formulários de cadastro
│   ├── listapessoas/         # Listagens
│   └── visualizapessoa/      # Visualizações
├── context/
│   └── AuthContext.jsx       # Context de autenticação
├── hooks/
│   ├── useSocket.js          # Hook WebSocket
│   └── useStorage.js         # Hook para dados (NEW)
├── layout/
│   ├── MainLayout.jsx        # Layout principal
│   └── MainLayoutFutebol.jsx  # Layout específico futebol
├── pages/
│   ├── Home.jsx              # Página inicial
│   └── TestConnection.jsx    # Tester de sistema
├── routes/
│   └── AppRoutesFutebol.jsx  # Definição de rotas
├── services/
│   ├── api.js                # Cliente HTTP (axios)
│   ├── storage.js            # Camada localStorage (NEW)
│   ├── dataService.js        # API de dados (NEW)
│   └── socket.js             # Cliente WebSocket
├── utils/
│   └── formatters.js         # Funções de formatação
├── App.jsx                   # Componente raiz
├── index.css                 # Estilos globais
└── main.jsx                  # Entry point
```

## Fluxo de Dados

### 1. Autenticação

```
Usuário
   ↓
useAuth() → AuthContext.login() / signup()
   ↓
storageService.addUsuario() → localStorage
   ↓
userId armazenado em localStorage
```

### 2. CRUD de Dados

```
Componente React
   ↓
useStorage('times') ou dataService.getTimes()
   ↓
StorageService (abstração)
   ↓
localStorage.getItem('futebol_data')
   ↓
Retorna dados parseados
```

### 3. Criação de Novo Item

```
Form onSubmit
   ↓
dataService.createTime({...})
   ↓
storageService.addTime({...})
   ↓
Gera ID (timestamp), adiciona createdAt
   ↓
Salva em localStorage
   ↓
Retorna novo item
   ↓
Component atualiza estado → re-render
```

## Serviços Principais

### StorageService
**Arquivo**: `src/services/storage.js`

Camada de persistência com localStorage:
- `init()` - Inicializa dados padrão
- `getTimes()`, `getJogadores()`, etc - Buscar arrays
- `addTime()`, `addJogador()`, etc - Criar items
- `updateTime()`, `updateJogador()`, etc - Atualizar
- `deleteTime()`, `deleteJogador()`, etc - Deletar
- `export()` / `import()` - Backup de dados
- `clearAll()` - Limpar tudo

### DataService
**Arquivo**: `src/services/dataService.js`

API assíncrona que abstrai StorageService:
- Mantém mesma interface que futuro Supabase
- Encapsula Promises para consistência
- Oferece CRUD completo para todas as entidades

### AuthContext
**Arquivo**: `src/context/AuthContext.jsx`

Gerenciamento de autenticação:
- `login(email, password)` - Faz login
- `signup(email, password, nome)` - Cria conta
- `logout()` - Faz logout
- `user` - Estado do usuário logado
- `loading` - Estado de carregamento
- Usa localStorage para persistir userId

## Componentes Principais

### Home.jsx
Página inicial com:
- Hero section com descrição
- 4 cards de funcionalidades principais
- Call-to-action com gradiente
- Responsivo para todos tamanhos

### TestConnection.jsx
Página de teste com:
- Status de API
- Status de WebSocket
- Gerenciador de dados (CRUD)
- Resumo de dados armazenados
- Opção para limpar dados

## Tecnologias Utilizadas

| Camada | Tecnologia | Versão | Propósito |
|--------|-----------|---------|----------|
| Build | Vite | 7.1 | Compilação rápida |
| UI | React | 18.2 | Framework frontend |
| Router | React Router | 7.9 | Navegação SPA |
| Componentes | Ant Design | 5.19 | UI components |
| HTTP | Axios | 1.13 | Requisições HTTP |
| Real-time | Socket.IO | 4.8 | WebSocket |
| Notificações | React Hot Toast | 2.6 | Toasts |
| Ícones | React Icons | 5.6 | Conjunto de ícones |
| Datas | date-fns | 4.1 | Manipulação de datas |
| Dados | LocalStorage | Native | Persistência local |

## Fluxo de Desenvolvimento

### Desenvolvimento Local

```
npm install
npm run dev
```

Inicia Vite dev server em `http://localhost:5173`

### Build Produção

```
npm run build
```

Gera arquivos otimizados em `dist/`

### Lint

```
npm run lint
```

Valida código com ESLint

## Estados e Ciclo de Vida

### Componentes com useStorage

```javascript
const { data, loading, add, update, remove } = useStorage('times');

// Ciclo:
// 1. Montagem: loading = true, busca dados
// 2. Dados carregados: loading = false, data = [...]
// 3. Ação do usuário: add/update/remove executa
// 4. Atualização automática: refresh() chamado
// 5. Re-render com novos dados
```

### Context de Autenticação

```javascript
// 1. App monta → AuthProvider montado
// 2. useEffect verifica localStorage
// 3. Se houver userId: carrega usuário
// 4. Contexto fica disponível para toda árvore
// 5. Componentes usam useAuth() para acessar
```

## Padrões de Código

### CRUD Completo

```javascript
import { useStorage } from '../hooks/useStorage';

function TimesPage() {
  const { data: times, add, update, remove } = useStorage('times');

  return (
    <div>
      <h1>Times</h1>
      {times.map(t => <TimeCard key={t.id} time={t} {...} />)}
      <NewTimeForm onSubmit={(data) => add(data)} />
    </div>
  );
}
```

### Contextos

```javascript
import { useAuth } from '../context/AuthContext';

function ProtectedComponent() {
  const { user, loading } = useAuth();

  if (loading) return <Spinner />;
  if (!user) return <Redirect to="/login" />;

  return <Dashboard user={user} />;
}
```

### Serviços Async

```javascript
import dataService from '../services/dataService';

async function loadData() {
  try {
    const times = await dataService.getTimes();
    setTimes(times);
  } catch (error) {
    console.error(error);
  }
}
```

## Performance

- Bundle gzip: ~351KB (Ant Design + React)
- LocalStorage: ~5-10MB limite
- Sincronização: Imediata (sem rede)

## Segurança

- Senhas armazenadas localmente (inseguro - apenas demo)
- Para produção: implementar Supabase com hashing
- CORS configurado para WebSocket

## Próximas Melhorias

### Curto Prazo
- Validação de formulários
- Tratamento de erros mais robusto
- Mensagens de feedback para o usuário
- Paginação de listas

### Médio Prazo
- Migração para Supabase
- Autenticação com JWT
- Sincronização em tempo real
- Testes unitários

### Longo Prazo
- PWA (Offline first)
- Exportação de relatórios
- Dashboard analítico
- Integração com calendário
