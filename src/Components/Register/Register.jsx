import React, { useContext } from 'react'
import { Link } from 'react-router'
import { AuthContext } from '../../Provider/AuthProvider'
import { sendEmailVerification, updateProfile } from 'firebase/auth'

const Register = () => {
  const{handleRegisterBtn,loading}=useContext(AuthContext)
  const handleRegister=(e)=>{
    e.preventDefault()
    const target=e.target
    const name=target.name.value
    const image=target.image.value
    const email=target.email.value
    const password=target.password.value
    console.log(name,image,email,password)
    handleRegisterBtn(email,password)
    .then((res)=>{
      console.log(res,'find user')
      updateProfile(res.user,{displayName:name,photoURL:image})
      .then((res)=>console.log(res))

      sendEmailVerification(res.user)
      .then((res)=>console.log(res))
    })

  }
  return (
    <div className="py-10 flex items-center rounded-sm justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
      <form
        onSubmit={(e)=>{handleRegister(e)}}
        className="bg-white w-full max-w-sm p-6 rounded-2xl shadow-xl"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Register
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        {/* image */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Image
          </label>
          <input
            type="text"
            name="image"
            placeholder="Enter your Image"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          {loading?(<span className="loading loading-infinity loading-lg"></span>):"Register"}
          
        </button>

        <p className="text-sm text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <Link to={'/login'}>
          <span className="text-indigo-600 font-semibold cursor-pointer hover:underline">
            Login
          </span>
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Register