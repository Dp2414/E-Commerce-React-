import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser?.email === email && savedUser?.password === password) {
      localStorage.setItem("isAuth", "true");
      navigate("/E-Commerce-React-/");
    } else {
      alert("Invalid credentials");
    }
  };


  return (
    <div className="loginpage">
      <div>
        <h2>Hey User! Login To Your Account</h2>
      </div>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="loginemail"
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="loginpassword"
        />
        <br />
        <div className="forgotpassword">
          <Link>Forgot Password ?</Link>
          <button type="submit" className="btn btn-primary loginbtn my-2">
            Login
          </button>
        </div>
        <div className="singupdetails">
          <p className="singupdesc">
            Dont have an account ? Create a new one ..
          </p>
          <Link to="/signup" className="btn btn-warning">
            Signup
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
