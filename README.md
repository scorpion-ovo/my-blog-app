# 拾光博客（My Blog App）

一个使用 **Mock 数据模拟后端接口** 的博客系统前端应用，基于 React 19 + Ant Design 6 + React Router 7 构建。

## 技术栈

- 前端框架：React 19（函数组件 + Hooks）
- 开发语言：JavaScript（ES6+）
- UI 组件库：Ant Design 6.x
- 状态管理：useState + React Context API
- 路由：React Router 7
- 构建工具：Vite
- 图表：Recharts
- Mock 数据：JavaScript 对象（`src/api/mockData.js`）
- 本地存储：localStorage（登录状态与文章数据持久化）

## 功能列表

- **用户管理**：登录、注册（表单校验）、个人资料查看与编辑、退出登录
- **文章管理**：文章列表、详情、发布、编辑、删除、分页、关键字搜索
- **归档展示**：按年月时间线归档
- **路由守卫**：未登录访问受保护页面（写文章 / 归档 / 我的）时自动重定向至登录页
- **Mock 数据**：用户与文章数据均在客户端模拟，localStorage 持久化

### 加分项（已实现）

1. **暗色主题**：支持亮色 / 暗色模式一键切换（右上角按钮，状态持久化）
2. **图表统计**：归档页使用 Recharts 展示「每月发文统计」柱状图与「文章分类占比」饼图

## 项目结构

```
my-blog-app
├── public/                 # 静态资源
├── src/
│   ├── api/mockData.js     # Mock 用户 / 文章数据
│   ├── context/            # AuthContext（用户状态）、PostContext（文章状态）
│   ├── components/         # Header / Footer / PostCard / ArchiveItem
│   ├── pages/              # Home / Auth / PostDetail / Archive / About / WritePost / NotFound
│   ├── App.jsx             # 根组件（路由、主题、Provider）
│   ├── main.jsx            # 项目入口
│   └── index.css           # 全局样式
├── index.html
├── vite.config.js
└── package.json
```

## 运行方法

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
# 浏览器访问 http://localhost:5173

# 3. 生产构建
npm run build
npm run preview
```

## 测试账号

| 用户名 | 密码 |
| ------ | ---- |
| pigStar | 123456 |
| admin | admin123 |
