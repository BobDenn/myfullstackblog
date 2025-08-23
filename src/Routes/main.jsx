import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Homepage from "./Homepage.jsx";
import PostListPage from "./PostListPage.jsx";
import Write from "./Write.jsx";
import LoginPage from "./LoginPage.jsx";
import SinglePostPage from "./SinglePostPage.jsx";
import RegisterPage from "./RegisterPage.jsx";
import MainLayout from '../Layouts/MainLayout.jsx';
import { ClerkProvider } from '@clerk/clerk-react';

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error('Missing Publishable Key')
}


const router = createBrowserRouter([
  {
    element:<MainLayout/>,
    children:[
      {
        path: "/",
        element: <Homepage/>,
      },
      {
        path: "/posts",
        element: <PostListPage/>,
      },
      {
        path: "/:slug",
        element: <SinglePostPage/>,
      },
      {
        path: "/write",
        element: <Write/>,
      },
      {
        path: "/login",
        element: <LoginPage/>,
      },
      {
        path: "/register",
        element: <RegisterPage/>,
      },
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <RouterProvider router={router} />
    </ClerkProvider>
  </StrictMode>,
)
