import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate = useNavigate();
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [response,setResponse] = useState(null)

    const handleLogin = async(e) =>{
        e.preventDefault();

        try {
            const res = await axios.post('http://localhost:4000/api/auth/login',{
                email,password
            },{
                headers:{
                    "Content-Type":"application/json"
                }
            })

            const data = res.data;
         
            setResponse(data.message);
            console.log(data.message)
            const token= data.token;
            localStorage.setItem("auth-token",token)
            navigate('/task')
        } catch (error) {
            console.error("Login failed",error)
        }
    }
  return (
    <>
      <div className='login'>
        <div className='flex flex-col justify-center items-center h-dvh'>
            <div className='border-2 p-4 rounded-2xl'>
                <h1 className='font-bold !text-4xl'>Login Page</h1>
                <div className='mt-3'>
                    <form onSubmit={handleLogin}>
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
                        <p>Go to Register ?<Link to='/'>Register</Link></p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </>
  )
}

export default Login
