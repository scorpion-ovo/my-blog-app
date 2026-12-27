// ============================================================
// 文章卡片组件：首页文章列表中的单条展示
// ============================================================
import { Card, Tag, Space, Typography } from 'antd'
import {
  CalendarOutlined,
  UserOutlined,
  FolderOutlined,
  TagsOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const { Paragraph } = Typography

export default function PostCard({ post }) {
  const navigate = useNavigate()

  return (
    <Card
      hoverable
      className="post-card"
      style={{ marginBottom: 16 }}
      onClick={() => navigate(`/post/${post.id}`)}
    >
      <Space direction="vertical" size={10} style={{ width: '100%' }}>
        {/* 标题 */}
        <Typography.Title level={4} style={{ margin: 0 }}>
          {post.title}
        </Typography.Title>

        {/* 摘要（最多显示 2 行） */}
        <Paragraph ellipsis={{ rows: 2 }} style={{ margin: 0, color: 'rgba(0,0,0,0.45)' }}>
          {post.summary}
        </Paragraph>

        {/* 标签 */}
        <Space wrap size={[6, 6]}>
          <TagsOutlined style={{ color: 'rgba(0,0,0,0.45)' }} />
          {post.tags.map((t) => (
            <Tag key={t} color="blue">
              {t}
            </Tag>
          ))}
        </Space>

        {/* 元信息 */}
        <Space size={16} style={{ color: 'rgba(0,0,0,0.45)', fontSize: 13 }}>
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
      </Space>
    </Card>
  )
}
