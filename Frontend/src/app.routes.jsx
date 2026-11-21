import { createBrowserRouter } from "react-router";
<<<<<<< HEAD
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";
=======
import Login from "./features/auth/pages/login";
import Register from "./features/auth/pages/register";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home";
>>>>>>> genai/main


export const router = createBrowserRouter([
    {
        path: "/login",
<<<<<<< HEAD
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/",
        element: <Protected><Home /></Protected>
    },
    {
        path:"/interview/:interviewId",
        element: <Protected><Interview /></Protected>
=======
        element: <Login/>
    },
    {
        path: "/register",
        element: <Register/>
    },
    {
        path:"/",
        element: <Protected><Home/></Protected>
>>>>>>> genai/main
    }
])