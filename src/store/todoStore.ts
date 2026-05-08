// import { create } from 'zustand'

// // 定义待办项类型
// interface Todo {
//   id: number
//   text: string
//   completed: boolean
// }

// // 定义仓库类型
// interface TodoStore {
//   todos: Todo[]            // 状态
//   addTodo: (text: string) => void  // 新增
//   toggleTodo: (id: number) => void // 切换完成
//   deleteTodo: (id: number) => void // 删除
// }

// // 创建 Zustand 仓库
// export const useTodoStore = create<TodoStore>((set) => ({
//   // 初始状态
//   todos: [],

//   // 新增待办
//   addTodo: (text) =>
//     set((state) => ({
//       todos: [...state.todos, { id: Date.now(), text, completed: false }],
//     })),

//   // 切换完成/未完成
//   toggleTodo: (id) =>
//     set((state) => ({
//       todos: state.todos.map((todo) =>
//         todo.id === id ? { ...todo, completed: !todo.completed } : todo
//       ),
//     })),

//   // 删除待办
//   deleteTodo: (id) =>
//     set((state) => ({
//       todos: state.todos.filter((todo) => todo.id !== id),
//     })),
// }))

import {create} from 'zustand'

interface Todo{
    id:number
    text:string
    completed:boolean
}
interface TodoStore{
    todos:Todo[]
    addTodo:(text:string)=>void
    deleteTodo:(id:number)=>void
    // 切换完成状态
    toggleTodo:(id:number)=>void 
}

export const useTodoStore = create<TodoStore>((set) => ({
  // 初始状态
  todos: [],
  // 新增待办
  addTodo:(text)=>{
    set((state)=>({
        todos:[...state.todos,{id:Date.now(),text,completed:false}]
    }))
  },
  // 删除待办
  deleteTodo:(id)=>{
    set((state)=>({
        todos:state.todos.filter((todo)=>todo.id!==id)
    }))
  },

// 切换完成状态
toggleTodo:(id)=>{
   set((state)=>({
        todos:state.todos.map((todo)=>todo.id===id?{
            ...todo,
            completed:!todo.completed
        }:todo)
   }))
}
}))
