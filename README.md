<div align="center">

# ⚽ Sistema de Gestão de Futebol Amador

**Plataforma completa para gerenciamento de campeonatos, times, jogadores e partidas**

[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?logo=vite)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[Funcionalidades](#funcionalidades) • [Tecnologias](#tecnologias) • [Instalação](#instalação) • [Uso](#uso) • [Contribuindo](#contribuindo)

</div>

---

## Sobre o Projeto

Sistema web moderno e intuitivo para organização e gestão de campeonatos de futebol amador. Desenvolvido com as melhores práticas de desenvolvimento frontend, oferece uma experiência responsiva e em tempo real para administradores e participantes.

## Funcionalidades

- Gerenciamento completo de times e jogadores
- Agendamento e acompanhamento de partidas
- Tabela de classificação automática
- Estatísticas em tempo real via WebSocket
- Sistema de autenticação seguro
- Interface responsiva e moderna
- Notificações instantâneas

## Tecnologias

### Frontend
| Tecnologia | Versão | Propósito |
|-----------|--------|-----------|
| React | 18.2 | Framework UI |
| Vite | 7.1 | Build Tool |
| React Router DOM | 7.9 | Roteamento |
| Axios | 1.13.6 | Cliente HTTP |
| Socket.IO Client | 4.8.3 | Tempo Real |
| Ant Design | 5.19.1 | Componentes UI |
| TailwindCSS | Latest | Estilização |
| React Hot Toast | 2.6.0 | Notificações |
| React Icons | 5.6.0 | Ícones |
| Date-fns | 4.1.0 | Manipulação de Datas |

### Persistência de Dados
- **LocalStorage**: Armazenamento local de dados (desenvolvimento)
- **Socket.IO Client**: Comunicação em tempo real
- **Pronto para Supabase**: Arquitetura preparada para migração futura

## Estrutura do Projeto

```
src/
├── componentes/        # Componentes React existentes
├── pages/             # Páginas da aplicação
├── services/          # Serviços (API, Socket)
│   ├── api.js        # Configuração Axios
│   └── socket.js     # Configuração Socket.IO
├── context/           # Context API
│   └── AuthContext.jsx
├── hooks/             # Custom hooks
│   └── useSocket.js
├── utils/             # Funções utilitárias
│   └── formatters.js
├── routes/            # Configuração de rotas
├── layout/            # Layouts da aplicação
├── App.jsx           # Componente principal
└── main.jsx          # Entry point
```

## Instalação

### Pré-requisitos

Certifique-se de ter instalado:
- **Node.js** 16.x ou superior
- **npm** ou **yarn**
- **Git**

### Guia de Instalação

#### 1. Clone o Repositório
```bash
git clone https://github.com/seu-usuario/futebol-amador.git
cd futebol-amador
```

#### 2. Instale as Dependências
```bash
npm install
```

#### 3. Configure as Variáveis de Ambiente
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações (já contém valores padrão):

```env
VITE_USE_LOCAL_STORAGE=true
VITE_API_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3000
```

**Nota**: Por padrão, o projeto usa LocalStorage para armazenar dados localmente. Nenhuma configuração adicional é necessária!

#### 4. Inicie o Servidor de Desenvolvimento
```bash
npm run dev
```

#### 5. Acesse a Aplicação
Abra seu navegador em: **http://localhost:5173**

## Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Cria build de produção
npm run preview  # Preview do build de produção
npm run lint     # Executa ESLint
```

## Padrões de Código

### Commits (Conventional Commits)
```
feat: adiciona nova funcionalidade
fix: corrige bug
docs: atualiza documentação
style: formatação de código
refactor: refatoração de código
test: adiciona/atualiza testes
chore: tarefas de manutenção
```

### Exemplo de commit
```bash
git commit -m "feat: adiciona página de listagem de times"
git commit -m "fix: corrige validação de formulário de jogador"
```

## Roadmap de Desenvolvimento

### Sprint 1 - Configuração do Ambiente e Versionamento ✅

#### Frontend (React)
- [x] Inicializar projeto com Vite
- [x] Configurar ESLint e Prettier
- [x] Configurar React Router DOM
- [x] Configurar Axios para requisições
- [x] Criar estrutura de pastas (components, pages, services, context, utils)
- [x] Configurar TailwindCSS
- [x] Instalar bibliotecas auxiliares (react-hot-toast, react-icons, date-fns)
- [x] Instalar Socket.IO client para tempo real

#### Backend & Infraestrutura
- [x] Configurar variáveis de ambiente
- [x] Setup Socket.IO server

#### Versionamento
- [x] Repositório configurado com branches main/dev
- [x] README com instruções de setup
- [x] Frontend rodando localmente
- [x] Conexão frontend-backend testada
- [x] WebSocket configurado (echo test)

## Como Usar

### Configuração da API

O arquivo `src/services/api.js` está configurado com:
- Interceptor de autenticação (Bearer token)
- Tratamento automático de erros 401
- Timeout de 10 segundos

### Configuração do Socket

O arquivo `src/services/socket.js` fornece:
- `initializeSocket()` - Inicializa conexão
- `getSocket()` - Retorna instância do socket
- `disconnectSocket()` - Desconecta socket

### Uso do Hook useSocket

```jsx
import { useSocket } from '../hooks/useSocket';

function MyComponent() {
  useSocket('match-update', (data) => {
    console.log('Partida atualizada:', data);
  });

  return <div>Componente</div>;
}
```

### Persistência de Dados com LocalStorage

O projeto utiliza **LocalStorage** para armazenar dados localmente em desenvolvimento. Todos os dados são persistidos automaticamente no navegador.

#### Serviço de Dados

```jsx
import dataService from '../services/dataService';

const getTimes = async () => {
  const times = await dataService.getTimes();
};

const createTime = async () => {
  const newTime = await dataService.createTime({ nome: 'Meu Time' });
};

const updateTime = async () => {
  await dataService.updateTime(id, { nome: 'Novo Nome' });
};

const deleteTime = async () => {
  await dataService.deleteTime(id);
};
```

#### Hook de Armazenamento

```jsx
import { useStorage } from '../hooks/useStorage';

function TimesPage() {
  const { data: times, loading, add, update, remove } = useStorage('times');

  return (
    <div>
      {times.map((time) => (
        <div key={time.id}>{time.nome}</div>
      ))}
    </div>
  );
}
```

#### Serviço de Storage Direto

```jsx
import { storageService } from '../services/storage';

storageService.init();
const times = storageService.getTimes();
const newTime = storageService.addTime({ nome: 'Time A' });
storageService.updateTime(id, { nome: 'Novo Nome' });
storageService.deleteTime(id);
storageService.clearAll();
```

### Uso do Context de Autenticação

```jsx
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, login, signup, logout } = useAuth();

  const handleLogin = () => {
    try {
      login('usuario@email.com', 'senha123');
    } catch (error) {
      console.error(error.message);
    }
  };

  const handleSignup = () => {
    try {
      signup('novo@email.com', 'senha123', 'Novo Usuário');
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div>
      {user ? `Olá, ${user.nome}` : 'Não logado'}
    </div>
  );
}
```

## Contribuindo

Contribuições são sempre bem-vindas! Siga os passos abaixo:

### 1. Fork o Projeto
```bash
git clone https://github.com/seu-usuario/futebol-amador.git
```

### 2. Crie uma Branch para sua Feature
```bash
git checkout -b feat/nome-da-feature
```

### 3. Commit suas Mudanças
```bash
git commit -m "feat: adiciona nova funcionalidade"
```

### 4. Push para a Branch
```bash
git push origin feat/nome-da-feature
```

### 5. Abra um Pull Request

## Convenções de Código

- Use **Conventional Commits**
- Mantenha componentes pequenos e reutilizáveis
- Documente funções complexas
- Escreva testes quando aplicável

## Equipe

| Papel | Responsável |
|-------|-------------|
| Frontend Lead | [Nome] |
| Backend Lead | [Nome] |
| UI/UX Designer | [Nome] |

## Suporte

- Abra uma [issue](https://github.com/seu-usuario/futebol-amador/issues) para reportar bugs
- Entre em contato: **contato@futebol-amador.com**

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<div align="center">

**Desenvolvido com ⚽ por Fabíula de Araujo Brandão/Equipe: Trio 16**

</div>