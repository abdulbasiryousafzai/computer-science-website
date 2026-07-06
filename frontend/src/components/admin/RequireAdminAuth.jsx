import { Navigate } from "react-router-dom";

export default function RequireAdminAuth({ children }) {
  // Token saved in Login.jsx in sessionStorage
  const token = sessionStorage.getItem("auth_token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}


