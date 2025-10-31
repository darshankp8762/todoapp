import React, { useState } from "react";
import axiosInstance from "../api";
import {useNavigate} from "react-router-dom";
const Login = ({ setIsLoggedIn }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const navigate=useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosInstance.post("token/", { username, password });
      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("refresh_token", res.data.refresh);
      setIsLoggedIn(true);
      setError("");
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="row justify-content-center align-items-center vh-100">
      <div className="col-md-4">
        <div className="card p-4 shadow">
          <h2 className="text-center mb-3">Login</h2>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>
            <button type="button" className="btn btn-primary w-100 mt-3" onClick={()=>navigate("/register")}>
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

