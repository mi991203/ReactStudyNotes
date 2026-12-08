# React Router

React Router 是 React 中最常用的路由库，用于实现**单页应用（SPA）**的页面切换：URL 变化时只替换对应的页面组件，不刷新整个页面。

上文 `react-basic` 项目使用的是 React 19，对应的路由库建议使用 **React Router v7**（API 与 v6 基本一致，可从 `react-router-dom` 导入）。

## 安装

```bash
npm install react-router-dom
```

## 基础使用

### 1. 准备页面组件

```jsx
// pages/Home.js
function Home() {
  return <h1>首页</h1>
}

export default Home
```

```jsx
// pages/About.js
function About() {
  return <h1>关于我们</h1>
}

export default About
```

### 2. 配置路由

```jsx
// index.js
import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App"

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
```

```jsx
// App.js
import { Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"

function App() {
  return (
    <div>
      <nav>
        <Link to="/">首页</Link>
        <Link to="/about">关于</Link>
      </nav>

      {/* Routes 负责匹配当前 URL，只渲染第一个匹配的 Route */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App
```

要点：

1. `BrowserRouter` 包裹整个应用，提供路由上下文
2. `Routes` 是路由出口，内部放多个 `Route`
3. `Route` 用 `path` 匹配路径、`element` 指定要渲染的组件
4. 页面跳转用 `Link`，**不要用 `<a>` 标签**，否则会触发整页刷新

### 3. NavLink 高亮当前路由

`NavLink` 是 `Link` 的增强版，会自动给当前激活的链接加上 `active` 类名：

```jsx
import { NavLink } from "react-router-dom"

<NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
  关于
</NavLink>
```

## 动态路由 useParams

路径中可以写参数，如 `/user/:id`，组件里通过 `useParams` 获取：

```jsx
// App.js
<Route path="/user/:id" element={<User />} />
```

```jsx
// pages/User.js
import { useParams } from "react-router-dom"

function User() {
  const { id } = useParams()

  return <h1>用户 ID：{id}</h1>
}
```

访问 `/user/100` 时，`id` 就是 `"100"`。

## 嵌套路由与 Outlet

当多个页面共享同一套布局（如公共的头部、侧边栏）时，可以使用嵌套路由。父路由通过 `<Outlet />` 渲染子路由内容。

```jsx
// App.js
import { Routes, Route, Outlet } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Dashboard from "./pages/Dashboard"
import Settings from "./pages/Settings"

function Layout() {
  return (
    <div>
      <header>公共头部</header>
      {/* 子路由在这里渲染 */}
      <Outlet />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* index 表示父路径本身，即 "/" */}
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="dashboard">
          <Route index element={<Dashboard />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>
    </Routes>
  )
}
```

嵌套路由的 `path` 不需要写开头的 `/`，会拼接在父路径后面。访问 `/dashboard/settings` 时，`Layout` 和 `Settings` 会一起渲染。

## 404 页面

用 `path="*"` 匹配所有未命中的路径：

```jsx
import NotFound from "./pages/NotFound"

<Route path="*" element={<NotFound />} />
```

## 编程式导航 useNavigate

不是点击链接，而是在代码中跳转（如登录成功后跳转首页），使用 `useNavigate`：

```jsx
import { useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const handleLogin = () => {
    // 模拟登录
    localStorage.setItem("token", "xxx")
    // 跳转并替换历史记录，避免用户点返回又回到登录页
    navigate("/", { replace: true })
  }

  return <button onClick={handleLogin}>登录</button>
}
```

`navigate(-1)` 表示返回上一页。

## 查询参数 useSearchParams

处理 `?keyword=xx&page=1` 这类查询参数：

```jsx
import { useSearchParams } from "react-router-dom"

function List() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Number(searchParams.get("page")) || 1

  return (
    <div>
      <p>当前第 {page} 页</p>
      <button onClick={() => setSearchParams({ page: page + 1 })}>
        下一页
      </button>
    </div>
  )
}
```

## 路由守卫：Navigate 重定向

需要登录才能访问的页面，可以封装一层校验，未登录时用 `Navigate` 重定向到登录页：

```jsx
import { Navigate } from "react-router-dom"

function RequireAuth({ children }) {
  const token = localStorage.getItem("token")

  if (!token) {
    // 重定向到登录页
    return <Navigate to="/login" replace />
  }

  return children
}

// 使用
<Route
  path="/profile"
  element={
    <RequireAuth>
      <Profile />
    </RequireAuth>
  }
/>
```

## 路由懒加载

页面较多时，配合 `React.lazy` + `Suspense` 按需加载，减小首屏体积：

```jsx
import { lazy, Suspense } from "react"
import { Routes, Route } from "react-router-dom"

const Home = lazy(() => import("./pages/Home"))
const About = lazy(() => import("./pages/About"))

function App() {
  return (
    <Suspense fallback={<p>加载中...</p>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Suspense>
  )
}
```

## 常用 Hook 速查

| Hook | 作用 |
| --- | --- |
| `useParams` | 获取动态路由参数，如 `/user/:id` |
| `useSearchParams` | 读写 URL 查询参数 |
| `useNavigate` | 编程式跳转、前进后退 |
| `useLocation` | 获取当前地址信息（pathname、search、state） |
| `useOutletContext` | 在父路由向子路由传递数据 |

## 使用建议

1. **页面跳转一律用 `Link` / `NavLink` / `navigate`**，不要用原生 `<a>` 标签，否则会刷新页面
2. **公共布局用嵌套路由 + `Outlet`**，避免每个页面重复写头部、侧边栏
3. **`BrowserRouter` 只在入口包一次**，不要在每个页面里重复包
4. **需要登录态的页面统一用路由守卫组件包一层**，不要把权限判断散落在各个页面里
5. **部署到服务器时要配置 fallback 到 `index.html`**，否则刷新子路由会出现 404（这是 SPA 的常见问题）