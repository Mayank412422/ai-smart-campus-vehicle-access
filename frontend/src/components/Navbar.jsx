import React from "react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="brand-logo">🚗</span>
        <span>AI Smart Campus</span>
      </div>
      <div className="navbar-right">
        {user && (
          <>
            <span className="navbar-user">
              {user.name} <span className="navbar-role">({user.role})</span>
            </span>
            <button className="btn-outline" onClick={logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
