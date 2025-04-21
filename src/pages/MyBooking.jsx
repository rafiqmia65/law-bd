import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getStoredLawyer } from "../Utility/storeData";
import BookingLawyer from "../components/BookingLawyer/BookingLawyer";

const MyBooking = () => {
  const [lawyerList, setLawyerList] = useState([]);

  const data = useLoaderData();

  useEffect(() => {
    const storedLawyerData = getStoredLawyer();
    const ConvertedStoredLawyers = storedLawyerData.map((id) => parseInt(id));
    const myLawyerList = data.filter((lawyer) =>
      ConvertedStoredLawyers.includes(lawyer.id)
    );
    setLawyerList(myLawyerList);
  }, [data]);

  const handleCancel = (id) => {
    const updatedList = lawyerList.filter((lawyer) => lawyer.id !== id);
    setLawyerList(updatedList);
  };

  return (
    <div className="container px-3 lg:px-0 mx-auto">
      <h1 className="mt-10 text-3xl font-bold text-center">
        My Today Appointments
      </h1>
      <p className="mt-5 mx-auto text-center max-w-[1000px]">
        My Today Appointments gives you a quick view of all your scheduled legal
        consultations for the day. Stay organized with clear timing, client
        info, and case details. Whether virtual or in-person, this feature
        ensures you never miss a meeting and helps manage your daily workflow
        efficiently and professionally.
      </p>
      <div className="grid gap-10 mt-10">
        {lawyerList.map((lawyer) => (
          <BookingLawyer
            key={lawyer.id}
            onCancel={handleCancel}
            lawyer={lawyer}
          ></BookingLawyer>
        ))}
      </div>
    </div>
  );
};

export default MyBooking;
