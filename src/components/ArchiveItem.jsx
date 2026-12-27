// ============================================================
// 归档项组件：归档时间线中的单篇文章
// ============================================================
import { Space, Typography } from 'antd'
import { Link } from 'react-router-dom'

export default function ArchiveItem({ post }) {
  return (
    <Link to={`/post/${post.id}`} style={{ color: 'inherit' }}>
      <Space size={16}>
        <Typography.Text type="secondary" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {post.date.slice(0, 10)}
        </Typography.Text>
        <Typography.Text>{post.title}</Typography.Text>
      </Space>
    </Link>
  )
}
