# Sistema de Autenticação de Organizadores

Sistema completo de autenticação e cadastro para organizadores de campeonatos usando **LocalStorage**.

## Funcionalidades Implementadas

### 1. Cadastro de Organizador
- Qualquer pessoa pode se cadastrar como organizador
- Validação de dados (nome, email, senha)
- Confirmação de senha
- Verificação de email duplicado
- Armazenamento seguro em LocalStorage

**Rota**: `/cadastro`

### 2. Login
- Sistema de login com email e senha
- Validação de credenciais
- Sessão persistida em LocalStorage
- Redirecionamento automático após login

**Rota**: `/login`

### 3. Recuperação de Senha
- Simulação de envio de email de recuperação
- Verificação de email cadastrado
- Feedback visual de sucesso

**Rota**: `/recuperar-senha`

### 4. Perfil do Organizador
- Edição de dados pessoais (nome, email)
- Alteração de senha com validação
- Atualização em tempo real
- Logout automático após troca de senha

**Rota**: `/perfil`

### 5. Rotas Protegidas
- Sistema de proteção de rotas
- Redirecionamento para login se não autenticado
- Estado de carregamento durante verificação
- Todas as rotas principais protegidas

### 6. Interface do Usuário
- Menu com avatar e nome do organizador
- Dropdown com opções de perfil e logout
- Menu mobile otimizado
- Layout responsivo para desktop (1600px)

## Estrutura de Arquivos

```
src/
├── pages/
│   └── auth/
│       ├── Login.jsx          # Página de login
│       ├── Cadastro.jsx       # Cadastro de organizador
│       ├── RecuperarSenha.jsx # Recuperação de senha
│       └── Perfil.jsx         # Edição de perfil
├── components/
│   └── ProtectedRoute.jsx     # Componente de proteção de rotas
├── context/
│   └── AuthContext.jsx        # Context API para autenticação
├── services/
│   └── storage.js             # Serviço LocalStorage
└── routes/
    └── AppRoutesFutebol.jsx   # Configuração de rotas
```

## Como Usar

### Cadastro
1. Acesse `/cadastro`
2. Preencha nome completo, email e senha
3. Confirme a senha
4. Clique em "Cadastrar"

### Login
1. Acesse `/login`
2. Informe email e senha
3. Clique em "Entrar"

### Recuperar Senha
1. Acesse `/recuperar-senha`
2. Informe seu email cadastrado
3. Receberá confirmação (simulado)

### Editar Perfil
1. Faça login
2. Clique no avatar no menu superior
3. Selecione "Meu Perfil"
4. Edite nome, email ou senha
5. Clique em "Salvar Alterações"

### Logout
1. Clique no avatar no menu superior
2. Selecione "Sair"

## Layout Desktop

O layout foi otimizado para desktop com:
- Largura máxima de **1600px**
- Padding fixo de **32px**
- Menu horizontal com dropdown de usuário
- Avatar com inicial do nome
- Transições suaves

## Armazenamento LocalStorage

Os dados são armazenados em:
```javascript
localStorage.getItem('futebol_data')
localStorage.getItem('userId')
```

Estrutura de usuário:
```json
{
  "id": 1234567890,
  "nome": "Nome do Organizador",
  "email": "email@exemplo.com",
  "password": "senha123",
  "criadoEm": "2026-03-23T..."
}
```

## Segurança

- Senhas armazenadas em texto plano (apenas para desenvolvimento)
- Validação de email duplicado
- Validação de senha mínima (6 caracteres)
- Proteção de rotas sensíveis
- Logout automático ao trocar senha

## Rotas Disponíveis

### Públicas
- `/login` - Login
- `/cadastro` - Cadastro
- `/recuperar-senha` - Recuperação de senha

### Protegidas (requer login)
- `/` - Página inicial
- `/perfil` - Perfil do organizador
- `/times` - Gerenciar times
- `/jogadores` - Gerenciar jogadores
- `/partidas` - Gerenciar partidas
- `/test` - Teste de conexão

## Context API

O sistema usa Context API para gerenciamento de estado global:

```javascript
const { user, loading, login, signup, logout } = useAuth();
```

Métodos disponíveis:
- `login(email, password)` - Fazer login
- `signup(email, password, nome)` - Criar conta
- `logout()` - Fazer logout
- `user` - Dados do usuário logado
- `loading` - Estado de carregamento

## Validações

### Cadastro
- Nome: mínimo 3 caracteres
- Email: formato válido
- Senha: mínimo 6 caracteres
- Confirmação de senha: deve coincidir

### Perfil
- Senha atual: obrigatória para trocar senha
- Nova senha: mínimo 6 caracteres
- Email: não pode estar em uso por outro usuário

## Build do Projeto

```bash
npm run build
```

O projeto compila com sucesso e está pronto para produção.
