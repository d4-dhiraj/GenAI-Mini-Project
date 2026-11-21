import axios from "axios"

<<<<<<< HEAD

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
    withCredentials: true
})

export async function register({ username, email, password }) {

    try {
        const response = await api.post('/api/auth/register', {
            username, email, password
        })

        return response.data

    } catch (error) {
        console.error(error)
        throw error
    }

}

export async function login({ email, password }) {

    try {

=======
const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
})

export async function register({username, email, password}){
    
    
    try{
        const response = await api.post("/api/auth/register", {
        username, email, password
        })

        return response.data
    }catch(err){
        console.log(err)
    }
}

export async function login({email, password}){
    try{
>>>>>>> genai/main
        const response = await api.post("/api/auth/login", {
            email, password
        })

        return response.data
<<<<<<< HEAD

    } catch (error) {
        console.error(error)
        throw error
    }

}

export async function logout() {
    try {

        const response = await api.get("/api/auth/logout")

        return response.data

    } catch (error) {
        console.error(error)
        throw error
    }
}

export async function getMe() {

    try {

        const response = await api.get("/api/auth/get-me")

        return response.data

    } catch (error) {
        console.error(error)
        throw error
    }

=======
    }catch(err){
        console.log(err);
    }
}

export async function logout(){
    try{
        const response = await api.get("/api/auth/logout")

        return response.data
    }catch(err){
        console.log(err)
    }
}

export async function getMe(){
    try{
        const response = await api.get("/api/auth/get-me")

        return response.data
    }catch(err){
        console.log(err)
    }
>>>>>>> genai/main
}