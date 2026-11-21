import React,{useState} from 'react'
import {useNavigate, Link} from "react-router";
import { useAuth } from '../hooks/useAuth';


const register = () => {

  const navigate = useNavigate();
  const [username, setusername] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")

  const{loading, handleRegister} = useAuth();

  const handleSubmit = async(e) => {
    e.preventDefault();
    await handleRegister(username,email,password);
    navigate("/");
  }
  if(loading){
    return <main>
      <h1>Loading.....</h1>
    </main>
  }
  return (
    <main>
      <div className="form-container">
        <h1>Register</h1>
        <form action="" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username:-</label>
            <input onChange={(e) => {setusername(e.target.value)}} type="text" name="username" id="username" placeholder='Enter a username' />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email:-</label>
            <input onChange={(e) => {setemail(e.target.value)}} type="email" name="email" id="email" placeholder='Enter Your Email Address' />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password:-</label>
            <input onChange={(e) => {setpassword(e.target.value)}} type="password" name="password" id="password" placeholder='Enter Your Password' />
          </div>
          <button className='button primary-button'>Register</button>
        </form>

        <p>Already have an accout?<Link to={"/login"}>Login</Link></p>
      </div>
    </main>
  )
}

export default register