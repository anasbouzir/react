import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [username, setUsername] = useState(
    localStorage.getItem("username") || "",
  );
  const [role, setRole] = useState(localStorage.getItem("role") || "user");

  const isAuthenticated = username !== "";
  const isAdmin = role === "admin";

  const handleLogin = ({ username, role }) => {
    const userRole = role || "user";
    localStorage.setItem("username", username);
    localStorage.setItem("role", userRole);
    setUsername(username);
    setRole(userRole);
  };

  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    setUsername("");
    setRole("user");
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isAdmin,
        username,
        role,
        handleLogin,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
