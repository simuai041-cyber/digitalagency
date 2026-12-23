
import React, { useState } from "react";
import "./admin.css";
import { useAuth } from "../AuthProvider";
import { Link } from "react-router-dom";

export default function Admin() {

  const [formdata, setFormdata]=useState({
        username:"",
        password:""
    })

    const handleChange=(e)=>{
        setFormdata({
            ...formdata,
            [e.target.name]:e.target.value
        })
    }

    const auth=useAuth()

    const handleSubmit=async(e)=>{
        e.preventDefault()
        console.log(formdata)
        auth.loginAction(formdata)
        return;

        
    }

  return (
    <div className="main-container">

      {/* Left Section */}
      <div className="left-section">

        <div className="security-icon">
          <i className="bi bi-shield-lock"></i>
        </div>

        <h1>
          Secure Login <span>Portal</span>
        </h1>

        <p>
          Access your account securely
          <br />
          with the right credentials.
        </p>

        <div className="features">

          <div className="feature">
            <i className="bi bi-shield-check"></i>
            <span>Safe &amp;<br />Secure</span>
          </div>

          <div className="feature">
            <i className="bi bi-lightning-charge-fill"></i>
            <span>Fast<br />Access</span>
          </div>

          <div className="feature">
            <i className="bi bi-headset"></i>
            <span>24/7<br />Support</span>
          </div>

        </div>
      </div>

      {/* Right Login Card */}
      <div className="login-card">

        <div className="user-icon">
          <i className="bi bi-person-fill"></i>
        </div>

        <h2>Welcome Back!</h2>

        <p className="subtitle">
          Please sign in to continue
        </p>

        <div className="login-heading">
          <i className="bi bi-person-fill"></i>
          User Login
        </div>

        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="input-box">
            <i className="bi bi-person-fill"></i>

            <input
              type="text"
              placeholder="Enter your username"
              name="username"
              value={formdata.username}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="input-box">
            <i className="bi bi-lock-fill"></i>

            <input
              type="password"
              placeholder="Enter your password"
              value={formdata.password}
              onChange={handleChange}
              name="password"
              required
            />

            {/* <i
              className={`bi ${showPassword ? "bi-eye" : "bi-eye-slash"} password-toggle`}
              onClick={() => setShowPassword(!showPassword)}
            ></i> */}
          </div>

          {/* Options */}
          <div className="form-options">

              
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert("Please contact the administrator to reset your password.");
              }}
            >
              Forgot Password?
            </a>

          </div>

          {/* Login Button */}
          <button type="submit" className="login-btn mb-4">
            <i className="bi bi-box-arrow-in-right"></i>
            Login
          </button>

        </form>
<Link to="/" className="mt-5 mb-2">Back to website</Link>



<div className="">Don't have account?
<Link to="/SignUp">
<span>Sign Up</span>
</Link>
</div>


      </div>

    </div>
  );
}

