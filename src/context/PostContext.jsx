// ============================================================
// 文章数据上下文：管理文章的增、删、改、查
// 初始数据来自 mockData.js，后续操作写入 localStorage 持久化。
// ============================================================
import { createContext, useContext, useEffect, useState } from 'react'
import { posts as mockPosts } from '../api/mockData'

const PostContext = createContext(null)
const POSTS_KEY = 'blog_posts'

export function PostProvider({ children }) {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem(POSTS_KEY)
    return saved ? JSON.parse(saved) : mockPosts
  })

  useEffect(() => {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts))
  }, [posts])

  // 新增文章（新文章排在最前）
  const addPost = (post) => setPosts([post, ...posts])

  // 编辑文章
  const updatePost = (id, data) =>
    setPosts(posts.map((p) => (p.id === id ? { ...p, ...data } : p)))

  // 删除文章
  const deletePost = (id) => setPosts(posts.filter((p) => p.id !== id))

  // 按 id 查询文章
  const getPost = (id) => posts.find((p) => p.id === id)

  return (
    <PostContext.Provider value={{ posts, addPost, updatePost, deletePost, getPost }}>
      {children}
    </PostContext.Provider>
  )
}

export function usePosts() {
  return useContext(PostContext)
}
