import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Row, Col } from 'antd';
import { TeamOutlined, UserOutlined, TrophyOutlined, BarChartOutlined } from '@ant-design/icons';

export default function Home() {
  const cardStyle = {
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    height: '220px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  };

  const iconStyle = {
    fontSize: '3.5rem',
    marginBottom: '20px',
  };

  const features = [
    {
      title: 'Times',
      icon: <TeamOutlined style={{ ...iconStyle, color: '#1677ff' }} />,
      description: 'Gerencie times, escudos e histórico',
      link: '/times',
      color: '#1677ff',
    },
    {
      title: 'Jogadores',
      icon: <UserOutlined style={{ ...iconStyle, color: '#52c41a' }} />,
      description: 'Cadastre e acompanhe jogadores',
      link: '/jogadores',
      color: '#52c41a',
    },
    {
      title: 'Partidas',
      icon: <TrophyOutlined style={{ ...iconStyle, color: '#fa8c16' }} />,
      description: 'Agende partidas e atualize placares',
      link: '/partidas',
      color: '#fa8c16',
    },
    {
      title: 'Estatísticas',
      icon: <BarChartOutlined style={{ ...iconStyle, color: '#722ed1' }} />,
      description: 'Visualize estatísticas e rankings',
      link: '/test',
      color: '#722ed1',
    },
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{
          fontSize: '3rem',
          marginBottom: '16px',
          color: '#1677ff',
          fontWeight: '700'
        }}>
          Sistema de Gestão de Futebol Amador
        </h1>
        <p style={{
          fontSize: '1.3rem',
          color: '#666',
          maxWidth: '700px',
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          Plataforma completa para organizar campeonatos, gerenciar times e acompanhar estatísticas em tempo real
        </p>
      </div>

      <Row gutter={[24, 24]}>
        {features.map((feature, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Link to={feature.link} style={{ textDecoration: 'none' }}>
              <Card
                hoverable
                style={cardStyle}
                bodyStyle={{ padding: '32px' }}
              >
                <div>{feature.icon}</div>
                <h3 style={{
                  fontSize: '1.5rem',
                  marginBottom: '8px',
                  color: '#333',
                  fontWeight: '600'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  color: '#666',
                  fontSize: '0.95rem',
                  margin: 0
                }}>
                  {feature.description}
                </p>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>

      <div style={{
        marginTop: '80px',
        padding: '40px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        color: 'white',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '2rem',
          marginBottom: '16px',
          color: 'white'
        }}>
          Pronto para começar?
        </h2>
        <p style={{
          fontSize: '1.1rem',
          marginBottom: '24px',
          opacity: 0.9
        }}>
          Organize seu campeonato de forma profissional e moderna
        </p>
        <Link to="/test" style={{
          display: 'inline-block',
          padding: '14px 32px',
          background: 'white',
          color: '#667eea',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: '600',
          fontSize: '1.1rem',
          transition: 'transform 0.2s',
        }}
        onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
        onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
        >
          Testar Conexões
        </Link>
      </div>
    </div>
  );
}
