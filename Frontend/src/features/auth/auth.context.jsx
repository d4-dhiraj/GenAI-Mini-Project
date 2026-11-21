<<<<<<< HEAD
import { useState } from "react";
import { AuthContext } from "./auth.context.js"


export const AuthProvider = ({ children }) => { 

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    


    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading}} >
=======
import { createContext, useState, useEffect} from "react";
import { getMe } from "./services/auth.api";


export const AuthContext = createContext()

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getAndSetUser = async () => {
            try {
                const data = await getMe();
                setUser(data.user);
            } catch (err) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        getAndSetUser();
    }, []);
    return  (
        <AuthContext.Provider value={{user, setUser, loading, setLoading}} >
>>>>>>> genai/main
            {children}
        </AuthContext.Provider>
    )

<<<<<<< HEAD
    
=======
>>>>>>> genai/main
}