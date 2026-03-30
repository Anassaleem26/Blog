import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from './Components/layout/Layout'
import { Hero } from './Components/blog'
import AddPost from './Page/AddPost'
import Login from './Page/Login'
import Signup from './Page/signup'
import Authantication  from './Components/auth/Authantication'
import Home from './Page/Home'
import AllPost from './Page/AllPost'
import EditPost from './Page/EditPost'
import Post from './Page/Post'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/add-post',
        element: (
          <Authantication authantication>
            {" "}
            <AddPost />
          </Authantication>
        )
      },
      {
        path: '/all-post',
        element: (
          <Authantication authantication>
            {" "}
            <AllPost />
          </Authantication>
        )
      },
      {
        path: '/Login',
        element: (
          <Authantication authantication={false}>
            <Login />
          </Authantication>
        )
      },
      {
        path: '/Signup',
        element: (
          <Authantication authantication={false}>
            <Signup />
          </Authantication>
        )
      },
      {
        path: '/edit-post/:slug',
        element: (
          <Authantication authantication>
            {" "}
            <EditPost />
          </Authantication>
        )
      },
      {
        path: '/post/:slug',
        element: <Post />
      },

    ]

  }
])

export default router