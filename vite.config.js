import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite 构建配置：React 插件 + 开发服务器端口
export default defineConfig({
  plugins: [react()],
  // 相对路径基准：部署到 GitHub Pages / Gitee Pages 等子路径时也能正确加载资源
  base: './',
  server: {
    port: 5173,
    open: false,
  },
})
