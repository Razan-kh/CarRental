import React, { createContext, useState, useEffect } from "react";

export const AuthContext = React.createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);

  // Load token on app refresh 
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) setToken(savedToken);
  }, []);

  // When token changes → save/remove it from localStorage
  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, setToken }}>
      {children}
    </AuthContext.Provider>
  );
}