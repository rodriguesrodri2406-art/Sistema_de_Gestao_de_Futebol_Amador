import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { Layout, Menu, Drawer, Button, Dropdown, Avatar } from "antd";
import {
  HomeOutlined,
  TeamOutlined,
  UserOutlined,
  TrophyOutlined,
  MenuOutlined,
  ApiOutlined,
  LogoutOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useAuth } from "../context/AuthContext";

const { Header, Content, Footer } = Layout;

function MainLayoutFutebol() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isMobile, setIsMobile] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 768);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const currentKey = location.pathname === "/" ? "/" : location.pathname;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userMenuItems = [
    {
      key: 'perfil',
      icon: <SettingOutlined />,
      label: 'Meu Perfil',
      onClick: () => navigate('/perfil'),
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Sair',
      onClick: handleLogout,
      danger: true,
    },
  ];

  const menuItems = [
    {
      key: "/",
      icon: <HomeOutlined />,
      label: <Link to="/">Início</Link>,
    },
    {
      key: "/times",
      icon: <TeamOutlined />,
      label: <Link to="/times">Times</Link>,
    },
    {
      key: "/jogadores",
      icon: <UserOutlined />,
      label: <Link to="/jogadores">Jogadores</Link>,
    },
    {
      key: "/partidas",
      icon: <TrophyOutlined />,
      label: <Link to="/partidas">Partidas</Link>,
    },
    {
      key: "/test",
      icon: <ApiOutlined />,
      label: <Link to="/test">Teste Conexão</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh", background: "#f0f2f5" }}>
      <Header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          width: "100%",
          background: "#1677ff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingInline: 16,
        }}
      >
        <div
          style={{
            fontSize: "1.3rem",
            fontWeight: "700",
            color: "#fff",
          }}
        >
          Futebol Amador
        </div>

        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, justifyContent: 'flex-end' }}>
            <Menu
              mode="horizontal"
              selectedKeys={[currentKey]}
              items={menuItems}
              style={{
                background: "transparent",
                borderBottom: "none",
                fontWeight: 500,
              }}
              theme="dark"
            />
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" trigger={['click']}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                padding: '4px 12px',
                borderRadius: '8px',
                transition: 'background 0.3s',
              }}>
                <Avatar style={{ backgroundColor: '#fff', color: '#1677ff' }}>
                  {user?.nome?.charAt(0).toUpperCase()}
                </Avatar>
                <span style={{ color: '#fff', fontWeight: 500 }}>{user?.nome}</span>
              </div>
            </Dropdown>
          </div>
        )}

        {isMobile && (
          <Button
            type="text"
            icon={<MenuOutlined style={{ fontSize: 22, color: "#fff" }} />}
            onClick={() => setDrawerVisible(true)}
          />
        )}
      </Header>

      <Drawer
        title="Menu"
        placement="right"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        bodyStyle={{ padding: 0 }}
      >
        <div style={{ padding: '16px', borderBottom: '1px solid #f0f0f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <Avatar size={48} style={{ backgroundColor: '#1677ff' }}>
              {user?.nome?.charAt(0).toUpperCase()}
            </Avatar>
            <div>
              <div style={{ fontWeight: 600, fontSize: '16px' }}>{user?.nome}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>{user?.email}</div>
            </div>
          </div>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[currentKey]}
          items={menuItems}
          onClick={() => setDrawerVisible(false)}
        />
        <div style={{ padding: '16px', borderTop: '1px solid #f0f0f0' }}>
          <Menu
            mode="inline"
            items={userMenuItems}
            onClick={() => setDrawerVisible(false)}
          />
        </div>
      </Drawer>

      <Content
        style={{
          padding: "32px",
          background: "#ffffff",
          margin: "32px auto",
          maxWidth: "1600px",
          width: "100%",
          borderRadius: "8px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
          minHeight: "calc(100vh - 180px)",
        }}
      >
        <Outlet />
      </Content>

      <Footer
        style={{
          textAlign: "center",
          background: "#f0f2f5",
          color: "#555",
        }}
      >
        Sistema de Gestão de Futebol Amador ©2026
      </Footer>
    </Layout>
  );
}

export default MainLayoutFutebol;
