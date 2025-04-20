import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";

const Roots = () => {
  return (
    <div>
      <header>
        <Navbar></Navbar>
      </header>
      <div>
        <Outlet></Outlet>
      </div>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default Roots;
