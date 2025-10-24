import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';
import Loader from './../Pages/Loader';

const PrivateRoute = ({ children }) => {
    let { user,loader } = use(AuthContext);
    let location = useLocation()
    if (loader) {
        return <Loader></Loader>;
    }
    
    if (user&&user.email) {
        return children
    }
    return <Navigate state={location.pathname} to={'/login'}></Navigate>
};

export default PrivateRoute;