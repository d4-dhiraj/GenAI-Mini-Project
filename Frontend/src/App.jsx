<<<<<<< HEAD
import { RouterProvider } from "react-router"
import { router } from "./app.routes.jsx"
import { AuthProvider } from "./features/auth/auth.context.jsx"
import { InterviewProvider } from "./features/interview/interview.context.jsx"
=======
import { RouterProvider } from "react-router";
import {router} from "./app.routes.jsx";
import { AuthProvider } from "./features/auth/auth.context.jsx";
>>>>>>> genai/main

function App() {

  return (
    <AuthProvider>
<<<<<<< HEAD
      <InterviewProvider>
        <RouterProvider router={router} />
      </InterviewProvider>
=======
      <RouterProvider router={router} />
>>>>>>> genai/main
    </AuthProvider>
  )
}

export default App
