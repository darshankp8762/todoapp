import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import TaskList from "./components/TaskList";
import Register from "./components/Register";
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("access_token")
  );

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <div className="container mt-5">
        {isLoggedIn && (
          <div className="d-flex justify-content-end mb-3">
            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
        <Routes>
          <Route
            path="/"
            element={isLoggedIn ? <TaskList /> : <Login setIsLoggedIn={setIsLoggedIn} />}
          />
          <Route
            path="/register"
            element={<Register/>}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


