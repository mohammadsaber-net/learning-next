"use client"

import { useEffect, useState } from "react"

export default function Todo() {
    const [todo,setTodo]=useState([])
    const fetchTodo=async()=>{
        const res=await fetch('https://jsonplaceholder.typicode.com/todos')
        const data=await res.json()
        setTodo(data)
    }
    useEffect(()=>{
        fetchTodo()
   
    },[])
  return (
       <div>
        <h1>todo page</h1>
        <div>
          {todo?.map((to,ind)=>{
            return(
                <h1 style={{
                    backgroundColor:"blue",
                    marginTop:"5px"
                }} key={ind}>{to.title}</h1>
            )
          })}
        </div>
    </div>
  )
}

