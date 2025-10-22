import React, { use, useState } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Signup = () => {
  let [error,setError]=useState('')
  let{createUser,setUser}=use(AuthContext)
  let handleSignup = (e) => {
    e.preventDefault()
    let form = e.target;
    let email = form.email.value;
    let password = form.password.value;
    createUser(email, password)
      .then((result) => {
        let user = result.user
        setUser({user})
        form.reset()
      })
      .catch(err => {
      setError(err.message)
    })
}

    return (
        <div>

       <div className='h-screen  flex items-center' >
        
    
   
    <div className="card bg-base-100 w-full mx-auto py-5  max-w-sm shrink-0 shadow-2xl">
        <h1 className="text-5xl font-bold text-center">Signup now!</h1>
            <div className="card-body">
              <form onSubmit={handleSignup} >

        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email " name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
                        <button type='submit' className="btn btn-neutral mt-4">Login</button>
                        
                    </fieldset>
              </form>
                                    <p className="font-semibold text-center py-5">
            Allready  Have An Account ?
            <Link className="text-secondary" to="/login">
              Login
            </Link>
          </p>
              {
                error&&<p className='text-error'>{error}
                </p>
}
      </div>
    </div>
  </div>
        </div>
    );
};

export default Signup;