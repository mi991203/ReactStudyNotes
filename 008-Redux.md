# Redux

Redux 是一个**集中管理状态**的容器。当多个组件需要读写同一份状态、或者状态逻辑分散在层层组件中不好维护时，可以把状态放到 Redux 中统一管理。

现在官方推荐使用 **Redux Toolkit（RTK）**，它简化了传统 Redux 的样板代码，是实际开发中的标准写法。

## 核心概念

| 概念 | 说明 |
| --- | --- |
| store | 存放全局状态的容器，整个应用只有一个 |
| action | 描述「发生了什么」的普通对象，如 `{ type: "counter/increment", payload: 1 }` |
| reducer | 纯函数，接收旧 state 和 action，返回新 state |
| dispatch | 唯一能触发状态更新的方式，`dispatch(action)` |
| selector | 从 store 中读取状态的函数 |

数据流动方向是单向的：

```
组件 dispatch(action) → reducer 计算新 state → store 更新 → 组件通过 selector 重新渲染
```

**reducer 必须是纯函数**：不能直接修改原 state、不能有副作用（请求、定时器等），需要返回一个全新的 state。

## 安装

```bash
npm install @reduxjs/toolkit react-redux
```

## 快速上手

### 1. 用 createSlice 定义状态和 reducer

```js
// store/counterSlice.js
import { createSlice } from "@reduxjs/toolkit"

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
  },
  reducers: {
    increment(state) {
      // RTK 内部使用 Immer，可以直接"修改"，它会帮你生成新 state
      state.value += 1
    },
    decrement(state) {
      state.value -= 1
    },
    incrementByAmount(state, action) {
      state.value += action.payload
    },
  },
})

// 导出 action creator，组件中通过 dispatch 使用
export const { increment, decrement, incrementByAmount } = counterSlice.actions

// 导出 reducer，交给 configureStore
export default counterSlice.reducer
```

`createSlice` 会根据 `name` 自动生成 action type，例如 `increment` 对应 `"counter/increment"`，不需要手写字符串常量。

### 2. 用 configureStore 创建 store

```js
// store/index.js
import { configureStore } from "@reduxjs/toolkit"
import counterReducer from "./counterSlice"

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    // 以后新增的 slice 继续在这里注册
  },
})
```

### 3. 用 Provider 注入 store

```js
// index.js
import React from "react"
import ReactDOM from "react-dom/client"
import { Provider } from "react-redux"
import { store } from "./store"
import App from "./App"

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(
  <Provider store={store}>
    <App />
  </Provider>
)
```

### 4. 在组件中读写状态

```js
// App.js
import { useSelector, useDispatch } from "react-redux"
import {
  increment,
  decrement,
  incrementByAmount,
} from "./store/counterSlice"

function App() {
  // useSelector 从 store 中取数据，state 的结构与 configureStore 的 reducer 对应
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(decrement())}>-1</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
    </div>
  )
}

export default App
```

## 案例：待办列表

需求：输入内容添加待办、点击切换完成状态、删除待办。

```js
// store/todoSlice.js
import { createSlice } from "@reduxjs/toolkit"

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    list: [],
  },
  reducers: {
    addTodo(state, action) {
      state.list.push({
        id: Date.now(),
        text: action.payload,
        done: false,
      })
    },
    toggleTodo(state, action) {
      const todo = state.list.find((item) => item.id === action.payload)
      if (todo) {
        todo.done = !todo.done
      }
    },
    removeTodo(state, action) {
      state.list = state.list.filter((item) => item.id !== action.payload)
    },
  },
})

export const { addTodo, toggleTodo, removeTodo } = todoSlice.actions
export default todoSlice.reducer
```

在 `configureStore` 中注册：

```js
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todo: todoSlice.reducer,
  },
})
```

组件中使用：

```js
import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { addTodo, toggleTodo, removeTodo } from "./store/todoSlice"

function TodoList() {
  const [text, setText] = useState("")
  const list = useSelector((state) => state.todo.list)
  const dispatch = useDispatch()

  const handleAdd = () => {
    if (!text.trim()) return
    dispatch(addTodo(text.trim()))
    setText("")
  }

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={handleAdd}>添加</button>

      <ul>
        {list.map((item) => (
          <li key={item.id}>
            <span
              onClick={() => dispatch(toggleTodo(item.id))}
              style={{ textDecoration: item.done ? "line-through" : "none" }}
            >
              {item.text}
            </span>
            <button onClick={() => dispatch(removeTodo(item.id))}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList
```

注意：组件里输入的 `text` 属于**局部状态**，用 `useState` 就够了，没必要放进 Redux。只有需要跨组件共享的状态才适合放进 store。

## 异步操作：createAsyncThunk

Reducer 必须是纯函数，所以请求数据这类异步逻辑不能写在 reducer 里。RTK 提供 `createAsyncThunk` 来统一处理异步流程。

```js
// store/userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

// 第一个参数是 action type，第二个参数是 payload creator（返回 Promise）
export const fetchUser = createAsyncThunk("user/fetchUser", async (userId) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
  return res.json()
})

const userSlice = createSlice({
  name: "user",
  initialState: {
    info: null,
    loading: false,
    error: null,
  },
  reducers: {},
  // 处理 createAsyncThunk 自动生成的三个 action
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false
        state.info = action.payload
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  },
})

export default userSlice.reducer
```

组件中：

```js
import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { fetchUser } from "./store/userSlice"

function UserInfo() {
  const { info, loading, error } = useSelector((state) => state.user)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchUser(1))
  }, [dispatch])

  if (loading) return <p>加载中...</p>
  if (error) return <p>出错了：{error}</p>

  return <p>{info?.name}</p>
}
```

## 使用建议

1. **优先用 RTK，不要手写传统 Redux**：传统写法要自己拆分 action type、action creator、switch-case reducer，容易出错且冗长
2. **一个功能一个 slice**：按业务模块拆分，例如 `counterSlice`、`todoSlice`、`userSlice`
3. **局部状态不要进 store**：表单输入、弹窗开关等只在单个组件内使用的状态，用 `useState` 即可
4. **useSelector 返回的数据要尽量小**：只取组件真正需要的字段，避免无关状态变化导致多余渲染
5. **不要直接修改 store 中的状态**：只通过 `dispatch(action)` 修改，尽管 RTK 的 Immer 允许在 reducer 里写"看起来是修改"的代码