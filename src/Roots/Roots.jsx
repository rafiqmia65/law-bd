import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../components/Footer";
import { Bounce, ToastContainer } from "react-toastify";
import Spinner from "../components/Spinner/Spinner";

const Roots = () => {
  
  const navigation = useNavigation();


    const [loading, setLoading] = useState(true);

    useEffect(()=>{
      setTimeout(()=>{
        setLoading(false);
      },1000)
    },[])

  return (
    <>
    {
      loading ? (<Spinner></Spinner>) : (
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
      <div className="min-h-[calc(100vh-290px)] mt-25">
        {navigation.state === "loading" ? <Spinner /> : <Outlet></Outlet>}
      </div>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
      )
    }
    </>
  );
};

export default Roots;
