import React from "react";
import { NavLink, useLoaderData, useParams } from "react-router";
import { FaRegRegistered } from "react-icons/fa";
import { BiSolidErrorAlt } from "react-icons/bi";
import { addToStoreDB } from "../Utility/storeData";

const LawyerDetails = () => {
  const { id } = useParams();
  const lawyerId = parseInt(id);

  const lawyerData = useLoaderData();

  const lawyerDetails = lawyerData.find((lawyer) => lawyer.id === lawyerId);

  const {
    name,
    years_experience,
    license_no,
    expertise,
    availability,
    consultation_fee_tk,
    photo_url,
  } = lawyerDetails;

  const handleLawyerBooking = (id) => {
    addToStoreDB(id);
  };

  return (
    <div className="container mx-auto px-3 lg:px-0">
      <div className="bg-[#14141430] px-3 my-5 text-center py-10 rounded-2xl">
        <h2 className="text-3xl font-bold">Lawyer’s Profile Details</h2>
        <p className="mt-5 text-lg max-w-[900px] mx-auto">
          <span className="font-bold">{name}</span>, a Corporate{" "}
          <span className="font-bold">{years_experience}</span> years Law expert
          known for navigating complex contracts, compliance, and mergers with
          over a decade of proven success.
        </p>
      </div>
      <div className="mt-10 flex flex-col lg:flex-row gap-10 items-center border p-10 border-[#14141430] rounded-2xl">
        <div>
          <img src={photo_url} alt="Picture" className="rounded-2xl w-80" />
        </div>
        <div>
          <p className="px-5 py-2 bg-[#176AE520] rounded-full text-[#176AE5]">
            {years_experience} years of Experience
          </p>
          <h3 className="mt-5 font-bold text-4xl">{name}</h3>
          <div className="flex gap-5 mt-3 text-[#14141480] font-medium text-lg">
            <p>{expertise}</p>
            <p className="flex gap-3 items-center">
              <FaRegRegistered /> License No: <span>{license_no}</span>
            </p>
          </div>
          <p className="flex gap-5 mt-4 items-center">
            <span className="font-medium text-lg">Availability:</span>
            <div className="flex gap-3">
              {availability.map((ava, index) => (
                <p
                  key={index}
                  className="bg-[#FFA00030] text-[#FFA000] border border-[#FFA00050] px-4 py-1 rounded-full"
                >
                  {ava}
                </p>
              ))}
            </div>
          </p>
          <p className="font-medium mt-3 text-lg">
            Consultation Fee:{" "}
            <span className="text-[#0EA106]">{consultation_fee_tk}</span>
          </p>
        </div>
      </div>
      <div className="mt-10 border p-5 border-[#14141430] rounded-2xl">
        <h3 className="text-2xl font-bold text-center">Book an Appointment</h3>
        <hr className="border-t border-dotted border-gray-500 mt-5 mb-3" />
        <div className="flex items-center justify-between">
          <p className="font-medium">Availability</p>
          <p className="border border-[#0EA10650] bg-[#0EA10630] text-[#0EA106] py-1 px-3 rounded-full">
            Lawyer Available Today
          </p>
        </div>
        <hr className="border-t border-dotted border-gray-500 mt-3" />
        <p className="text-[#FFA000] bg-[#FFA00030] max-w-[1100px] flex gap-3 items-center mt-3 justify-center py-1 px-2 rounded-full">
          <span>
            <BiSolidErrorAlt size={20} />
          </span>
          Due to high patient volume, we are currently accepting appointments
          for today only. We appreciate your understanding and cooperation.
        </p>
        <NavLink to={"/my-booking"}>
          <button
            onClick={() => handleLawyerBooking(id)}
            className=" px-3 w-full mt-5 py-2 rounded-full font-bold cursor-pointer text-xl text-white bg-[#0EA106]"
          >
            Book Appointment Now
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default LawyerDetails;
