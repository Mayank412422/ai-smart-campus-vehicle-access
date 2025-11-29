import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import InitialSetupPage from "./pages/InitialSetupPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import NewEntryPage from "./pages/NewEntryPage";
import VehiclesPage from "./pages/VehiclesPage";

const App = () => {
  const { loadingInitialCheck, hasUsers } = useAuth();

  if (loadingInitialCheck) {
    return (
      <div className="centered">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <Routes>
      {!hasUsers && <Route path="/setup" element={<InitialSetupPage />} />}
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="entries/new" element={<NewEntryPage />} />
        <Route
          path="vehicles"
          element={
            <ProtectedRoute requireRole="admin">
              <VehiclesPage />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to={hasUsers ? "/login" : "/setup"} replace />}
      />
    </Routes>
  );
};

export default App;
