// ============================================================
// 根组件：配置主题（亮/暗色）、全局 Provider、路由与布局
// ============================================================
import { useState } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { App as AntdApp, ConfigProvider, Layout, theme } from 'antd'
import zhCN from 'antd/locale/zh_CN'

import { AuthProvider, useAuth } from './context/AuthContext'
import { PostProvider } from './context/PostContext'

import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Auth from './pages/Auth'
import PostDetail from './pages/PostDetail'
import Archive from './pages/Archive'
import About from './pages/About'
import WritePost from './pages/WritePost'
import NotFound from './pages/NotFound'

const { Content } = Layout

// 路由守卫：未登录时重定向到登录页，并记录原目标路径
function PrivateRoute({ children }) {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />
  }
  return children
}

function AppContent() {
  // 暗色主题状态（持久化到 localStorage）
  const [dark, setDark] = useState(() => localStorage.getItem('blog_dark') === '1')
  const toggleDark = () =>
    setDark((d) => {
      const next = !d
      localStorage.setItem('blog_dark', next ? '1' : '0')
      return next
    })

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: { colorPrimary: '#2f54eb' },
      }}
    >
      <AntdApp>
        <AuthProvider>
          <PostProvider>
            <HashRouter>
              <Layout style={{ minHeight: '100vh' }}>
                <Header dark={dark} onToggleDark={toggleDark} />
                <Content>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/auth" element={<Auth />} />
                    <Route path="/post/:id" element={<PostDetail />} />
                    {/* 以下页面需要登录才能访问 */}
                    <Route
                      path="/archive"
                      element={
                        <PrivateRoute>
                          <Archive />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/about"
                      element={
                        <PrivateRoute>
                          <About />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/write"
                      element={
                        <PrivateRoute>
                          <WritePost />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/edit/:id"
                      element={
                        <PrivateRoute>
                          <WritePost />
                        </PrivateRoute>
                      }
                    />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Content>
                <Footer />
              </Layout>
            </HashRouter>
          </PostProvider>
        </AuthProvider>
      </AntdApp>
    </ConfigProvider>
  )
}

export default function App() {
  return <AppContent />
}
