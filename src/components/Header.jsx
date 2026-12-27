// ============================================================
// 页眉组件：站点 Logo + 导航菜单 + 主题切换 + 用户菜单
// ============================================================
import { Layout, Menu, Dropdown, Avatar, Button, Space, theme } from 'antd'
import {
  ReadOutlined,
  MoonOutlined,
  SunOutlined,
  UserOutlined,
  EditOutlined,
  LogoutOutlined,
  HomeOutlined,
  AppstoreOutlined,
  IdcardOutlined,
} from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const { Header: AntHeader } = Layout

export default function Header({ dark, onToggleDark }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()
  const { token } = theme.useToken()

  // 导航菜单项
  const navItems = [
    { key: '/', icon: <HomeOutlined />, label: '首页' },
    { key: '/archive', icon: <AppstoreOutlined />, label: '归档' },
    { key: '/about', icon: <IdcardOutlined />, label: '我的' },
  ]

  // 根据当前路径高亮菜单
  const selectedKey = location.pathname === '/' ? '/' : `/${location.pathname.split('/')[1]}`

  // 用户下拉菜单
  const userMenu = {
    items: [
      { key: 'write', icon: <EditOutlined />, label: '写文章' },
      { key: 'about', icon: <IdcardOutlined />, label: '个人中心' },
      { type: 'divider' },
      { key: 'logout', icon: <LogoutOutlined />, label: '退出登录' },
    ],
    onClick: ({ key }) => {
      if (key === 'write') navigate('/write')
      else if (key === 'about') navigate('/about')
      else if (key === 'logout') {
        logout()
        navigate('/')
      }
    },
  }

  return (
    <AntHeader
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        paddingInline: 24,
        background: token.colorBgContainer,
        borderBottom: `1px solid ${token.colorBorderSecondary}`,
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontSize: 20,
          fontWeight: 700,
          color: token.colorPrimary,
          cursor: 'pointer',
          marginRight: 32,
        }}
        onClick={() => navigate('/')}
      >
        <ReadOutlined />
        拾光博客
      </div>

      {/* 导航菜单 */}
      <Menu
        mode="horizontal"
        items={navItems}
        selectedKeys={[selectedKey]}
        onClick={({ key }) => navigate(key)}
        style={{ flex: 1, minWidth: 0, borderBottom: 'none' }}
      />

      {/* 右侧操作区 */}
      <Space size={8}>
        <Button
          type="text"
          icon={dark ? <SunOutlined /> : <MoonOutlined />}
          onClick={onToggleDark}
        />
        {user ? (
          <Dropdown menu={userMenu} placement="bottomRight">
            <Space style={{ cursor: 'pointer', padding: '0 8px' }}>
              <Avatar size={28} style={{ background: token.colorPrimary }} icon={<UserOutlined />}>
                {user.name ? user.name[0] : ''}
              </Avatar>
              <span>{user.name || user.username}</span>
            </Space>
          </Dropdown>
        ) : (
          <Button type="primary" onClick={() => navigate('/auth')}>
            登录 / 注册
          </Button>
        )}
      </Space>
    </AntHeader>
  )
}
