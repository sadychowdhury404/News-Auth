import React, { useContext } from 'react'
import { Link } from 'react-router'
import { AuthContext } from '../../Provider/AuthProvider'

function Login() {
  const{handleLoginBtn,loading}=useContext(AuthContext)

  const loginBtnHandle=(e)=>{
     e.preventDefault()
    const target=e.target
    const email=target.email.value
    const password=target.password.value
    console.log(email,password)
    handleLoginBtn(email,password)
  }
  return (
 <>
  <div className="py-12 rounded-sm flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600">
      <form onSubmit={(e)=>{loginBtnHandle(e)}}
        
        className="bg-white w-full max-w-sm p-6 rounded-2xl shadow-xl"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login
        </h2>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            required
            placeholder="Enter your email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
            required
            placeholder="Enter your password"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          {loading?(<span className="loading loading-infinity loading-lg"></span>):"Login"}
          
        </button>

        {/* Extra */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Don’t have an account?{" "}
          <Link to={"/register"}>
          <span className="text-indigo-600 cursor-pointer hover:underline">
            Register
          </span>
          </Link>
        </p>
      </form>
    </div>
 </>
  )
}

export default Login