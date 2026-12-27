// ============================================================
// 用户认证上下文：管理登录 / 注册 / 退出 / 用户信息编辑
// 使用 React Context API 在组件树间共享用户状态，
// 并通过 localStorage 实现登录状态的持久化。
// ============================================================
import { createContext, useContext, useEffect, useState } from 'react'
import { users as mockUsers } from '../api/mockData'

const AuthContext = createContext(null)

const USERS_KEY = 'blog_users' // 注册用户列表
const CURRENT_KEY = 'blog_current_user' // 当前登录用户

export function AuthProvider({ children }) {
  // 惰性初始化：首次加载从 localStorage 读取，否则用 Mock 数据
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem(USERS_KEY)
    return saved ? JSON.parse(saved) : mockUsers
  })
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(CURRENT_KEY)
    return saved ? JSON.parse(saved) : null
  })

  // 用户列表变化时写回 localStorage
  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users])

  // 当前用户变化时写回 / 清除 localStorage
  useEffect(() => {
    if (user) localStorage.setItem(CURRENT_KEY, JSON.stringify(user))
    else localStorage.removeItem(CURRENT_KEY)
  }, [user])

  // 登录：校验用户名与密码，成功则写入当前用户
  const login = (username, password) => {
    const found = users.find((u) => u.username === username && u.password === password)
    if (found) {
      setUser(found)
      return { ok: true }
    }
    return { ok: false, msg: '用户名或密码错误' }
  }

  // 注册：用户名唯一校验，成功后自动登录
  const register = (username, password) => {
    if (users.some((u) => u.username === username)) {
      return { ok: false, msg: '用户名已存在' }
    }
    const newUser = {
      username,
      password,
      name: username,
      avatar: '',
      intro: '这个人很神秘，什么也没留下。',
      details: '欢迎来到我的博客！请完善您的个人信息！',
      email: '未设置邮箱',
      techStack: '暂无',
      interests: '暂无',
      github: '#',
      linkedin: '#',
      personalHomepage: '#',
    }
    setUsers([...users, newUser])
    setUser(newUser)
    return { ok: true }
  }

  const logout = () => setUser(null)

  // 更新当前用户信息（个人中心编辑）
  const updateUser = (info) => {
    const updated = { ...user, ...info }
    setUser(updated)
    setUsers(users.map((u) => (u.username === updated.username ? updated : u)))
    return updated
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

// 自定义 Hook：方便在任意组件中获取认证状态
export function useAuth() {
  return useContext(AuthContext)
}
