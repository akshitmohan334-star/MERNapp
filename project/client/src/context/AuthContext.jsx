import { createContext, useEffect, useState } from "react";
import api from "../api/axios.js";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  const saveAuthData = (authToken, authUser) => {
    localStorage.setItem("token", authToken);
    localStorage.setItem("user", JSON.stringify(authUser));
    setToken(authToken);
    setUser(authUser);
  };

  const clearAuthData = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  const register = async (formData) => {
    const response = await api.post("/auth/register", formData, {
      headers: { "x-button-clicked": "REGISTER_BUTTON" }
    });

    saveAuthData(response.data.token, response.data.user);
    return response.data;
  };

  const login = async (formData) => {
    const response = await api.post("/auth/login", formData, {
      headers: { "x-button-clicked": "LOGIN_BUTTON" }
    });

    saveAuthData(response.data.token, response.data.user);
    return response.data;
  };

  const logout = () => {
    clearAuthData();
  };

  useEffect(() => {
    const loadCurrentUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me");
        setUser(response.data.user);
        localStorage.setItem("user", JSON.stringify(response.data.user));
      } catch (error) {
        clearAuthData();
      } finally {
        setLoading(false);
      }
    };

    loadCurrentUser();
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        register,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
