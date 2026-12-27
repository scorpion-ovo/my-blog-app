// ============================================================
// 页脚组件
// ============================================================
import { Layout } from 'antd'

const { Footer: AntFooter } = Layout

export default function Footer() {
  return (
    <AntFooter className="site-footer">
      拾光博客 · 基于 React 19 + Ant Design 6 + React Router 7 构建
      <br />
      © 2026 My Blog · 记录生活，分享技术
    </AntFooter>
  )
}
