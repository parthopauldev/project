import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { IoEyeSharp } from 'react-icons/io5';
import { FaEyeSlash } from 'react-icons/fa';
import Loader from './Loader';

const Register = () => {
  let [showPassword,setShowPassword]=useState(false)
  let navigate=useNavigate()
  let [passwordError,setPasswordError]=useState('')
  let{createUser,setUser,updateUser,loader}=use(AuthContext)
  let handleSignup = (e) => {
    e.preventDefault()
    let form = e.target;
    let name = form.name.value;
    let photo = form.photo.value;
    let email = form.email.value;
    let password = form.password.value;
  
  if (password.length < 6) {
    return setPasswordError('Your password will be more than 6 Word');
} else if (!/[A-Z]/.test(password)) {
    
    return setPasswordError('Your password must contain at least one uppercase letter.');
} else if (!/[a-z]/.test(password)) {
   
    return setPasswordError('Your password must contain at least one lowercase letter.');
} else {
  
    setPasswordError(''); 
    
}
    createUser(email, password)
      .then((result) => {
        let user = result.user
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo })
            toast('you are signup in')
            form.reset()
            navigate('/')
          })
          .catch((e) => {
            toast(e.message)
            setUser(user)
          
        })
      })
      .catch(err => {
      toast(err.message)
    })
  }
  if (loader) <Loader></Loader>

    return (
        <div className='text-primary'>

       <div className='h-screen  flex items-center' >
        
    
   
    <div className="card bg-base-100 w-full mx-auto py-5  max-w-sm shrink-0 shadow-2xl">
        <h1 className="text-5xl font-bold text-center">Register now!</h1>
            <div className="card-body">
              <form onSubmit={handleSignup} >

        <fieldset className="fieldset">
{/* name  */}
                  <label className="label text-primary">Name</label>
                  <input type="text " name='name' className="input" placeholder="Name" required />
                 
{/* photo url  */}
                  <label className="label text-primary">Photo URL</label>
          <input type="text " name='photo' className="input" placeholder="Photo URL" required />
{/* email  */}
                  <label className="label text-primary">Email</label>
          <input type="email " name='email' className="input" placeholder="Email" required />
                  {/* password  */}
                  <label className="label text-primary">Password</label>
                  <div className='text-2xl relative'>

                    <input type={showPassword?'text':'password'} name='password' className="input" placeholder="Password" required />
                    <div onClick={()=>setShowPassword(!showPassword)} className='absolute right-6 bottom-2'>
                      {
showPassword?<IoEyeSharp className='text-2xl ' />:<FaEyeSlash className='text-2xl' />

                    
                      }
                   </div>

                  </div>
                  {
                    passwordError && <p className='text-error'>{ passwordError}</p>
                  }
          <div><a className="link link-hover">Forgot password?</a></div>
                        <button type='submit' className="btn btn-neutral bg-primary mt-4">Register</button>
                        
                    </fieldset>
              </form>
                                    <p className="font-semibold text-center py-5">
            Allready  Have An Account ?{' '}
            <Link className="text-secondary text-[17px]" to="/login">
             Login
            </Link>
          </p>
             
      </div>
    </div>
  </div>
        </div>
    );
};

export default Register;