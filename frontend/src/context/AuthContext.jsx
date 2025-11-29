import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axiosClient";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [hasUsers, setHasUsers] = useState(true);
  const [loadingInitialCheck, setLoadingInitialCheck] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        const res = await api.get("/auth/has-users");
        setHasUsers(res.data.hasUsers);
        const token = localStorage.getItem("token");
        if (token && res.data.hasUsers) {
          await fetchMe();
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingInitialCheck(false);
      }
    };
    init();
  }, []);

  const fetchMe = async () => {
    try {
      const res = await api.get("/auth/me");
      setUser(res.data.user);
    } catch (err) {
      console.error("fetchMe error", err);
      setUser(null);
      localStorage.removeItem("token");
    }
  };

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);
    return res.data.user;
  };

  const registerInitial = async (name, email, password) => {
    const res = await api.post("/auth/register-initial", {
      name,
      email,
      password
    });
    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);
    setHasUsers(true);
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (err) {
      console.error(err);
    }
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        hasUsers,
        loadingInitialCheck,
        login,
        logout,
        registerInitial
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
