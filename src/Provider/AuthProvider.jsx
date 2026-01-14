import React, { createContext, useEffect, useState } from 'react'
import app from '../Firebase/firebase.config'
import { createUserWithEmailAndPassword, getAuth, GithubAuthProvider, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
export const AuthContext=createContext()

function AuthProvider({children}) {

const[user,setUser]=useState()
const[loading,setLoading]=useState(false)
const auth=getAuth(app)
const googleProvider=new GoogleAuthProvider()
const githubProvider=new GithubAuthProvider()

const handleGoogleLogIn=()=>{
    return signInWithPopup(auth,googleProvider)
}

const handleGithub=()=>{
    return signInWithPopup(auth,githubProvider)
}

const handleRegisterBtn=(email,password)=>{
    setLoading(true)
    return createUserWithEmailAndPassword(auth,email,password)
}

const handleLoginBtn=(email,password)=>{
    setLoading(true)
    return signInWithEmailAndPassword(auth,email,password)
}

const LogOut=()=>{
    return signOut(auth)
}

useEffect(()=>{
 const unsubscribe=   onAuthStateChanged(auth,(currentUser)=>{
        setUser(currentUser)
        setLoading(false)
    })
    return()=>unsubscribe()
},[])






    const authInfo={
handleGoogleLogIn,
user,
LogOut,
handleRegisterBtn,
loading,
handleLoginBtn,
handleGithub

    }
  return (
   <>
   <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
   </>
  )
}

export default AuthProvider