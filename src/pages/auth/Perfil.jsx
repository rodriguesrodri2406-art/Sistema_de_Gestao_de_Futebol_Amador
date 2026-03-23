import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Card, Typography, Alert, Space } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import { storageService } from '../../services/storage';

const { Title } = Typography;

export default function Perfil() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { user, logout } = useAuth();

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        nome: user.nome,
        email: user.email,
      });
    }
  }, [user, form]);

  const onFinish = async (values) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const usuarios = storageService.getUsuarios();
      const emailExists = usuarios.some(
        (u) => u.email === values.email && u.id !== user.id
      );

      if (emailExists) {
        throw new Error('Este e-mail já está em uso');
      }

      const updatedData = {
        nome: values.nome,
        email: values.email,
      };

      if (values.newPassword) {
        if (values.currentPassword !== user.password) {
          throw new Error('Senha atual incorreta');
        }
        updatedData.password = values.newPassword;
      }

      storageService.updateUsuario(user.id, updatedData);

      setSuccess('Perfil atualizado com sucesso');
      form.setFieldsValue({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });

      if (values.newPassword) {
        setTimeout(() => {
          logout();
          window.location.href = '/login';
        }, 2000);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '40px 20px' }}>
      <Card
        style={{
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          borderRadius: '12px',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Title level={2} style={{ marginBottom: '8px', color: '#1677ff' }}>
            Meu Perfil
          </Title>
        </div>

        {error && (
          <Alert
            message={error}
            type="error"
            showIcon
            closable
            onClose={() => setError('')}
            style={{ marginBottom: '24px' }}
          />
        )}

        {success && (
          <Alert
            message={success}
            type="success"
            showIcon
            closable
            onClose={() => setSuccess('')}
            style={{ marginBottom: '24px' }}
          />
        )}

        <Form
          form={form}
          name="perfil"
          onFinish={onFinish}
          autoComplete="off"
          layout="vertical"
          size="large"
        >
          <Title level={4} style={{ marginTop: 0 }}>
            Informações Pessoais
          </Title>

          <Form.Item
            name="nome"
            label="Nome Completo"
            rules={[
              { required: true, message: 'Por favor, informe seu nome' },
              { min: 3, message: 'Nome deve ter no mínimo 3 caracteres' },
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder="Nome completo" />
          </Form.Item>

          <Form.Item
            name="email"
            label="E-mail"
            rules={[
              { required: true, message: 'Por favor, informe seu e-mail' },
              { type: 'email', message: 'E-mail inválido' },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="E-mail" />
          </Form.Item>

          <Title level={4} style={{ marginTop: '32px' }}>
            Alterar Senha
          </Title>

          <Form.Item
            name="currentPassword"
            label="Senha Atual"
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (getFieldValue('newPassword') && !value) {
                    return Promise.reject(
                      new Error('Informe sua senha atual para alterar')
                    );
                  }
                  return Promise.resolve();
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Digite sua senha atual"
            />
          </Form.Item>

          <Form.Item
            name="newPassword"
            label="Nova Senha"
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (value && value.length < 6) {
                    return Promise.reject(
                      new Error('Senha deve ter no mínimo 6 caracteres')
                    );
                  }
                  return Promise.resolve();
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Digite sua nova senha"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirmar Nova Senha"
            dependencies={['newPassword']}
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  const newPassword = getFieldValue('newPassword');
                  if (newPassword && !value) {
                    return Promise.reject(
                      new Error('Por favor, confirme sua nova senha')
                    );
                  }
                  if (value && newPassword !== value) {
                    return Promise.reject(new Error('As senhas não coincidem'));
                  }
                  return Promise.resolve();
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Confirme sua nova senha"
            />
          </Form.Item>

          <Form.Item style={{ marginTop: '32px', marginBottom: 0 }}>
            <Space style={{ width: '100%' }} direction="vertical">
              <Button type="primary" htmlType="submit" block loading={loading}>
                Salvar Alterações
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
