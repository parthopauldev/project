import React, { use } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import Loader from './Loader';

const ResetPassword = () => {
     let { resetPassword,loader } = use(AuthContext)
    let navigate =useNavigate()
    let handleResetPassword = (e) => {
          e.preventDefault()
        let form = e.target;
        let email = form.email.value;
        resetPassword(email)
            .then(() => {
             toast('Check Your Email')
    
    // ..
  })
  .catch((error) => {
   
      const errorMessage = error.message;
      toast(errorMessage)
  });
  }
  if (loader) return <Loader></Loader>
    return (
        <div className='h-screen flex items-center '>
      
    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <h1 className="text-5xl font-bold text-center pt-3">Reset Your Password</h1>
                <div className="card-body">
                    <form  onSubmit={handleResetPassword}>

                    <fieldset className="fieldset">
                        {/* Name  */}
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Enter Your email" />
          
         
          <button type='submit'  className="btn btn-neutral mt-4">Reset Password</button>
        </fieldset>
                    </form>
      </div>
    </div>
  </div>
    );
};

export default ResetPassword;