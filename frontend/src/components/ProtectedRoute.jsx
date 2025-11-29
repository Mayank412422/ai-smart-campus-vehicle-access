import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, requireRole }) => {
  const { user, hasUsers, loadingInitialCheck } = useAuth();
  const location = useLocation();

  if (loadingInitialCheck) {
    return (
      <div className="centered">
        <p>Loading...</p>
      </div>
    );
  }

  if (!hasUsers) {
    return <Navigate to="/setup" replace />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireRole && user.role !== requireRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
