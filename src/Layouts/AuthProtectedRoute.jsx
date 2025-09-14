import React, { useContext } from "react";
import Login from "../Pages/Login";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

export default function AuthProtectedRoute({ children }) {
  const { isLoggedIn } = useContext(AuthContext);

  return !isLoggedIn ? children : <Navigate to={"/"} replace />;
}
