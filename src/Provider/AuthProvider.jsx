
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile, } from "firebase/auth";
import { app } from "../firebase/firebase.config";
import { createContext, useEffect, useState } from "react";
export let AuthContext = createContext()
const auth = getAuth(app)
import React from 'react';

const AuthProvider = ({children}) => {
    let [user, setUser] = useState(null)
    console.log(user);
    
// Signup 
    let createUser = (email,password) => {
    return createUserWithEmailAndPassword(auth,email,password)
    }
    // login 
    let login = (email,password) => {
        return signInWithEmailAndPassword(auth,email,password)
    }
    // logout 
    let logout = () => {
        return signOut(auth)
    }
    // update profile 
    let updateUser = (updateData) => {
        return updateProfile(auth.currentUser,updateData)
    }
    

// observer 
    useEffect(() => {
        let unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => {
            unSubscribe();
        }
     }, [])
    
    let authData = {
        user,
        setUser,
        createUser,
        login,
        logout,
        updateUser
    };
    


    return <AuthContext value={authData}>{children} </AuthContext>
};

export default AuthProvider;






