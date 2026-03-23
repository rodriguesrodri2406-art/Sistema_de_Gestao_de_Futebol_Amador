# Exemplos de Uso

## Login e Autenticação

### Exemplo 1: Página de Login

```jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, message } from 'antd';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await login(values.email, values.password);
      message.success('Login realizado com sucesso!');
      navigate('/');
    } catch (error) {
      message.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '50px' }}>
      <Card style={{ width: 400 }}>
        <h2>Login</h2>
        <Form onFinish={onFinish}>
          <Form.Item
            name="email"
            rules={[{ required: true, type: 'email' }]}
          >
            <Input placeholder="Email" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true }]}
          >
            <Input.Password placeholder="Senha" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Entrar
          </Button>
        </Form>
      </Card>
    </div>
  );
}
```

### Exemplo 2: Signup

```jsx
const { signup } = useAuth();

const handleSignup = async (email, password, nome) => {
  try {
    const user = signup(email, password, nome);
    console.log('Usuário criado:', user);
    // Redirecionar para dashboard
  } catch (error) {
    console.error('Erro:', error.message); // 'Email já cadastrado'
  }
};
```

## Gerenciamento de Times

### Exemplo 3: Listar e Gerenciar Times

```jsx
import React from 'react';
import { useStorage } from '../hooks/useStorage';
import { Table, Button, Space, Modal, Form, Input } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

export default function TimesPage() {
  const { data: times, add, update, remove } = useStorage('times');
  const [form] = Form.useForm();
  const [editingId, setEditingId] = React.useState(null);

  const columns = [
    {
      title: 'Nome',
      dataIndex: 'nome',
      key: 'nome',
    },
    {
      title: 'Criado em',
      dataIndex: 'criadoEm',
      key: 'criadoEm',
      render: (date) => new Date(date).toLocaleDateString('pt-BR'),
    },
    {
      title: 'Ações',
      key: 'acoes',
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => {
              setEditingId(record.id);
              form.setFieldsValue(record);
            }}
          />
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => {
              Modal.confirm({
                title: 'Confirmar exclusão',
                onOk: () => remove(record.id),
              });
            }}
          />
        </Space>
      ),
    },
  ];

  const handleSave = async (values) => {
    if (editingId) {
      await update(editingId, values);
      setEditingId(null);
    } else {
      await add(values);
    }
    form.resetFields();
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingId(null);
            form.resetFields();
          }}
        >
          Novo Time
        </Button>
      </div>

      <Table columns={columns} dataSource={times} rowKey="id" />

      <Modal
        title={editingId ? 'Editar Time' : 'Novo Time'}
        open={editingId !== null || form.isFieldsTouched()}
        onOk={() => form.submit()}
        onCancel={() => setEditingId(null)}
      >
        <Form form={form} onFinish={handleSave}>
          <Form.Item
            name="nome"
            label="Nome"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
```

## Gerenciamento de Jogadores

### Exemplo 4: Adicionar Jogador a um Time

```jsx
import React, { useState } from 'react';
import { useStorage } from '../hooks/useStorage';
import { Form, Input, Select, Button, Card } from 'antd';

export default function AddJogadorForm() {
  const { data: times } = useStorage('times');
  const { add: addJogador } = useStorage('jogadores');
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    await addJogador({
      nome: values.nome,
      timeId: values.timeId,
      posicao: values.posicao,
      numero: values.numero,
    });
    form.resetFields();
  };

  return (
    <Card style={{ maxWidth: 500 }}>
      <h2>Adicionar Jogador</h2>
      <Form form={form} onFinish={onFinish} layout="vertical">
        <Form.Item
          name="nome"
          label="Nome"
          rules={[{ required: true }]}
        >
          <Input placeholder="Nome completo" />
        </Form.Item>

        <Form.Item
          name="timeId"
          label="Time"
          rules={[{ required: true }]}
        >
          <Select placeholder="Selecione um time">
            {times.map((time) => (
              <Select.Option key={time.id} value={time.id}>
                {time.nome}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="posicao"
          label="Posição"
          rules={[{ required: true }]}
        >
          <Select placeholder="Selecione">
            <Select.Option value="goleiro">Goleiro</Select.Option>
            <Select.Option value="defesa">Defesa</Select.Option>
            <Select.Option value="meio">Meio</Select.Option>
            <Select.Option value="ataque">Ataque</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="numero"
          label="Número"
          type="number"
        >
          <Input type="number" min="1" max="99" />
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          Adicionar
        </Button>
      </Form>
    </Card>
  );
}
```

## Gerenciamento de Partidas

### Exemplo 5: Registrar Partida

