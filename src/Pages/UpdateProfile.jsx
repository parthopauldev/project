import React, { use } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

const UpdateProfile = () => {
    let { setUser, updateUser } = use(AuthContext)
    let navigate =useNavigate()
    let handleUpdateProfile = (e) => {
        e.preventDefault()
        let form = e.target;
        let name = form.name.value;
        let photo = form.photo.value;
  
        updateUser({ displayName: name, photoURL: photo })
            .then(() => {
                
                
                toast('Profile updated')
                form.reset()
                navigate('/profile')
            })
            .catch((e) => {
                toast(e.message)
              
              
            })
    }
    return (
        <div className='h-screen flex items-center '>
      
    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <h1 className="text-5xl font-bold text-center pt-3">Update Your Profile</h1>
                <div className="card-body">
                    <form  onSubmit={handleUpdateProfile}>

                    <fieldset className="fieldset">
                        {/* Name  */}
          <label className="label">Name</label>
          <input type="text" name='name' className="input" placeholder="Enter Your Name" />
          <label className="label">Photo URL</label>
          <input type="text" name='photo' className="input" placeholder="Photo URL" />
          <div></div>
          <button type='submit'  className="btn btn-neutral mt-4">Update Profile</button>
        </fieldset>
                    </form>
      </div>
    </div>
  </div>

    );
};

export default UpdateProfile;