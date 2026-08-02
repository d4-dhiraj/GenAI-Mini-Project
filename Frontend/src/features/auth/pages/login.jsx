import React, { useState } from 'react'
import "../auth.form.scss"
import { useNavigate, Link } from "react-router";
import {useAuth} from "../hooks/useAuth";


const login = () => {

  const {loading, handleLogin} = useAuth();
  const navigate = useNavigate();

  
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")


  const handleSubmit = async(e) =>{
    e.preventDefault();
    await handleLogin({email, password});
    navigate("/");
  }
  if(loading){
    return (<main><h1>Loading....</h1></main>)
  }

  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>
        <form action="" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email:-</label>
            <input onChange={(e) =>{setemail(e.target.value)}} type="email" name="email" id="email" placeholder='Enter Your Email Address'/>
          </div>
          <div className="input-group">
            <label htmlFor="password">Password:-</label>
            <input onChange={(e) =>{setpassword(e.target.value)}} type="password" name="password" id="password" placeholder='Enter Your Password' />
          </div>
          <button className='button primary-button'>Login</button>
        </form>

        <p>Don't have an accout?<Link to={"/register"}>Register</Link></p>
      </div>
    </main>
  )
}

export default login