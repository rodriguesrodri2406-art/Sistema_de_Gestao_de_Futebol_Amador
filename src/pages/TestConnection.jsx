import React, { useState, useEffect } from 'react';
import { Button, Card, Space, Tag, Table, Modal, Form, Input } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, SyncOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import toast, { Toaster } from 'react-hot-toast';
import api from '../services/api';
import { getSocket } from '../services/socket';
import { storageService } from '../services/storage';
import dataService from '../services/dataService';

export default function TestConnection() {
  const [apiStatus, setApiStatus] = useState('idle');
  const [socketStatus, setSocketStatus] = useState('disconnected');
  const [storageData, setStorageData] = useState(null);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    storageService.init();
    loadStorageData();
    const socket = getSocket();

    socket.on('connect', () => {
      setSocketStatus('connected');
      toast.success('Socket conectado');
    });

    socket.on('disconnect', () => {
      setSocketStatus('disconnected');
      toast.error('Socket desconectado');
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
    };
  }, []);

  const loadStorageData = () => {
    const data = storageService.export();
    setStorageData(data);
  };

  const testAPI = async () => {
    setApiStatus('loading');
    try {
      const response = await api.get('/health');
      setApiStatus('success');
      toast.success('API conectada: ' + response.data.message);
    } catch (error) {
      setApiStatus('error');
      toast.error('Erro ao conectar: ' + error.message);
    }
  };

  const testSocket = () => {
    const socket = getSocket();

    if (!socket.connected) {
      socket.connect();
    }

    socket.emit('echo', { message: 'teste' });

    socket.once('echo-response', (data) => {
      toast.success('Socket respondeu: ' + JSON.stringify(data));
    });
  };

  const getStatusTag = (status) => {
    if (status === 'connected' || status === 'success') {
      return <Tag icon={<CheckCircleOutlined />} color="success">Conectado</Tag>;
    }
    if (status === 'loading') {
      return <Tag icon={<SyncOutlined spin />} color="processing">Testando...</Tag>;
    }
    if (status === 'error') {
      return <Tag icon={<CloseCircleOutlined />} color="error">Erro</Tag>;
    }
    return <Tag color="default">Desconectado</Tag>;
  };

  const handleAddTime = async (values) => {
    try {
      await dataService.createTime(values);
      toast.success('Time adicionado com sucesso!');
      form.resetFields();
      setIsAddModalVisible(false);
      loadStorageData();
    } catch (error) {
      toast.error('Erro ao adicionar time');
    }
  };

  const handleDeleteTime = (id) => {
    Modal.confirm({
      title: 'Excluir Time',
      content: 'Tem certeza que deseja excluir este time?',
      okText: 'Sim',
      cancelText: 'Não',
      onOk() {
        dataService.deleteTime(id);
        toast.success('Time excluído');
        loadStorageData();
      },
    });
  };

  const handleClearStorage = () => {
    Modal.confirm({
      title: 'Limpar Armazenamento',
      content: 'Tem certeza? Todos os dados serão removidos!',
      okText: 'Sim',
      cancelText: 'Não',
      okButtonProps: { danger: true },
      onOk() {
        storageService.clearAll();
        loadStorageData();
        toast.success('Armazenamento limpo');
      },
    });
  };

  const timesColumns = [
    {
      title: 'Nome',
      dataIndex: 'nome',
      key: 'nome',
    },
    {
      title: 'Ações',
      key: 'acoes',
      render: (_, record) => (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleDeleteTime(record.id)}
        />
      ),
    },
  ];

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <Toaster position="top-right" />

      <h1 style={{ textAlign: 'center', marginBottom: '30px', fontSize: '2.5rem' }}>
        Teste de Sistema
      </h1>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Card title="Conexão com API (Backend)">
          <Space direction="vertical" style={{ width: '100%' }}>
            <div>Status: {getStatusTag(apiStatus)}</div>
            <Button type="primary" onClick={testAPI}>
              Testar API
            </Button>
          </Space>
        </Card>

        <Card title="Conexão WebSocket">
          <Space direction="vertical" style={{ width: '100%' }}>
            <div>Status: {getStatusTag(socketStatus)}</div>
            <Button type="primary" onClick={testSocket}>
              Testar Socket
            </Button>
          </Space>
        </Card>

        <Card title="Informações do Sistema">
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            <li>API URL: {import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}</li>
            <li>Socket URL: {import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000'}</li>
            <li>Modo: <strong>LocalStorage (Desenvolvimento)</strong></li>
          </ul>
        </Card>

        <Card
          title="Gerenciador de Dados (LocalStorage)"
          extra={
            <Space>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setIsAddModalVisible(true)}
              >
                Adicionar Time
              </Button>
              <Button danger onClick={handleClearStorage}>
                Limpar Dados
              </Button>
            </Space>
          }
        >
          <Space direction="vertical" style={{ width: '100%' }}>
            <div>
              <strong>Resumo de Dados:</strong>
              <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
                <li>Times: {storageData?.times?.length || 0}</li>
                <li>Jogadores: {storageData?.jogadores?.length || 0}</li>
                <li>Partidas: {storageData?.partidas?.length || 0}</li>
                <li>Campeonatos: {storageData?.campeonatos?.length || 0}</li>
                <li>Usuários: {storageData?.usuarios?.length || 0}</li>
              </ul>
            </div>

            {storageData?.times?.length > 0 && (
              <Table
                columns={timesColumns}
                dataSource={storageData.times.map((t) => ({ ...t, key: t.id }))}
                pagination={false}
                size="small"
              />
            )}
          </Space>
        </Card>
      </Space>

      <Modal
        title="Adicionar Time"
        open={isAddModalVisible}
        onOk={() => form.submit()}
        onCancel={() => setIsAddModalVisible(false)}
      >
        <Form form={form} onFinish={handleAddTime}>
          <Form.Item
            name="nome"
            label="Nome do Time"
            rules={[{ required: true, message: 'Informe o nome do time' }]}
          >
            <Input placeholder="Ex: Corinthians FC" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
