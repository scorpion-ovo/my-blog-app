// ============================================================
// Mock 数据层：模拟后端接口返回的数据
// 说明：本项目为纯前端应用，所有“后端”数据均在本文件中以
//       JavaScript 对象形式模拟，并通过 localStorage 持久化。
// ============================================================

// 用户默认“关于我”信息模板（未完善资料时展示）
export const defaultAboutInfoTemplate = {
  name: '未设置昵称',
  avatar: '',
  intro: '这个人很神秘，什么也没留下。',
  details: '欢迎来到我的博客！请登录后完善您的个人信息！',
  email: '未设置邮箱',
  techStack: '暂无',
  interests: '暂无',
  github: '#',
  linkedin: '#',
  personalHomepage: '#',
}

// 模拟用户表（用于登录 / 注册校验）
export const users = [
  {
    username: 'pigStar',
    password: '123456',
    name: '小猪星',
    avatar: '',
    intro: '热爱前端，热爱生活，用代码记录成长。',
    details: '软件工程专业在读，专注于 React 与前端工程化，喜欢分享学习心得与技术笔记。',
    email: 'pigstar@blog.com',
    techStack: 'React / Ant Design / Vite',
    interests: '前端开发、摄影、美食探店',
    github: 'https://github.com/pigStar',
    linkedin: '#',
    personalHomepage: '#',
  },
  {
    username: 'admin',
    password: 'admin123',
    name: '站点管理员',
    avatar: '',
    intro: '博客系统管理员账号。',
    details: '负责博客内容审核与维护。',
    email: 'admin@blog.com',
    techStack: '全栈',
    interests: '技术管理',
    github: '#',
    linkedin: '#',
    personalHomepage: '#',
  },
]

