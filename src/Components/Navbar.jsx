import React, { useContext, useState } from "react"; // Changed 'use' to 'useContext'
import logo from "../assets/logo.png";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";
import { Link, NavLink } from "react-router";

const Navbar = () => {
    let { user, logout } = useContext(AuthContext); 
    const [isHovering, setIsHovering] = useState(false);

    let handleLogout = () => {
        logout()
            .then(() => {
                toast("You Logged Out Successfully");
            })
            .catch((error) => {
                toast(error.message);
            });
    };
    
    let links = (
        <div className="space-x-3 flex flex-col sm:flex-row text-xl font-semibold">
            <NavLink to="/" className=' hover:bg-primary hover:text-white text-primary rounded-xl py-2 px-3'>Home</NavLink>
            <NavLink to="/service" className='text-primary hover:bg-primary hover:text-white rounded-xl py-2 px-3'>Services</NavLink>
            <NavLink to="/Profile" className='text-primary hover:bg-primary hover:text-white rounded-xl py-2 px-3'>
                My Profile
            </NavLink>
        </div>
    );
    
    return (
        <div>
            <div className="navbar ">
                <div className="navbar-start ">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />
                            </svg>
                        </div>
                        <ul
                            tabIndex={0} // Changed -1 to 0 for accessibility and dropdown function
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow" // Changed z-1 to z-[1] for Tailwind compatibility
                        >
                            {links}
                        </ul>
                    </div>
                    <Link to='/' className="flex justify-center left-2 items-center">
                        <img className="h-18 w-19" src={logo} alt="" />
                        
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">{links}</ul>
                </div>
                
               
                <div className="navbar-end">
                    {user ? (
                        <div className="flex gap-2 items-center">
                           
                            <div
                                className=" relative inline-block" 
                                onMouseEnter={() => setIsHovering(true)}
                                onMouseLeave={() => setIsHovering(false)}
                            >
                                <img
                                    className="w-10 h-10 rounded-full cursor-pointer" 
                                    src={user.photoURL || 'default-avatar-url'}
                                    alt=''
                                />

                                {isHovering && (
                                   <div 
  className="absolute z-50 p-4 rounded-lg shadow-2xl bg-gray-800 text-white
             min-w-[200px] border border-gray-700
            top-14 left-[-70px] 
           "
>
    <p className="text-sm font-semibold mb-1 border-b border-gray-600 pb-1">
        Name: {user.displayName || "N/A"}
    </p>
    <p className="text-sm">
        Email: {user.email || "N/A"}
    </p>
</div>
                                   
                                )}
                            </div>

                            <Link onClick={handleLogout} className=" btn text-xl hover:bg-primary text-primary hover:text-white btn-sm sm:btn-md">
                                Logout
                            </Link>
                        </div>
                    ) : (
                        <div className="space-x-3">
                            <Link to="/login" className="btn text-xl hover:bg-primary text-primary hover:text-white">
                                Login
                            </Link>
                            <Link to="/register" className="btn text-xl hover:bg-primary text-primary hover:text-white">
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;