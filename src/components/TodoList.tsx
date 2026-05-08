import { useEffect, useState } from 'react'
// 导入状态仓库
import { useTodoStore } from '../store/todoStore'

export default function TodoList() {
  // 组件内只拿需要的状态和方法
  const todos = useTodoStore((state) => state.todos)
  const addTodo = useTodoStore((state) => state.addTodo)
  const toggleTodo = useTodoStore((state) => state.toggleTodo)
  const deleteTodo = useTodoStore((state) => state.deleteTodo)

  // 组件自己的本地状态（输入框）
  const [text, setText] = useState('')

  // 提交新增
  const handleAdd = () => {
    if (!text.trim()) return
    addTodo(text)
    setText('')
  }

// 节流函数--每delay毫秒执行一次
function throttle(fn,delay){
    let timer=null
    return ()=>{
        if(!timer){
            timer=setTimeout(() => {
                fn()
                timer=null
            }, delay);
        }
    }
}
// 防抖函数--最后delay毫秒内没有触发，执行一次
function debounce(fn,delay){
    let timer=null
    return ()=>{
        clearTimeout(timer)
        timer=setTimeout(() => {
            fn()
        }, delay);
    }
}

const handleScroll=throttle(()=>{
    console.log('滚动了-节流')
},500)
const handleScrollDebounce=debounce(()=>{
    console.log('滚动了-防抖')
},500)

// 监听滚动事件
 useEffect(() => {
    const el = document.getElementById('scrollBox')
    if (el) {
        el.addEventListener('scroll', handleScroll)
        el.addEventListener('scroll', handleScrollDebounce)
    }
    return () => {
        el?.removeEventListener('scroll', handleScroll)
        el?.removeEventListener('scroll', handleScrollDebounce)
    }
    
  }, [handleScroll])

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto' }}>
      <h2>✅ Zustand Todo 练手</h2>

      {/* 输入框区域 */}
      <div style={{ marginBottom: '1rem'}}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="输入待办..."
          style={{ padding: '8px', width: '70%' }}
        />
        <button onClick={handleAdd} style={{ padding: '8px 16px', marginLeft: '8px' }}>
          添加
        </button>
        {/* 待办列表 */}
        <div id="scrollBox" style={{ height:600, overflowY:'auto' }}>
            {todos.length === 0 ? (
            <p>暂无待办，添加一个吧～</p>
            ) : (
            todos.map((todo) => (
                <div
                key={todo.id}
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px',
                    borderBottom: '1px solid #eee',
                }}
                >
                    <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    />
                <span
                    style={{
                    cursor: 'pointer',
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    }}
                >
                    {todo.text}
                </span>
                
                <button onClick={() => deleteTodo(todo.id)}>删除</button>
                </div>
            ))
            )}
        </div>
      </div>
    </div>
  )
}