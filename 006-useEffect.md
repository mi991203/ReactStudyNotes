# useEffect基础使用

useEffect 是一个 React Hook 函数，用于在组件中执行**副作用**操作，例如请求数据、订阅事件、操作 DOM、设置定时器等。组件渲染本身只负责计算 UI，副作用应当放到 useEffect 中处理。

```js
useEffect(() => {
  // 副作用逻辑
  return () => {
    // 清除副作用（可选）
  }
}, [依赖项])
```

1. 第一个参数是一个回调函数，组件渲染完成后执行
2. 回调函数可以返回一个清理函数，组件卸载或依赖变化时执行
3. 第二个参数是依赖项数组，用于控制副作用的执行时机

## 依赖项的不同写法

```js
// 1. 不传依赖项：每次渲染后都执行
useEffect(() => {
  console.log("每次渲染都会执行")
})

// 2. 传空数组：只在组件挂载时执行一次
useEffect(() => {
  console.log("只在挂载时执行一次")
}, [])

// 3. 传入依赖项：依赖项发生变化时才执行
useEffect(() => {
  console.log("count 变化时执行")
}, [count])
```

## 案例

```js
import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = `点击了 ${count} 次`
  }, [count])

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>{count}</button>
    </div>
  );
}
```

上例中，每次点击按钮修改 count 后，都会触发 useEffect 更新页面标题。

## 清除副作用

当副作用创建了需要回收的资源（如定时器、事件监听、订阅），应在回调中返回一个清理函数。

```js
useEffect(() => {
  const timer = setInterval(() => {
    console.log("定时器执行中")
  }, 1000)

  return () => {
    clearInterval(timer)
  }
}, [])
```