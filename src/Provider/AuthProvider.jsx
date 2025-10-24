
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile, } from "firebase/auth";
import { app } from "../firebase/firebase.config";
import { createContext, useEffect, useState } from "react";
export let AuthContext = createContext()
const auth = getAuth(app)
import React from 'react';
const provider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {
    let [user, setUser] = useState(null)
    let [loader, setLoader] = useState(true)
    console.log(user);
    
// Signup 
    let createUser = (email, password) => {
         setLoader(true);
    return createUserWithEmailAndPassword(auth,email,password)
    }
    // login 
    let login = (email, password) => {
          setLoader(true);
        return signInWithEmailAndPassword(auth,email,password)
    }
    // logout 
    let logout = () => {
          setLoader(true);
        return signOut(auth)
    }
    // update profile 
    let updateUser = (updateData) => {
          setLoader(true);
        return updateProfile(auth.currentUser,updateData)
    }
    
    // loginin with google 
    let loginWithGoogle = () => {
        return signInWithPopup(auth, provider)
    }
    // Forgot Password function
    const resetPassword = (email) => {
          setLoader(true);
       return sendPasswordResetEmail(auth, email);
    }
// observer 
    useEffect(() => {
        let unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
              setLoader(false);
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
        updateUser,
        loginWithGoogle,
        resetPassword,
        loader,
       
    };
    


    return <AuthContext value={authData}>{children} </AuthContext>
};

export default AuthProvider;






