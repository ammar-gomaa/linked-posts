import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <>
      <Navbar />
      <div className=" min-h-screen bg-gray-100 pt-4 ">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
