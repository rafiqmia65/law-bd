import React from "react";
import { BiSolidErrorAlt } from "react-icons/bi";
import { NavLink } from "react-router";
import Navbar from "../components/Navbar";

const ErrorPage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <div className="flex flex-col h-[80vh] justify-center items-center mt-25">
        <span className="text-amber-500">
          <BiSolidErrorAlt size={100} />
        </span>
        <h2 className="mt-3 font-bold text-center text-2xl lg:text-4xl text-red-600">
          Page Not Found
        </h2>
        <NavLink to={"/"}>
          <button className=" cursor-pointer text-white font-semibold px-7 py-3 mt-5 bg-[#0EA106] border-2 rounded-full border-[#0EA106] hover:text-[#0EA106] hover:bg-white">
            Go Back Home
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default ErrorPage;
