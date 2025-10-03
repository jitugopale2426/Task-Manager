import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const TaskPage = () => {
    const [tasks,setTasks] = useState([]);
    const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    const [editingTask,seteditingTask] = useState(null);

    const token = localStorage.getItem("auth-token");

    //fetch all tasks
    const fetchAllTasks = async()=>{
        try {
            const res = await axios.get('http://localhost:4000/api/task/getAll',{
                headers:{
                    "Content-Type":"application/json",
                    "auth-token":token
                }
            })
            setTasks(res.data.tasks)
        } catch (error) {
            console.error("Error fetching tasks",error)
        }
    }

    useEffect(()=>{
        fetchAllTasks();
    },[])

    //Add Task

    const handleAddTask = async(e)=>{
        e.preventDefault();
        try {
            await axios.post('http://localhost:4000/api/task/create',{title,description},{
                headers:{
                    "Content-Type":"application/json",
                    "auth-token":token
                }
            })
            setTitle("")
            setDescription("")
            fetchAllTasks();
        } catch (error) {
            console.error("Error Creating tasks",error)
        }
    }

    //update task
        const handleUpdateTask = async(e)=>{
        e.preventDefault();
        try {
            await axios.put(`http://localhost:4000/api/task/update/${editingTask.id}`,{title,description},{
                headers:{
                    "Content-Type":"application/json",
                    "auth-token":token
                }
            })
            setTitle("")
            setDescription("")
            seteditingTask(null);
            fetchAllTasks();
        } catch (error) {
            console.error("Error Updating tasks",error)
        }
    }

    //delete task
       const handleDeleteTask = async(id)=>{
        try {
            await axios.delete(`http://localhost:4000/api/task/delete/${id}`,{
                headers:{
                    "Content-Type":"application/json",
                    "auth-token":token
                }
            })
            fetchAllTasks();
        } catch (error) {
            console.error("Error deleting tasks",error)
        }
    }

    const startEditing = (task)=>{
        seteditingTask(task);
        setTitle(task.title);
        setDescription(task.description)
    }


  return (
    <>
      <div className='task'>
         <div className='flex flex-col justify-center items-center p-6'>
            <h1 className='!text-3xl font-bold mb-4'>Task Manager</h1>

            <form onSubmit={editingTask ? handleUpdateTask : handleAddTask} className='border p-4 rounded-lg w-96'>
                <input type='text'
                placeholder='task title'
                className='border w-full p-2 mb-2 rounded'
                value={title}
                onChange={(e)=>setTitle(e.target.value)}/>
                <textarea type='text'
                placeholder='task description'
                className='border w-full p-2 mb-2 rounded'
                value={description}
                onChange={(e)=>setDescription(e.target.value)}/>
                <button type='submit' className='bg-blue-400 text-white p-2 w-full rounded'>{editingTask ?"Update task" :"Add Task"}</button>
            </form>

            <div className='mt-6 w-96'>
                <h2 className='text-xl font-semibold mb-2'>Your tasks</h2>
             {tasks.length === 0 ? (
  <p>No tasks available</p>
) : (
  tasks.map((task) => (
    <div key={task.id} className="border p-3 rounded mb-2 flex justify-between">
      <div>
        <h3 className="font-bold">{task.title}</h3>
        <p>{task.description}</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => startEditing(task)}
          className="bg-yellow-400 px-2 py-1 rounded"
        >
          Edit
        </button>
        <button
          onClick={() => handleDeleteTask(task.id)}
          className="bg-red-500 text-white px-2 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  ))
)}

            </div>
         </div>
      </div>
    </>
  )
}

export default TaskPage
