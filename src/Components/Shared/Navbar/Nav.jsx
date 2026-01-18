import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router'
import { AuthContext } from '../../../Provider/AuthProvider'

function Nav() {
  const{user,LogOut}=useContext(AuthContext)
  return (
    <>
    <div className="navbar bg-base-100 shadow-sm flex flex-col md:flex-row space-y-4 md:space-y-0 justify-between">

  <div className='space-x-4'>
    <NavLink
  to="/"
  className={({ isActive, isPending }) =>
    isPending ? "pending" : isActive ? "active bg-gray-600 text-white text-center px-4 py-2 rounded-sm" : "btn btn-outline"
  }
>
  Home
</NavLink>
    <NavLink
  to="/about"
  className={({ isActive, isPending }) =>
    isPending ? "pending" : isActive ? "active bg-gray-600 text-white text-center px-4 py-2 rounded-sm" : "btn btn-outline"
  }
>
  About
</NavLink>
    <NavLink
  to="/career"
  className={({ isActive, isPending }) =>
    isPending ? "pending" : isActive ? "active bg-gray-600 text-white text-center px-4 py-2 rounded-sm" : "btn btn-outline"
  }
>
  Career
</NavLink>
    
  </div>
  <div className="">
  
    <div className="flex items-center gap-2 mb-4 md:mb-0">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          {user?(<img
            alt="Tailwind CSS Navbar component"
            src={user?.photoURL} />):(<img
              alt="Tailwind CSS Navbar component"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx-NP_Wn_xnnzlQYXWRJorxpkeyQtkKf957g&s" />)}
          
        </div>
      </div>
              <p>{user?.displayName}</p>
        {user?(<button onClick={()=>LogOut()} className='btn btn-warning bg-base-300 rounded-box z-1  w-30 p-2 shadow'>Log out</button>):(

       <NavLink
  to="/login"
  className={({ isActive, isPending }) =>
    isPending ? "pending" : isActive ? "active btn btn-warning rounded-box z-1  w-30 p-2 shadow" : "btn btn-outline"
  }
>
  Login
</NavLink>
        )}
      {/* <ul
        tabIndex="-1"
        className="">
        
        <li className=' '><a>Login</a></li>
      </ul> */}
    </div>
  </div>
</div>
    </>
  )
}

export default Nav