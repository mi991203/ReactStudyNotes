# 自定义Hook

自定义 Hook 本质上是一个函数，用于把组件中可复用的状态逻辑提取出来。它的名字必须以 `use` 开头，内部可以调用其他 Hook（如 useState、useEffect），从而在不同组件之间共享逻辑。

## 基础写法

1. 函数名以 `use` 开头（React 依靠这个规范识别 Hook）
2. 内部可以调用其他 Hook
3. 返回组件需要使用的状态和方法

## 案例

例如多个组件都需要「记录鼠标位置」的逻辑，可以把它提取成一个自定义 Hook：

```js
import { useState, useEffect } from "react";

function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return position
}
```

在组件中使用：

```js
function App() {
  const { x, y } = useMousePosition()

  return (
    <div>
      鼠标位置：{x}, {y}
    </div>
  );
}
```

## 注意事项

1. 自定义 Hook 是逻辑的复用，而不是状态的复用：每个组件调用同一个自定义 Hook，拿到的是各自独立的状态
2. 只在 React 函数组件或其他自定义 Hook 中调用 Hook，不要在普通函数或条件分支中调用
3. 函数名必须以 `use` 开头，否则 React 无法识别并追踪其中的 Hook