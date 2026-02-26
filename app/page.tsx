"use client"
import { type ChangeEventHandler, useState, useEffect } from 'react'

interface DataItem {
  id: number
}
const useFetch = <T extends DataItem>(url: string) => {
  const [data, setData] = useState<T[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(url)
        const jsonData = await res.json()
        setData(jsonData)
      } catch (error) {
        console.error("Fetch error:", error)
      }};
    fetchData();
  }, [url]);

  return { data, setData }; 
}

interface TodoFormProps {
  addTodo: (todo: string) => void
}

const TodoForm = ({ addTodo }: TodoFormProps) => {
  const [todo, setTodo] = useState('')
  
  const handleTodoFormChanged: ChangeEventHandler<HTMLInputElement> = (event) => {
    setTodo(event.target.value)
  }

  const handleAddTodo = () => {
    if (todo.trim()) {
      addTodo(todo)
      setTodo('')
    }
  }
  return (
    <>
      <input type="text" onChange={handleTodoFormChanged} value={todo} />
      <button onClick={handleAddTodo}>Add Todo</button>
    </>
  )
}

interface Todo {
  id: number;
  title: string;
}

interface TodoListProps {
  todos: Todo[]
}

const TodoList = ({ todos }: TodoListProps) => {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  )
}


const IndexPage = () => {
  const [isCheck, setIsCheck] = useState(false)
  
  const url = "https://jsonplaceholder.typicode.com/todos";
  const { data: todos, setData: setTodos } = useFetch<Todo>(url);

  const addTodo = (todoText: string) => {
    const newTodo: Todo = { id: Date.now(), title: todoText }
    setTodos([newTodo, ...todos])
  }

  const handleIsCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsCheck(event.target.checked)
  }

  return (
    <>
      <TodoForm addTodo={addTodo}></TodoForm>
      <br /><br />
      <TodoList todos={todos}></TodoList>
      { isCheck && <div>Checked</div>}
      <input type="checkbox" name="" id="" onChange={handleIsCheck}/>
    </>
  )
}

export default IndexPage