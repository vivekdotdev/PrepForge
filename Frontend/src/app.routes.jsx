import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/protected.jsx";
import Home from "./features/interview/pages/Home.jsx";
import Interview from "./features/interview/pages/Interview.jsx";


import Demo from "./features/demo/Demo.jsx";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/demo",
        element: <Demo />
    },
    {
        path: "/register",
        element: <Register /> 
    },
    {
        path: "/",
        element: <Protected> <Home/> </Protected>
    },
    {
        path: "/interview/:interviewId",
        element: <Protected> <Interview/>  </Protected>
    }
])

export default router;