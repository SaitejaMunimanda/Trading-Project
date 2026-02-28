import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, fetchProfile } from "../services/api";

import "../styles/Login.css";


export default function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    
    username: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);


  const [error, setError] = useState("");

  function handleChange(e){
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e){
    e.preventDefault();
    setError("");

    try {
      const res = await loginUser(formData);

      // ApiResponse {status,message,data}
      if(res.status){

        // 🔥 ALWAYS GET LATEST USER FROM DB
        const profile = await fetchProfile(formData.username);

        // save real DB user (contains balance)
        localStorage.setItem("authUser", JSON.stringify(profile.data));

        // notify whole app (navbar + dashboard refresh)
        window.dispatchEvent(new Event("auth"));

        navigate("/");
      }
      else{
        setError(res.message || "Invalid username or password");
      }

    } catch(err){
      setError("Server error. Check backend running.");
    }
  }

  return (
  <div className="login-page">

    {/* LEFT SIDE IMAGE */}
    <div className="login-left">
      <div className="overlay">
        <h1>MRU Trading Platform</h1>
        <p>Trade smarter. Track faster. Invest better.</p>
      </div>
    </div>

    {/* RIGHT SIDE FORM */}
    <div className="login-right">
      <div className="login-card">

        <h2>Sign In</h2>

        <form onSubmit={handleSubmit} className="login-form">

          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group password-group">
  <label>Password</label>

  <div className="password-wrapper">
    <input
      type={showPassword ? "text" : "password"}
      name="password"
      placeholder="Enter password"
      value={formData.password}
      onChange={handleChange}
      required
    />

    <span
      className="toggle-password"
      onClick={() => setShowPassword(!showPassword)}
    >
      {showPassword ? "🙈" : "👁"}
    </span>
  </div>
</div>


          <button type="submit" className="login-btn">Login</button>

        </form>

        {error && <p className="error">{error}</p>}

        <p className="register-text">
          Not registered?
          <span onClick={() => navigate("/register")}> Create account</span>
        </p>

      </div>
    </div>

  </div>
);

}