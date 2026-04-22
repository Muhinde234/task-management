import React from 'react'
import Home from './pages/home'
import Login from './pages/login.jsx'
import Register from './pages/register.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'



const router = createBrowserRouter([

  { path: "/", element: <Login /> },
  { path: "/register", element: <Register /> },
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App
