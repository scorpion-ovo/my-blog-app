// ============================================================
// 首页：文章列表 + 搜索 + 分页 + 写文章入口
// ============================================================
import { useMemo, useState } from 'react'
import { Button, Empty, Input, Pagination, Space, Typography } from 'antd'
import { EditOutlined, SearchOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { usePosts } from '../context/PostContext'
import { useAuth } from '../context/AuthContext'
import PostCard from '../components/PostCard'

const PAGE_SIZE = 5 // 每页显示文章数

export default function Home() {
  const { posts } = usePosts()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [keyword, setKeyword] = useState('')
  const [page, setPage] = useState(1)

  // 按关键字过滤：匹配标题 / 摘要 / 标签
  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    if (!kw) return posts
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(kw) ||
        p.summary.toLowerCase().includes(kw) ||
        p.tags.some((t) => t.toLowerCase().includes(kw))
    )
  }, [posts, keyword])

  const total = filtered.length
  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="site-content">
      {/* 顶部横幅 */}
      <div className="hero">
        <Typography.Title level={1}>拾光博客</Typography.Title>
        <Typography.Paragraph type="secondary">
          记录生活，分享技术 —— 一个使用 Mock 数据模拟后端接口的 React 博客系统
        </Typography.Paragraph>
      </div>

      {/* 搜索 + 写文章 */}
      <Space
        style={{ width: '100%', marginBottom: 20, justifyContent: 'space-between' }}
        wrap
      >
        <Input
          allowClear
          prefix={<SearchOutlined />}
          placeholder="搜索标题 / 摘要 / 标签"
          style={{ maxWidth: 360 }}
          value={keyword}
          onChange={(e) => {
            setKeyword(e.target.value)
            setPage(1)
          }}
        />
        <Button
          type="primary"
          icon={<EditOutlined />}
          onClick={() => navigate(user ? '/write' : '/auth')}
        >
          写文章
        </Button>
      </Space>

      {/* 文章列表 */}
      {current.length === 0 ? (
        <Empty description="暂无相关文章" style={{ padding: '60px 0' }} />
      ) : (
        current.map((p) => <PostCard key={p.id} post={p} />)
      )}

      {/* 分页 */}
      {total > PAGE_SIZE && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
          <Pagination
            current={page}
            pageSize={PAGE_SIZE}
            total={total}
            onChange={setPage}
            showSizeChanger={false}
          />
        </div>
      )}
    </div>
  )
}
