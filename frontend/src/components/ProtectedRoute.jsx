import { Navigate } from "react-router";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  // ✅ If token doesn't exist, redirect to signin page
  if (!token) {
    return <Navigate to="/signin" replace />;
  }

  // ✅ If token exists, allow access
  return children;
};

export default ProtectedRoute;
