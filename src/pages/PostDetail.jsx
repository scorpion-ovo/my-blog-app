// ============================================================
// 文章详情页：展示完整文章内容，作者可编辑 / 删除
// ============================================================
import { App, Button, Card, Empty, Space, Tag, Typography } from 'antd'
import {
  CalendarOutlined,
  DeleteOutlined,
  EditOutlined,
  FolderOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { useNavigate, useParams } from 'react-router-dom'
import { usePosts } from '../context/PostContext'
import { useAuth } from '../context/AuthContext'

export default function PostDetail() {
  const { id } = useParams()
  const { getPost, deletePost } = usePosts()
  const { user } = useAuth()
  const navigate = useNavigate()
  const { message, modal } = App.useApp()

  const post = getPost(id)

  // 文章不存在时展示空状态
  if (!post) {
    return (
      <div className="site-content">
        <Empty description="文章不存在或已被删除">
          <Button type="primary" onClick={() => navigate('/')}>
            返回首页
          </Button>
        </Empty>
      </div>
    )
  }

  // 只有作者本人可以编辑 / 删除
  const isOwner = user && user.username === post.author

  const onDelete = () => {
    modal.confirm({
      title: '确认删除这篇文章？',
      content: '删除后不可恢复。',
      okText: '删除',
      okButtonProps: { danger: true },
      cancelText: '取消',
      onOk: () => {
        deletePost(post.id)
        message.success('删除成功')
        navigate('/')
      },
    })
  }

  return (
    <div className="site-content" style={{ maxWidth: 760 }}>
      <Card>
        <Typography.Title level={2} style={{ marginTop: 0 }}>
          {post.title}
        </Typography.Title>

        <Space size={16} style={{ color: 'rgba(0,0,0,0.45)', fontSize: 13, marginBottom: 12 }}>
          <span>
            <UserOutlined /> {post.author}
          </span>
          <span>
            <CalendarOutlined /> {post.date}
          </span>
          <span>
            <FolderOutlined /> {post.category}
          </span>
        </Space>

        <Space wrap size={[6, 6]} style={{ marginBottom: 16 }}>
          {post.tags.map((t) => (
            <Tag key={t} color="blue">
              {t}
            </Tag>
          ))}
        </Space>

        {/* 作者操作按钮 */}
        {isOwner && (
          <Space style={{ marginBottom: 16 }}>
            <Button icon={<EditOutlined />} onClick={() => navigate(`/edit/${post.id}`)}>
              编辑
            </Button>
            <Button danger icon={<DeleteOutlined />} onClick={onDelete}>
              删除
            </Button>
          </Space>
        )}

        <div
          style={{
            borderTop: '1px solid rgba(0,0,0,0.06)',
            paddingTop: 16,
          }}
        >
          <Typography.Paragraph className="post-content">{post.content}</Typography.Paragraph>
        </div>
      </Card>
    </div>
  )
}
