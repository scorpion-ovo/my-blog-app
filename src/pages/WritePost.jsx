// ============================================================
// 写文章 / 编辑文章页面（需登录访问）
// 通过路由参数区分：无 id 为新建，有 id 为编辑
// ============================================================
import { App, Button, Card, Form, Input, Select, Space, Typography } from 'antd'
import { RollbackOutlined, SaveOutlined } from '@ant-design/icons'
import { useNavigate, useParams } from 'react-router-dom'
import { usePosts } from '../context/PostContext'
import { useAuth } from '../context/AuthContext'

const CATEGORIES = ['技术分享', '生活随笔', '项目总结', '其他']

// 生成当前时间字符串，作为文章日期
const now = () => {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

export default function WritePost() {
  const { id } = useParams()
  const { getPost, addPost, updatePost } = usePosts()
  const { user } = useAuth()
  const navigate = useNavigate()
  const { message } = App.useApp()

  const editing = id ? getPost(id) : null
  const [form] = Form.useForm()

  const onFinish = (values) => {
    if (editing) {
      // 编辑：更新已有文章
      updatePost(id, values)
      message.success('文章已更新')
      navigate(`/post/${id}`)
    } else {
      // 发布：新增文章
      const post = {
        id: String(Date.now()),
        author: user.username,
        date: now(),
        ...values,
      }
      addPost(post)
      message.success('发布成功')
      navigate(`/post/${post.id}`)
    }
  }

  return (
    <div className="site-content" style={{ maxWidth: 760 }}>
      <Typography.Title level={3}>{editing ? '编辑文章' : '写文章'}</Typography.Title>
      <Card>
        <Form form={form} layout="vertical" initialValues={editing || {}} onFinish={onFinish}>
          <Form.Item name="title" label="标题" rules={[{ required: true, message: '请输入标题' }]}>
            <Input placeholder="请输入文章标题" />
          </Form.Item>

          <Space size={16} style={{ display: 'flex' }} align="start">
            <Form.Item
              name="category"
              label="分类"
              rules={[{ required: true, message: '请选择分类' }]}
              style={{ minWidth: 200 }}
            >
              <Select
                placeholder="选择分类"
                options={CATEGORIES.map((c) => ({ value: c, label: c }))}
              />
            </Form.Item>
            <Form.Item
              name="tags"
              label="标签（可多个）"
              rules={[{ required: true, message: '请添加至少一个标签' }]}
              style={{ flex: 1 }}
            >
              <Select mode="tags" placeholder="输入标签后回车" open={false} />
            </Form.Item>
          </Space>

          <Form.Item
            name="summary"
            label="摘要"
            rules={[{ required: true, message: '请输入摘要' }]}
          >
            <Input.TextArea rows={2} placeholder="文章摘要，将展示在列表卡片中" />
          </Form.Item>

          <Form.Item
            name="content"
            label="正文"
            rules={[{ required: true, message: '请输入正文' }]}
          >
            <Input.TextArea rows={14} placeholder="支持多行文本，段落之间用空行分隔" />
          </Form.Item>

          <Space>
            <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
              {editing ? '保存修改' : '发布文章'}
            </Button>
            <Button icon={<RollbackOutlined />} onClick={() => navigate(-1)}>
              返回
            </Button>
          </Space>
        </Form>
      </Card>
    </div>
  )
}
