import React from "react";
import Navbar from "../components/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../components/Footer";
import { Bounce, ToastContainer } from "react-toastify";
import Spinner from "../components/Spinner/Spinner";

const Roots = () => {

  const navigation = useNavigation();

  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <header>
        <Navbar></Navbar>
      </header>
      <div className="min-h-[calc(100vh-290px)]">
        {navigation.state === "loading" ? <Spinner /> : <Outlet></Outlet>}
      </div>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default Roots;
