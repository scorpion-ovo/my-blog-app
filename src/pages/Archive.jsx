// ============================================================
// 归档页面：按年月归档文章（时间线）+ 图表统计（Recharts）
// ============================================================
import { useMemo } from 'react'
import { Card, Col, Empty, Row, Timeline, Typography } from 'antd'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { usePosts } from '../context/PostContext'
import ArchiveItem from '../components/ArchiveItem'

const COLORS = ['#2f54eb', '#13c2c2', '#fa8c16', '#52c41a', '#eb2f96', '#722ed1']

export default function Archive() {
  const { posts } = usePosts()

  // 按年月分组（降序）
  const grouped = useMemo(() => {
    const map = {}
    const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))
    sorted.forEach((p) => {
      const ym = p.date.slice(0, 7)
      if (!map[ym]) map[ym] = []
      map[ym].push(p)
    })
    return Object.entries(map).map(([ym, list]) => ({ ym, list }))
  }, [posts])

  // 每月发文数量（柱状图数据）
  const monthData = useMemo(() => {
    const counts = {}
    posts.forEach((p) => {
      const ym = p.date.slice(0, 7)
      counts[ym] = (counts[ym] || 0) + 1
    })
    return Object.entries(counts)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, n]) => ({ month, 篇数: n }))
  }, [posts])

  // 分类占比（饼图数据）
  const catData = useMemo(() => {
    const counts = {}
    posts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1
    })
    return Object.entries(counts).map(([name, value]) => ({ name, value }))
  }, [posts])

  return (
    <div className="site-content">
      <Typography.Title level={3}>文章归档</Typography.Title>

      {/* 图表统计 */}
      <Row gutter={16}>
        <Col xs={24} md={14}>
          <Card title="每月发文统计" style={{ marginBottom: 16 }}>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={monthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="篇数" fill="#2f54eb" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} md={10}>
          <Card title="文章分类占比" style={{ marginBottom: 16 }}>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={catData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={80}
                  label
                >
                  {catData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* 时间线归档 */}
      <Card title="时间线归档">
        {grouped.length === 0 ? (
          <Empty />
        ) : (
          <Timeline
            items={grouped.map(({ ym, list }) => ({
              key: ym,
              color: 'blue',
              children: (
                <div>
                  <Typography.Title level={5} style={{ marginTop: 0 }}>
                    {ym}
                  </Typography.Title>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {list.map((p) => (
                      <ArchiveItem key={p.id} post={p} />
                    ))}
                  </div>
                </div>
              ),
            }))}
          />
        )}
      </Card>
    </div>
  )
}
