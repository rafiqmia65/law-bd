import React from "react";
import { NavLink } from "react-router";
import { FaRegRegistered } from "react-icons/fa";

const Lawyer = ({ lawyer }) => {
  const { id, name, expertise, photo_url, license_no } = lawyer;

  return (
    <div className="flex gap-5 p-3 items-center border border-[#C4C4C4] rounded-xl">
      <div>
        <img src={photo_url} alt="Lawyer" className="w-40 h-40 rounded-xl" />
      </div>
      <div>
        <div className="flex gap-2 items-center justify-between">
          <p className="bg-[#09982F30] px-3 py-1 rounded-full text-[#09982F]">
            Available
          </p>
          <p className="bg-[#176AE530] text-center px-3 py-1 rounded-full text-[#176AE5]">
            5+ Years Experience
          </p>
        </div>
        <h2 className="text-2xl font-bold mt-5">{name}</h2>
        <h3 className="text-[#0F0F0F60] font-medium text-lg">{expertise}</h3>
        <p className="text-[#0F0F0F70] flex items-center gap-1 font-medium">
          <FaRegRegistered /> License No: {license_no}
        </p>
        <NavLink to={`/lawyer-details/${id}`}>
          <button className="w-full mt-3 border border-[#176AE540] rounded-full text-[#176AE5] font-bold cursor-pointer hover:bg-[#176AE5] hover:text-white py-2 transition-all">
            View Details
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default Lawyer;
