import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Signup successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="signuppage">
      <div className="">
        <h2> Signup Here</h2>
      </div>
    
      <form onSubmit={handleSignup}>
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="signupemail"
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="signuppassword"
        />

        <br />
        <button type="submit">Signup</button>
      </form>
      <div className="singupdetails">
        <p className="singupdesc">Already have an account ? Login here ..</p>
        <Link to="/login" className="btn btn-warning">
          Login
        </Link>
      </div>
    </div>
  );
};

export default Signup;
