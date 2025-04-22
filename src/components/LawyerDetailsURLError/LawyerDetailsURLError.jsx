import React from "react";
import { BiSolidErrorAlt } from "react-icons/bi";
import { NavLink } from "react-router";

const LawyerDetailsURLError = () => {
  return (
    <div className="h-[80vh] flex flex-col justify-center items-center">
      <span className="text-amber-400">
        <BiSolidErrorAlt size={80}></BiSolidErrorAlt>
      </span>
      <h2 className="mt-5 text-4xl font-bold">Lawyer Address Not Match</h2>
      <NavLink
        to={"/"}
        className="mt-5 px-10 py-2 border border-[#0EA106] rounded-full bg-[#0EA106] text-white hover:bg-white hover:text-[#0EA106]"
      >
        Go Back Home
      </NavLink>
    </div>
  );
};

export default LawyerDetailsURLError;
