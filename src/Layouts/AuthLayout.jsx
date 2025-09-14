import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <>
      <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <Outlet />
      </div>
    </>
  );
}
