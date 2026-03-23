# Guia de LocalStorage

## Visão Geral

O projeto utiliza **LocalStorage** para persistência de dados em desenvolvimento. Todo o sistema de dados é baseado em serviços que abstrai a complexidade do armazenamento local.

## Arquitetura

```
services/
├── storage.js          # Camada de persistência (LocalStorage)
├── dataService.js      # API assíncrona para dados
└── api.js              # Cliente HTTP (opcional)

hooks/
└── useStorage.js       # Hook React para acesso aos dados

context/
└── AuthContext.jsx     # Contexto de autenticação
```

## Estrutura de Dados

Todos os dados são organizados em tabelas:

```javascript
{
  "times": [
    { "id": 123456, "nome": "Corinthians", "criadoEm": "2026-03-23T..." }
  ],
  "jogadores": [
    { "id": 789012, "nome": "João", "timeId": 123456, "criadoEm": "..." }
  ],
  "partidas": [
    { "id": 345678, "timeCasaId": 123456, "timeForaId": 654321, "placar": "2-1", "criadoEm": "..." }
  ],
  "campeonatos": [...],
  "usuarios": [
    { "id": 111222, "nome": "Admin", "email": "admin@test.com", "password": "senha123", "criadoEm": "..." }
  ]
}
```

## API de Serviço

### DataService (Recomendado)

Fornece uma interface assíncrona consistente:

```javascript
import dataService from '../services/dataService';

// Times
await dataService.getTimes();           // GET all
await dataService.getTime(id);          // GET one
await dataService.createTime(data);     // POST
await dataService.updateTime(id, data); // PUT
await dataService.deleteTime(id);       // DELETE

// Mesmos padrões para jogadores, partidas, campeonatos, usuarios
// Ex: getJogadores(), createJogador(), etc...

// Dados completos
await dataService.exportData();         // Exportar tudo
await dataService.importData(data);     // Importar
await dataService.clearData();          // Limpar tudo
```

### Hook useStorage

Para uso em componentes React:

```javascript
import { useStorage } from '../hooks/useStorage';

function TimesPage() {
  const { data: times, loading, add, update, remove, refresh } = useStorage('times');

  if (loading) return <div>Carregando...</div>;

  return (
    <div>
      {times.map((time) => (
        <div key={time.id}>
          <h3>{time.nome}</h3>
          <button onClick={() => update(time.id, { nome: 'Novo Nome' })}>
            Editar
          </button>
          <button onClick={() => remove(time.id)}>Deletar</button>
        </div>
      ))}
      <button onClick={() => add({ nome: 'Novo Time' })}>
        Adicionar
      </button>
    </div>
  );
}
```

### StorageService (Direto)

Acesso direto ao localStorage (se necessário):

```javascript
import { storageService } from '../services/storage';

storageService.init();                          // Inicializar
storageService.getTimes();                      // GET array
storageService.getTime(id);                     // Buscar um
storageService.addTime({ nome: 'Time' });       // Adicionar
storageService.updateTime(id, { nome: '...' }); // Atualizar
storageService.deleteTime(id);                  // Deletar
storageService.export();                        // Exportar JSON
storageService.import(data);                    // Importar JSON
storageService.clearAll();                      // Limpar tudo
```

## Autenticação com LocalStorage

O sistema de autenticação funciona com localStorage:

```javascript
import { useAuth } from '../context/AuthContext';

function LoginComponent() {
  const { user, login, signup, logout, loading } = useAuth();

  const handleLogin = () => {
    try {
      const user = login('teste@email.com', 'senha123');
      // Login bem-sucedido, userId salvo em localStorage
    } catch (error) {
      alert(error.message); // 'Email ou senha inválidos'
    }
  };

  const handleSignup = () => {
    try {
      const user = signup('novo@email.com', 'senha456', 'João Silva');
      // Usuário criado e logado
    } catch (error) {
      alert(error.message); // 'Email já cadastrado'
    }
  };

  const handleLogout = () => {
    logout(); // Remove userId de localStorage
  };

  return (
    <div>
      {loading ? 'Carregando...' : user ? `Olá, ${user.nome}` : 'Não logado'}
    </div>
  );
}
```

## LocalStorage Internamente

Os dados são armazenados em uma única chave:

```javascript
// localStorage contém:
{
  "futebol_data": "{\"times\": [...], \"jogadores\": [...], ...}"
}

// Para inspecionar no console do navegador:
JSON.parse(localStorage.getItem('futebol_data'));

// Para limpar tudo:
localStorage.removeItem('futebol_data');
localStorage.clear(); // Remove TUDO do site
```

## Migração para Supabase (Futuro)

A arquitetura foi planejada para facilitar migração:

1. **DataService** mantém uma API agnóstica
2. Apenas trocar `dataService.js` para chamar Supabase
3. Componentes e hooks permanecem iguais

```javascript
// Exemplo de migração futura
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(url, key);

class SupabaseDataService {
  async getTimes() {
    const { data, error } = await supabase.from('times').select();
    return data;
  }
  // ... resto dos métodos mantém mesma interface
}
```

## Limitações e Considerações

- **Capacidade**: LocalStorage limitado a ~5-10MB por domínio
- **Segurança**: Dados em texto plano no navegador
- **Persistência**: Limitado ao dispositivo/navegador
- **Performance**: Leitura/escrita síncronas mas envolvidas em Promises

## Desenvolvimento e Debug

### Limpar dados em desenvolvimento

```javascript
// No console do navegador
JSON.parse(localStorage.getItem('futebol_data'));
localStorage.removeItem('futebol_data');
location.reload(); // Recarregar página
```

### Exportar/Importar dados

```javascript
// Exportar para backup
import dataService from './src/services/dataService';
const backup = await dataService.exportData();
console.save(backup, 'futebol-backup.json');

// Importar de backup
const backupData = await fetch('futebol-backup.json').then(r => r.json());
await dataService.importData(backupData);
```

## Exemplo Completo

```jsx
import React, { useState } from 'react';
import { useStorage } from '../hooks/useStorage';
import dataService from '../services/dataService';

export default function TimesManager() {
  const { data: times, add, remove, update } = useStorage('times');
  const [nome, setNome] = useState('');

  const handleAdd = async () => {
    if (nome) {
      await add({ nome });
      setNome('');
    }
  };

  return (
    <div>
      <input
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Nome do time"
      />
      <button onClick={handleAdd}>Adicionar</button>

      <ul>
        {times.map((time) => (
          <li key={time.id}>
            {time.nome}
            <button onClick={() => update(time.id, { nome: 'Editado' })}>
              Editar
            </button>
            <button onClick={() => remove(time.id)}>Deletar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```
