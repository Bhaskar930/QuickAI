import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { MenuIcon, X } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import { SignIn, useUser } from '@clerk/clerk-react'

const LayOut = () => {
  const navigate = useNavigate()
  const [sidebar, setSidebar] = useState(false)
  const { isSignedIn, user } = useUser()

  if (!isSignedIn) {
    return (
      <div className="flex items-center justify-center h-screen">
        <SignIn />
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Top Navbar */}
      <nav className="w-full px-8 min-h-14 flex items-center justify-between border-b border-gray-200">
        <img 
          src={assets.logo}
          onClick={() => navigate("/")}
          alt="logo"
          className="cursor-pointer h-10 w-32 sm:w-44"
        />
        {sidebar ? (
          <X
            onClick={() => setSidebar(false)}
            className="w-6 h-6 text-gray-600 sm:hidden cursor-pointer"
          />
        ) : (
          <MenuIcon
            onClick={() => setSidebar(true)}
            className="w-6 h-6 text-gray-600 sm:hidden cursor-pointer"
          />
        )}
      </nav>

      {/* Main Content with Sidebar + Page */}
      <div className="flex flex-1 h-[calc(100vh-56px)]">
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
        <div className="flex-1 bg-[#F4F7FB] p-4 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default LayOut
