import React from "react";
import UserList from "./Components/UserList";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      <div className="app-header shadow-sm">
        <h2>User Management Dashboard</h2>
      </div>
      <Router>
        <Routes>
          <Route path="/" element={<UserList />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
