import React, { useState } from "react";
import axiosInstance from "../api";
import {useNavigate} from "react-router-dom";
const Register = ({ setIsLoggedIn }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  const navigate=useNavigate();
  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== password2) {
      setError("Passwords do not match");
      return;
    }

    try {
      // Adjust endpoint if your backend has a different path
      const res = await axiosInstance.post("register/", { username, password });
      setSuccess("Account created successfully! You can login now.");
      setError("");
      setUsername("");
      setPassword("");
      setPassword2("");
      navigate("/")
    } catch (err) {
      console.log(err.response ? err.response.data : err);
      setError(
        err.response && err.response.data.detail
          ? err.response.data.detail
          : "Registration failed"
      );
    }
  };

  return (
    <div className="row justify-content-center align-items-center vh-100">
      <div className="col-md-4">
        <div className="card p-4 shadow">
          <h2 className="text-center mb-3">Register</h2>

          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleRegister}>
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

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Confirm Password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