```jsx
import React from 'react';
import { useStorage } from '../hooks/useStorage';
import { Form, Input, Select, Button, Card, Row, Col } from 'antd';

export default function NovaPartidaForm() {
  const { data: times } = useStorage('times');
  const { add: addPartida } = useStorage('partidas');
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    await addPartida({
      timeCasaId: values.timeCasaId,
      timeForaId: values.timeForaId,
      golsCasa: parseInt(values.golsCasa),
      golsFora: parseInt(values.golsFora),
      data: values.data,
      campeonatoId: values.campeonatoId,
    });
    form.resetFields();
  };

  return (
    <Card style={{ maxWidth: 700 }}>
      <h2>Nova Partida</h2>
      <Form form={form} onFinish={onFinish} layout="vertical">
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="timeCasaId"
              label="Time da Casa"
              rules={[{ required: true }]}
            >
              <Select placeholder="Selecione">
                {times.map((t) => (
                  <Select.Option key={t.id} value={t.id}>
                    {t.nome}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name="timeForaId"
              label="Time Visitante"
              rules={[{ required: true }]}
            >
              <Select placeholder="Selecione">
                {times.map((t) => (
                  <Select.Option key={t.id} value={t.id}>
                    {t.nome}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={12}>
            <Form.Item
              name="golsCasa"
              label="Gols Casa"
              type="number"
            >
              <Input type="number" min="0" />
            </Form.Item>
          </Col>
          <Col xs={12}>
            <Form.Item
              name="golsFora"
              label="Gols Visitante"
              type="number"
            >
              <Input type="number" min="0" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="data"
          label="Data"
          rules={[{ required: true, type: 'date' }]}
        >
          <Input type="date" />
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          Registrar Partida
        </Button>
      </Form>
    </Card>
  );
}
```

## Acesso Direto ao StorageService

### Exemplo 6: Backup e Restauração

```javascript
import { storageService } from '../services/storage';

// Fazer backup
function downloadBackup() {
  const data = storageService.export();
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `backup-${new Date().toISOString()}.json`;
  link.click();
}

// Restaurar backup
async function restoreBackup(file) {
  const data = await file.json();
  storageService.import(data);
  window.location.reload();
}

// Usar em componente
<input
  type="file"
  accept=".json"
  onChange={(e) => {
    const file = e.target.files[0];
    if (file) restoreBackup(file);
  }}
/>
```

## Componente com Estados Múltiplos

### Exemplo 7: Dashboard Completo

```jsx
import React, { useState } from 'react';
import { useStorage } from '../hooks/useStorage';
import { Card, Row, Col, Statistic, Table } from 'antd';
import { TeamOutlined, UserOutlined, TrophyOutlined } from '@ant-design/icons';

export default function Dashboard() {
  const { data: times } = useStorage('times');
  const { data: jogadores } = useStorage('jogadores');
  const { data: partidas } = useStorage('partidas');

  const stats = [
    { title: 'Times', value: times.length, icon: <TeamOutlined /> },
    { title: 'Jogadores', value: jogadores.length, icon: <UserOutlined /> },
    { title: 'Partidas', value: partidas.length, icon: <TrophyOutlined /> },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <h1>Dashboard</h1>

      <Row gutter={16} style={{ marginBottom: '24px' }}>
        {stats.map((stat, i) => (
          <Col xs={24} sm={12} lg={8} key={i}>
            <Card>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.icon}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Card title="Últimas Partidas">
        <Table
          columns={[
            { title: 'Mandante', dataIndex: 'timeCasaId' },
            { title: 'Visitante', dataIndex: 'timeForaId' },
            { title: 'Placar', dataIndex: 'placar' },
            { title: 'Data', dataIndex: 'data' },
          ]}
          dataSource={partidas.slice(-5)}
        />
      </Card>
    </div>
  );
}
```

## Tratamento de Erros

### Exemplo 8: Com Try/Catch

```jsx
const [error, setError] = useState(null);
const [loading, setLoading] = useState(false);

async function handleOperation() {
  setLoading(true);
  setError(null);
  try {
    const result = await dataService.createTime(data);
    message.success('Sucesso!');
  } catch (err) {
    setError(err.message);
    message.error(err.message);
  } finally {
    setLoading(false);
  }
}
```

## Componentes Reutilizáveis

### Exemplo 9: Componente de CRUD Genérico

```jsx
function CRUDTable({ dataType, columns }) {
  const { data, add, update, remove } = useStorage(dataType);

  const handleDelete = (id) => {
    Modal.confirm({
      onOk: () => remove(id),
    });
  };

  return (
    <Table
      columns={[
        ...columns,
        {
          title: 'Ações',
          render: (_, record) => (
            <>
              <Button onClick={() => { /* edit */ }}>Editar</Button>
              <Button danger onClick={() => handleDelete(record.id)}>
                Deletar
              </Button>
            </>
          ),
        },
      ]}
      dataSource={data}
    />
  );
}

// Uso
<CRUDTable
  dataType="times"
  columns={[{ title: 'Nome', dataIndex: 'nome' }]}
/>
```

Esses exemplos cobrem os principais cenários de uso da aplicação!
