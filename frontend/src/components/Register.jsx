import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const Register = () => {
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [response,setResponse] = useState(null)

    const handleRegister = async(e) =>{
        e.preventDefault();

        try {
            const res = await axios.post('http://localhost:4000/api/auth/register',{
                name,email,password
            },{
                headers:{
                    "Content-Type":"application/json"
                }
            })

            const data = res.data;

            setResponse(data.message);
            console.log(data.message)
        } catch (error) {
            console.error("Registration failed",error)
        }
    }
  return (
    <>
      <div className='register'>
        <div className='flex flex-col justify-center items-center h-dvh'>
            <div className='border-2 p-4 rounded-2xl'>
                <h1 className='font-bold !text-4xl'>Register Page</h1>
                <div className='mt-3'>
                    <form onSubmit={handleRegister}>
                        <div className='flex flex-col mb-2'>
                            <label htmlFor='name'>Name</label>
                            <input type='text'
                            value={name}
                            onChange={(e)=>setName(e.target.value)}
                            className='border border-gray-500 rounded-md' name='name' id='name' placeholder='Enter your name'/>
                        </div>
                        <div className='flex flex-col mb-2'>
                            <label htmlFor='email'>Email</label>
                            <input type='email'
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                            className='border border-gray-500 rounded-md' name='email' id='email' placeholder='Enter your email'/>
                        </div>
                        <div className='flex flex-col mb-2'>
                            <label htmlFor='password'>Password</label>
                            <input type='password'
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            className='border border-gray-500 rounded-md' name='password' id='password' placeholder='Enter your password'/>
                        </div>
                        <button type='submit' className='border border-2 w-full rounded-md mt-2'>Submit</button>
                    </form>
                    <div className='text-center'>
                        <p>Already Registered ?<Link to='/login'>Login</Link></p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </>
  )
}

export default Register
