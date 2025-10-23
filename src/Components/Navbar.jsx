import React, { use } from "react";
import { Link, NavLink } from "react-router";
import logo from "../assets/logo.png";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Navbar = () => {
  let { user, logout } = use(AuthContext);
  let handleLogout = () => {
    logout()
      .then(() => {
        toast('You Logged Out Seccessfully')
      })
      .catch((error) => {
        toast(error.message)
      });
  };
  let links = (
    <div className="space-x-3">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/service">Services</NavLink>
      <NavLink
        to="/Profile
"
      >
        My Profile
      </NavLink>
      x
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
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <div className="flex justify-center items-center">
            <img className="h-14 w-14" src={logo} alt="" />
            <Link className="btn btn-ghost text-xl">Pet Care</Link>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          {user? <Link onClick={handleLogout} className="btn">
            Logout
          </Link>: <Link to="/login" className="btn">
            Login
          </Link>}
         
         
        </div>
      </div>
    </div>
  );
};

export default Navbar;
