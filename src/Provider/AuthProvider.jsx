
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { app } from "../firebase/firebase.config";
import { createContext, useEffect, useState } from "react";
export let AuthContext = createContext()
const auth = getAuth(app)
import React from 'react';

const AuthProvider = ({children}) => {
    let [user, setUser] = useState(null)
// Signup 
    let createUser = (email,password) => {
    return createUserWithEmailAndPassword(auth,email,password)
    }
    // login 
    let login = (email,password) => {
        return signInWithEmailAndPassword(auth,email,password)
    }
    


    useEffect(() => { }, [])
    
    let authData = {
        user,
        setUser,
        createUser,
        login,
    };
    


    return <AuthContext value={authData}>{children} </AuthContext>
};

export default AuthProvider;






