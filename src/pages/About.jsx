// ============================================================
// “我的”页面：展示当前登录用户信息，支持编辑（需登录访问）
// ============================================================
import { useState } from 'react'
import {
  App,
  Avatar,
  Button,
  Card,
  Descriptions,
  Form,
  Input,
  Space,
  Typography,
} from 'antd'
import { CloseOutlined, EditOutlined, SaveOutlined, UserOutlined } from '@ant-design/icons'
import { useAuth } from '../context/AuthContext'

export default function About() {
  const { user, updateUser } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form] = Form.useForm()
  const { message } = App.useApp()

  const onSave = (values) => {
    updateUser(values)
    setEditing(false)
    message.success('资料已更新')
  }

  return (
    <div className="site-content" style={{ maxWidth: 720 }}>
      <Card>
        <Space direction="vertical" size={20} style={{ width: '100%' }}>
          {/* 头像 + 昵称 + 简介 */}
          <Space size={20} align="center">
            <Avatar
              size={80}
              icon={<UserOutlined />}
              style={{ background: '#2f54eb', fontSize: 34 }}
            >
              {user?.name ? user.name[0] : ''}
            </Avatar>
            <div>
              <Typography.Title level={3} style={{ margin: 0 }}>
                {user?.name || user?.username}
              </Typography.Title>
              <Typography.Text type="secondary">{user?.intro}</Typography.Text>
            </div>
          </Space>

          {editing ? (
            /* 编辑模式 */
            <Form form={form} layout="vertical" initialValues={user} onFinish={onSave}>
              <Form.Item name="name" label="昵称" rules={[{ required: true, message: '请输入昵称' }]}>
                <Input />
              </Form.Item>
              <Form.Item name="intro" label="个人简介">
                <Input.TextArea rows={2} />
              </Form.Item>
              <Form.Item name="details" label="详细介绍">
                <Input.TextArea rows={3} />
              </Form.Item>
              <Form.Item name="email" label="邮箱">
                <Input />
              </Form.Item>
              <Form.Item name="techStack" label="技术栈">
                <Input />
              </Form.Item>
              <Form.Item name="interests" label="兴趣爱好">
                <Input />
              </Form.Item>
              <Form.Item name="github" label="GitHub">
                <Input />
              </Form.Item>
              <Space>
                <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                  保存
                </Button>
                <Button icon={<CloseOutlined />} onClick={() => setEditing(false)}>
                  取消
                </Button>
              </Space>
            </Form>
          ) : (
            /* 展示模式 */
            <>
              <Descriptions column={1} bordered size="small">
                <Descriptions.Item label="用户名">{user?.username}</Descriptions.Item>
                <Descriptions.Item label="邮箱">{user?.email}</Descriptions.Item>
                <Descriptions.Item label="技术栈">{user?.techStack}</Descriptions.Item>
                <Descriptions.Item label="兴趣爱好">{user?.interests}</Descriptions.Item>
                <Descriptions.Item label="GitHub">{user?.github}</Descriptions.Item>
              </Descriptions>
              <Typography.Paragraph style={{ marginTop: 12 }}>
                {user?.details}
              </Typography.Paragraph>
              <Button type="primary" icon={<EditOutlined />} onClick={() => setEditing(true)}>
                编辑资料
              </Button>
            </>
          )}
        </Space>
      </Card>
    </div>
  )
}