// 模拟文章表（初始数据，后续新增/编辑/删除会写入 localStorage）
export const posts = [
  {
    id: '1766735622630',
    title: '武汉美食打卡全攻略：在烟火气里吃透江湖味',
    author: 'pigStar',
    date: '2025-12-26 15:53:42',
    category: '生活随笔',
    tags: ['武汉', '美食', '攻略'],
    summary:
      '武汉的美食，从来都藏在市井烟火里。热干面的芝麻酱香飘满老巷，糊汤粉的鲜气裹着油条钻进鼻腔，小龙虾的麻辣在夏夜的排档里沸腾——这座被长江与汉水滋养的城市，连美食都带着江湖的豪爽与鲜活。',
    content:
      '武汉，是一座被长江与汉水滋养的城市，连美食都带着江湖的豪爽与鲜活。\n\n过早，是武汉人一天最重要的仪式。清晨六点，街边的热干面摊已经排起了长队。掸好的碱水面在滚水里一烫，捞起沥干，浇上芝麻酱、萝卜丁、酸豆角，再淋一勺卤水，拌匀之后，每一根面条都裹满了酱香。配一碗蛋酒，或是糊汤粉——鲫鱼熬出的浓汤裹着胡椒的辛香，撕一根刚出锅的油条泡进去，鲜得让人眯起眼睛。\n\n正餐时分，去户部巷或者粮道街，来一份三鲜豆皮，金黄的蛋皮下是糯米、香菇、肉丁与笋丁，外脆内糯；再来一碗排骨藕汤，洪湖莲藕粉糯拉丝，汤头清甜。\n\n到了夜晚，夏日的排档才是主场。小龙虾在红亮的汤汁里翻滚，麻辣与蒜香两种口味各占半壁江山；烧烤摊的孜然香混着冰啤酒的清爽，一直热闹到凌晨。\n\n从清晨到深夜，武汉的味道值得你一一打卡。这份攻略，带你吃透这座城市的江湖味。',
  },
  {
    id: '1766821034721',
    title: 'React 函数组件与 Hooks 学习笔记：从 useState 到自定义 Hook',
    author: 'pigStar',
    date: '2025-12-20 10:24:18',
    category: '技术分享',
    tags: ['React', 'Hooks', '前端'],
    summary:
      '函数组件与 Hooks 是 React 19 的核心。本文从最常用的 useState、useEffect 讲起，梳理依赖数组、闭包陷阱等常见问题，并介绍如何封装自定义 Hook 来复用业务逻辑。',
    content:
      'React 16.8 引入 Hooks 之后，函数组件彻底取代了类组件，成为官方推荐的主流写法。\n\n一、useState：组件级状态\nuseState 返回一个状态值与一个更新函数。状态更新是异步的、批量处理的，因此多次 setState 会合并。如果要基于上一次的值做更新，应该使用函数式更新：setCount(c => c + 1)。\n\n二、useEffect：副作用处理\nuseEffect 用来处理副作用，比如请求数据、订阅事件、操作 DOM。第二个参数是依赖数组：\n· 不传：每次渲染都执行\n· 传 []：仅在挂载时执行一次\n· 传 [a, b]：a 或 b 变化时执行\n\n三、闭包陷阱\n在 useEffect 中读取 state，如果没有把 state 写进依赖数组，就会读到“过期”的值，这就是经典的闭包陷阱。解决方式是补齐依赖，或使用 useRef 保存最新值。\n\n四、自定义 Hook\n当多个组件出现相似逻辑时，可以把它抽成一个以 use 开头的函数，例如 useLocalStorage、useDebounce。自定义 Hook 让逻辑复用变得优雅，也让组件更专注于 UI。\n\n掌握 Hooks 的语义与执行时机，是写好 React 应用的关键一步。',
  },
  {
    id: '1766901328554',
    title: 'Ant Design 组件库实战：用 Form 与 Table 快速搭建后台表单',
    author: 'admin',
    date: '2025-12-15 09:10:33',
    category: '技术分享',
    tags: ['Ant Design', '组件库', '表单'],
    summary:
      'Ant Design 提供了大量开箱即用的高质量组件。本文通过一个登录表单与一个数据表格的例子，演示 Form 表单校验、栅格布局与 Table 分页查询的常见用法。',
    content:
      'Ant Design 是蚂蚁集团开源的企业级 UI 组件库，凭借完善的中文文档与丰富的组件，成为国内 React 项目的首选。\n\nForm 表单：\n通过 Form.Item 的 name 与 rules 完成字段绑定与校验。rules 中可以用 required、min、max、pattern 等规则，还支持自定义 validator。配合 Form.useForm() 可以拿到表单实例，实现校验、重置、回填等操作。\n\n栅格布局：\nRow 与 Col 构成 24 栅格系统，通过 span、offset、gutter 快速实现响应式布局，配合断点 xs/sm/md/lg 可以适配不同屏幕。\n\nTable 表格：\nTable 通过 columns 配置列，dataSource 传入数据，pagination 内置分页。结合 onChange 回调可以拿到当前页码与每页条数，实现服务端分页或前端分页。\n\n这些组件封装了交互细节，让我们把精力集中在业务逻辑上。',
  },
  {
    id: '1766987601203',
    title: '前端路由入门：理解 BrowserRouter 与动态路由',
    author: 'pigStar',
    date: '2025-12-08 20:45:51',
    category: '技术分享',
    tags: ['React Router', '路由', '前端'],
    summary:
      '单页面应用靠前端路由实现页面切换而无需刷新。本文介绍 React Router 7 的 BrowserRouter、Routes、Route、Link 与 useNavigate，以及动态路由参数的读取方式。',
    content:
      '单页面应用（SPA）只有一个 HTML 页面，页面之间的切换完全由前端路由控制，不会触发整页刷新，体验更流畅。\n\n路由配置：\n使用 <BrowserRouter> 包裹整个应用，用 <Routes> 与 <Route> 声明路由表。path 指定路径，element 指定要渲染的组件。\n\n动态路由：\n形如 /post/:id 的路径可以匹配任意文章详情页，组件内部通过 useParams() 拿到 id，再据此查询对应数据。\n\n导航方式：\n声明式导航用 <Link> 或 <NavLink>；编程式导航用 useNavigate() 返回的 navigate 函数。\n\n路由守卫：\n对于需要登录才能访问的页面，可以封装一个 PrivateRoute 组件：未登录时通过 <Navigate> 重定向到登录页，并把原路径保存下来，登录后再跳回。\n\n理解路由的匹配规则与守卫逻辑，是构建多页面体验的基础。',
  },
  {
    id: '1767050000001',
    title: '我的 2025 年度书单：那些值得反复阅读的技术书',
    author: 'pigStar',
    date: '2025-11-30 14:20:00',
    category: '生活随笔',
    tags: ['读书', '书单', '成长'],
    summary:
      '一年又快过去了，整理一份个人年度书单。这里没有晦涩的大部头，只有真正帮助我理解编程与工程实践的书，以及一点点阅读之外的心得。',
    content:
      '阅读是性价比最高的自我投资。\n\n《JavaScript 高级程序设计》：前端工程师的案头书，把语言特性讲得深入浅出。\n\n《重构：改善既有代码的设计》：教会我如何在不改变行为的前提下，让代码更清晰、更好维护。\n\n《代码整洁之道》：关于命名、函数、注释与边界的朴素原则，常读常新。\n\n《深入浅出 React 与 Hooks》：结合实战讲清函数式组件与状态管理，入门很友好。\n\n技术书不必贪多，挑几本经典的反复读，比囫囵吞枣读十本更有收获。',
  },
  {
    id: '1767050000002',
    title: 'Git 与 Gitee 协作开发：从克隆到提交的完整流程',
    author: 'admin',
    date: '2025-11-18 16:05:12',
    category: '技术分享',
    tags: ['Git', 'Gitee', '协作'],
    summary:
      '团队协作离不开版本控制。本文梳理了 Git 的基本工作流：克隆仓库、创建分支、提交修改、推送到远端，以及合并冲突的处理。',
    content:
      'Git 是分布式版本控制系统，Gitee 是国内常用的代码托管平台。\n\n基本流程：\n1. git clone <地址>：克隆远端仓库到本地\n2. git checkout -b feat/xxx：基于主干创建功能分支\n3. git add . 与 git commit -m "说明"：暂存并提交\n4. git push origin feat/xxx：推送到远端分支\n5. 在 Gitee 上发起 Pull Request，由他人评审后合并\n\n冲突处理：\n当两个分支修改了同一处代码时会产生冲突，git 会标记出冲突位置，需要手动解决后再提交。\n\n养成小步提交、语义化提交信息的习惯，能让协作顺畅很多。',
  },
  {
    id: '1767050000003',
    title: '用 localStorage 实现前端数据持久化',
    author: 'pigStar',
    date: '2025-11-05 11:30:40',
    category: '技术分享',
    tags: ['localStorage', '前端', '持久化'],
    summary:
      '在纯前端项目中，没有后端数据库，localStorage 就是最简单的持久化方案。本文讲解它的基本用法、序列化技巧与容量限制。',
    content:
      'localStorage 是浏览器提供的本地存储能力，容量通常为 5MB 左右，数据以键值对形式保存，且不会随页面刷新而丢失。\n\n基本用法：\n· localStorage.setItem(key, value)：写入\n· localStorage.getItem(key)：读取\n· localStorage.removeItem(key)：删除\n\n它只能存储字符串，因此保存对象时需要用 JSON.stringify 序列化，读取时用 JSON.parse 反序列化。\n\n在本博客系统中，用户的登录状态、注册用户列表与文章列表都借助 localStorage 持久化：每次数据变更后立即写回，页面加载时再读取作为初始状态。这样即便刷新页面，数据也不会丢失，实现了“伪后端”的效果。',
  },
  {
    id: '1767050000004',
    title: 'Vite 构建工具初体验：为什么它这么快',
    author: 'admin',
    date: '2025-10-22 19:00:00',
    category: '技术分享',
    tags: ['Vite', '构建工具', '前端'],
    summary:
      'Vite 用原生 ES Module 与按需编译的思路，让开发环境的启动速度有了质的飞跃。本文聊聊它的原理与常用配置。',
    content:
      '传统打包工具（如 Webpack）在启动开发服务器前，需要先把整个项目打包一遍，项目越大启动越慢。\n\nVite 的思路不同：开发环境下，它利用浏览器原生支持的 ES Module，直接把模块交给浏览器按需加载，只在文件变化时才编译被修改的部分，因此启动几乎瞬时完成。\n\n生产构建时，Vite 底层使用 Rollup 做打包，产出高度优化、可缓存分片的静态资源。\n\n通过 vite.config.js 可以配置插件、开发服务器端口、路径别名等。配合 @vitejs/plugin-react 即可获得 React 的 JSX 编译与热更新支持。',
  },
  {
    id: '1767050000005',
    title: '关于焦虑：写给正在赶课设的自己',
    author: 'pigStar',
    date: '2025-10-10 23:12:00',
    category: '生活随笔',
    tags: ['成长', '随笔'],
    summary:
      '临近期末，各种课程设计与考试接踵而至。写下这篇随笔，提醒自己：把大任务拆小，一步一步来，焦虑自然会消解。',
    content:
      '每到期末，时间总是不够用。\n\n但焦虑往往来源于“任务太大、不知从何下手”。试着把一个课程设计拆成需求分析、系统设计、编码实现、测试与文档几个阶段，再给每个阶段分配具体的时间，事情就变得可控起来。\n\n编码时先跑通最小闭环，再逐步完善功能；文档不必一开始就追求完美，先有框架再填充细节。\n\n记住：完成比完美更重要。今天能推进一点，就比停留在焦虑里强。',
  },
  {
    id: '1767050000006',
    title: 'CSS 布局三剑客：Flex、Grid 与定位',
    author: 'pigStar',
    date: '2025-09-28 15:40:00',
    category: '技术分享',
    tags: ['CSS', '布局', '前端'],
    summary:
      '布局是前端的基本功。本文用简单例子对比 Flexbox、Grid 与定位三种布局方式各自的适用场景，帮助建立布局直觉。',
    content:
      'Flexbox 擅长一维布局：一行或一列内的排列与对齐。justify-content 控制主轴对齐，align-items 控制交叉轴对齐，flex: 1 实现弹性伸缩。\n\nGrid 擅长二维布局：同时控制行与列。通过 grid-template-columns 定义列宽，gap 设置间距，适合整页骨架与卡片墙。\n\n定位（position）用于脱离文档流的场景：relative 相对自身偏移，absolute 相对最近的定位祖先，fixed 相对视口固定，sticky 滚动吸顶。\n\n日常布局优先 Flex 与 Grid，定位只在需要覆盖、悬浮时使用。',
  },
  {
    id: '1767050000007',
    title: '博客系统项目复盘：从需求到上线的完整路径',
    author: 'admin',
    date: '2025-09-15 10:00:00',
    category: '项目总结',
    tags: ['项目', '复盘', '博客'],
    summary:
      '一个完整的博客系统要经历哪些环节？本文以本博客项目为例，复盘从需求分析、模块划分到打包部署的全过程。',
    content:
      '开发一个博客系统，大致分为以下环节：\n\n1. 需求分析：明确用户管理、文章管理、归档展示等核心功能，梳理业务流程。\n2. 技术选型：确定 React + Ant Design + React Router 的前端技术栈，用 Mock 数据模拟后端。\n3. 模块设计：划分首页、登录注册、文章详情、归档、个人中心、写文章等页面与组件。\n4. 编码实现：先搭布局与路由，再逐个实现功能，最后补权限控制与样式。\n5. 测试与部署：验证关键流程，npm run build 打包后部署到服务器。\n\n整个过程里，最花时间的往往是细节交互与边界情况。提前规划好数据结构和路由，能让后续编码顺畅很多。',
  },
]
