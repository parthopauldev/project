import React, { use, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import Loader from './Loader';

const UpdateProfile = () => {
    const [isUpdating, setIsUpdating] = useState(false);
    let { updateUser,loader } = use(AuthContext)
    let navigate =useNavigate()
    let handleUpdateProfile = (e) => {
        setIsUpdating(true);
        e.preventDefault()
        let form = e.target;
        let name = form.name.value;
        let photo = form.photo.value;
  
        updateUser({ displayName: name, photoURL: photo })
            .then(() => {
                setIsUpdating(false);
                
                toast('Profile updated')
                form.reset()
                navigate('/profile')
            })
            .catch((e) => {
                toast(e.message)
              setIsUpdating(false);
              
            })
    }

    if (loader) return <Loader></Loader>
    return (
        <div className='h-screen flex text-primary items-center '>
      
    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
      <h1 className="text-5xl font-bold text-center pt-3 text-primary">Update Your Profile</h1>
                <div className="card-body">
                    <form  onSubmit={handleUpdateProfile}>

                    <fieldset className="fieldset">
                        {/* Name  */}
          <label className="label text-primary">Name</label>
          <input type="text"  name='name' className="input text-primary" placeholder="Enter Your Name" required />
          <label className="label text-primary">Photo URL</label>
          <input type="text" name='photo' className="input text-primary" placeholder="Photo URL" required />
          <div></div>
          <button type='submit'  className="btn btn-neutral mt-4 bg-primary">{isUpdating ? (
                                    <>
                                        <span className="loading loading-spinner bg-primary "></span> 
                                        Updating...
                                    </>
                                ) : (
                                    'Update Profile'
                                )}</button>
        </fieldset>
                    </form>
      </div>
    </div>
  </div>

    );
};

export default UpdateProfile;