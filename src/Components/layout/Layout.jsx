

import React from "react"
import { useState, useEffect } from "react"
import { useDispatch } from "react-redux"
import { login, logout } from "../../store/authSlice"
import authservice from "../../Appwrite/auth-service"
import { Navbar, Footer } from "../../Components/blog/index"
import { Outlet } from "react-router-dom"
// import { Outlet } from "react-router-dom"


  function Layout() {

    const [loading, setLoading] = useState(true)
    const dispatch = useDispatch()

    useEffect(() => {
      authservice.getCurrentUser().then((userData) => {
        if (userData) {
          dispatch(login(userData))
        } else {
          dispatch(logout())
        }
      })
        .finally(() => setLoading(false))
    }, [])

    return !loading ? (
      <div className='min-h-screen flex flex-Wrap content-between '>
        <div className='w-full block'>
          <Navbar />
          <main>
          <Outlet/>
          </main>
          <Footer />
        </div>
      </div>
    ) : null

  }

export default Layout

