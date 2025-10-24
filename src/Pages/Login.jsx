import React, { use, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { IoEyeSharp } from 'react-icons/io5';
import { FaEyeSlash } from 'react-icons/fa';

const Login = () => {
  let [showPassword,setShowPassword]=useState(false)
  let { login,loginWithGoogle} = use(AuthContext);
  let navigate=useNavigate()
  let location = useLocation()
  let handleLogin = (e) => {
    e.preventDefault()
    let form = e.target;
    let email = form.email.value;
    let password = form.password.value;
    console.log(email, password);
    login(email, password)
      .then((result) => {
        let user = result.user;
        toast('You are logged in')
             navigate(`${location.state?location.state:'/'}`)
                
      })

      .catch(err => {
       toast(err.message)
            
      })
  } 
  let handleLoginWithGoogle = () => {
   
    loginWithGoogle()
      .then(result => {
         toast('You are logged in')
             navigate(`${location.state?location.state:'/'}`)
      })
      .catch(err => {
     toast(err.message)
    })
  }
    return (
        <div className='h-screen  flex items-center' >
        
    
   
    <div className="card bg-base-100 w-full mx-auto py-5  max-w-sm shrink-0 shadow-2xl">
        <h1 className="text-5xl font-bold text-center">Login now!</h1>
          <div className="card-body">
            <form onSubmit={handleLogin}>

        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          {/* <label className="label">Password</label>
                <input type="password" name='password' className="input" placeholder="Password" /> */}
                 <div className='text-2xl relative'>
                
                                    <input type={showPassword?'text':'password'} name='password' className="input" placeholder="Password" required />
                                    <div onClick={()=>setShowPassword(!showPassword)} className='absolute right-6 bottom-2'>
                                      {
                showPassword?<IoEyeSharp className='text-2xl ' />:<FaEyeSlash className='text-2xl' />
                
                                    
                                      }
                                   </div>
                
                                  </div>
          <div><Link to='/login/resetPassword' className="link link-hover">Forgot password?</Link></div>
                        <button type='submit' className="btn btn-neutral mt-4">Login</button>
                        
                    </fieldset>
            </form>
            <button onClick={handleLoginWithGoogle} className="btn btn-outline btn-primary">Login With Google</button>

                                        <p className='font-semibold text-center pt-5'>Dont’t Have An Account ?{"  "}  <Link className='text-secondary' to='/signup'>Signup</Link> </p>

      </div>
    </div>
  </div>

    );
};

export default Login;