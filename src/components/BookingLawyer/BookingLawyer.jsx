import React from "react";
import { cancelFromStoreDB } from "../../Utility/storeData";
import { Bounce, toast } from "react-toastify";

const BookingLawyer = ({ lawyer, onCancel }) => {
  const lawyerAppointment = (id) => {
    cancelFromStoreDB(id);
    onCancel(id);

    toast.error("Lawyer Appointment Canceled", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  return (
    <div className="border-2 border-[#14141420] rounded-xl p-5">
      <div className="flex justify-between items-center">
        <div>
          <h4 className="font-bold text-xl">{lawyer.name}</h4>
          <p className="mt-1 text-[#14141480] font-medium">
            {lawyer.expertise}
          </p>
        </div>
        <div>
          <p className="text-[#14141480] font-medium">
            Appointment Fee: {lawyer.consultation_fee_tk} Taka
          </p>
        </div>
      </div>
      <button
        onClick={() => lawyerAppointment(lawyer.id)}
        className="mt-5 w-full py-1 border border-[#FF0000] rounded-full cursor-pointer font-semibold text-[#FF0000]"
      >
        Cancel Appointment
      </button>
    </div>
  );
};

export default BookingLawyer;
