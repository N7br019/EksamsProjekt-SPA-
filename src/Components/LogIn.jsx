import React, { useState } from 'react'
import "../index.css";
import "./Style/Login.scss";
import User from "../../public/Logos/person.png";
import Password from "../../public/Logos/password.png";
import Email from "../../public/Logos/email.png";
import { useNavigate } from 'react-router-dom';

const LogIn = () => {
  const navigate = useNavigate();

  const validUsername = "admin@example.com";
  const validPassword = "secret123";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (email === validUsername && password === validPassword) {
      localStorage.setItem("isLoggedIn", "true"); // Gem login-status
      navigate("/admin");
    } else {
      setError("Forkert brugernavn eller adgangskode!");
    }
  };

  return (
    <div className='container'>
      <div className='header'>
        <div className='text'>Login</div>
        <div className='underline'></div>
      </div>

      <div className="inputs">
        <div className="input">
          <img src={Email} alt="Email_icon" />
          <input 
            type="email" 
            placeholder='Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input">
          <img src={Password} alt="Password_icon" />
          <input 
            type="password" 
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <div className="error">{error}</div>}

        <div className="submit-container">
          <div className="submit" onClick={handleLogin}>
            Login
          </div>
        </div>
      </div>
    </div>
  )
}

export default LogIn;
