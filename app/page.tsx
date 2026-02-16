"use client";
import { handleBuildComplete } from "next/dist/build/adapter/build-complete";
import { Content } from "next/font/google"
import { ChangeEventHandler, useState } from "react"

const Indexpage = () => {
  const [todos, settodos] = useState('')
  const [todo, settodo] = useState([
    {id: 1, Content: 'Todo1'},
    {id: 2, Content: 'Todo2'},
    {id: 3, Content: 'Todo3'},
  ])

const handletodoFormChange :ChangeEventHandler<HTMLInputElement> = (event) =>{
  settodos(event.target.value)

}
  const addtodo = () =>{
    settodo([{id :todo.length+1,Content: todos }, ...todo  ])
  }
  return(
   <>
   {/* <p>{todo}</p> */}
   <input type="text" onChange={handletodoFormChange} value={todos}/>
   <button onClick={addtodo}>Add Todo</button>
   <ul>
      {todo.map(todo => <li key={todo.id}>{todo.Content}</li>)}
   </ul>
   </>
  )
}
export default Indexpage