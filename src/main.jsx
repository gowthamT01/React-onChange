import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Home from './Home.jsx'
import Login from './Login.jsx'
import About from './About.jsx'
import NotFound from './NotFound.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement:<NotFound/>//print the error
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path:'/about',
    element:<About/>
  }
 
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    
  </StrictMode>
)
