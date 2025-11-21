import React, { useState, useEffect } from "react";
import LoginScreen from "./screens/LoginScreen";
import DashboardScreen from "./screens/dashboard";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  // Mantener sesión en localStorage
  useEffect(() => {
    const session = localStorage.getItem("loggedIn");
    if (session === "true") setLoggedIn(true);
  }, []);

  function handleLogin() {
    setLoggedIn(true);
    localStorage.setItem("loggedIn", "true");
  }

  function handleLogout() {
    setLoggedIn(false);
    localStorage.removeItem("loggedIn");
  }

  return loggedIn ? (
    <DashboardScreen onLogout={handleLogout} />
  ) : (
    <LoginScreen onLogin={handleLogin} />
  );
}
