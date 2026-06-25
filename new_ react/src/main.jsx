import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './components/Home'
import Course from './components/Course'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: "/",
    element: <h1>Home Page</h1>
  },
  {
    path: "/about",
    element: <h1>About Page</h1>
  }
]);

 const root = ReactDOM.createRoot(document.getElementById('root'));
 root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
