// ============================================================
// 登录 / 注册页面：使用 Ant Design Tabs + Form 实现
// ============================================================
import { Card, Form, Input, Button, Tabs, App, Alert, Typography } from 'antd'
import { LockOutlined, UserOutlined } from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Auth() {
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { message } = App.useApp()

  // 登录成功后跳回原目标页面（路由守卫记录）
  const from = location.state?.from || '/'

  // 登录逻辑
  const onLogin = (values) => {
    const res = login(values.username, values.password)
    if (res.ok) {
      message.success('登录成功，欢迎回来！')
      navigate(from, { replace: true })
    } else {
      message.error(res.msg)
    }
  }

  // 注册逻辑
  const onRegister = (values) => {
    const res = register(values.username, values.password)
    if (res.ok) {
      message.success('注册成功，已自动登录！')
      navigate(from, { replace: true })
    } else {
      message.error(res.msg)
    }
  }

  const loginForm = (
    <Form name="login" onFinish={onLogin} size="large" style={{ maxWidth: 360, margin: '0 auto' }}>
      <Form.Item
        name="username"
        rules={[
          { required: true, message: '请输入用户名' },
          { min: 3, message: '用户名至少 3 个字符' },
        ]}
      >
        <Input prefix={<UserOutlined />} placeholder="用户名" />
      </Form.Item>
      <Form.Item
        name="password"
        rules={[
          { required: true, message: '请输入密码' },
          { min: 6, message: '密码至少 6 位' },
        ]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="密码" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          登录
        </Button>
      </Form.Item>
    </Form>
  )

  const registerForm = (
    <Form name="register" onFinish={onRegister} size="large" style={{ maxWidth: 360, margin: '0 auto' }}>
      <Form.Item
        name="username"
        rules={[
          { required: true, message: '请输入用户名' },
          { min: 3, max: 16, message: '用户名长度 3~16 个字符' },
        ]}
      >
        <Input prefix={<UserOutlined />} placeholder="用户名" />
      </Form.Item>
      <Form.Item
        name="password"
        rules={[
          { required: true, message: '请输入密码' },
          { min: 6, message: '密码至少 6 位' },
        ]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="密码（至少 6 位）" />
      </Form.Item>
      <Form.Item
        name="confirm"
        dependencies={['password']}
        rules={[
          { required: true, message: '请再次输入密码' },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue('password') === value) return Promise.resolve()
              return Promise.reject(new Error('两次输入的密码不一致'))
            },
          }),
        ]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="确认密码" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          注册
        </Button>
      </Form.Item>
    </Form>
  )

  return (
    <div className="site-content" style={{ maxWidth: 480 }}>
      <Typography.Title level={3} style={{ textAlign: 'center' }}>
        欢迎来到拾光博客
      </Typography.Title>
      <Alert
        type="info"
        showIcon
        message="测试账号：pigStar  /  密码：123456"
        style={{ marginBottom: 16 }}
      />
      <Card>
        <Tabs
          centered
          items={[
            { key: 'login', label: '登录', children: loginForm },
            { key: 'register', label: '注册', children: registerForm },
          ]}
        />
      </Card>
    </div>
  )
}
