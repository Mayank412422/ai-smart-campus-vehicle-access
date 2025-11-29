import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import Navbar from "./Navbar";
import { useAuth } from "../context/AuthContext";

const Layout = () => {
  const { user } = useAuth();

  return (
    <div className="app-layout">
      <Navbar />
      <div className="layout-body">
        <aside className="sidebar">
          <nav>
            <NavLink to="/" end className="nav-link">
              Dashboard
            </NavLink>
            <NavLink to="/entries/new" className="nav-link">
              New Entry
            </NavLink>
            {user?.role === "admin" && (
              <NavLink to="/vehicles" className="nav-link">
                Registered Vehicles
              </NavLink>
            )}
          </nav>
        </aside>
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
