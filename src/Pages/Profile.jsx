import React, { use } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { Link } from 'react-router';
import Loader from './Loader';

const Profile = () => {
    const { user } = use(AuthContext);

    const { 
        displayName, 
        email, 
        photoURL,
    } = user || {}; 

  

    if (!user) {
        return <Loader></Loader>;
    }

    return (
        <div className="flex justify-center items-center min-h-screen p-6 bg-base-200">
            <div className="card w-full max-w-sm bg-base-100 shadow-xl border border-gray-200">
                <div className="px-10 pt-10">
                    <div className="avatar flex justify-center">
                        <div className="w-32 rounded-full ">
                            <img  src={photoURL}  alt='' className='block mx-auto' />
                        </div>
                      
                    </div>
                </div>
                
                <div className="card-body items-center text-primary text-center p-6">
                 
                    <h2 className=" text-3xl text-primary font-bold  mb-2">
                        {displayName}
                    </h2>
                    
                  
                    <p className="text-lg text-gray-500 font-medium">
                        {email}
                    </p>

                  
                    <div className="mt-4 text-sm text-gray-400">
                        <p>UID: {user.uid}</p>
                        <p>Account Created: {new Date(user.metadata.creationTime).toLocaleDateString()}</p>
                    </div>

                 
                    <div className=" mt-6">
                        <Link to='/profile/updateProfile' className="btn btn-secondary border-primary hover:bg-primary hover:text-white text-primary btn-outline">
                          Update profile
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;