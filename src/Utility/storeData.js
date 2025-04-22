import { Bounce, toast } from "react-toastify";

const getStoredLawyer = () => {
  const storedLawyerSTR = localStorage.getItem("lawyerList");

  if (storedLawyerSTR) {
    const storedLawyerData = JSON.parse(storedLawyerSTR);
    return storedLawyerData;
  } else {
    return [];
  }
};

const addToStoreDB = (id) => {
  const storedLawyerData = getStoredLawyer();

  if (storedLawyerData.includes(id)) {
    toast.warn("Lawyer Appointment is Already fixed", {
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
  } else {
    storedLawyerData.push(id);
    const data = JSON.stringify(storedLawyerData);
    localStorage.setItem("lawyerList", data);
    toast.success(`Lawyer Appointment is fixed`, {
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
  }
};

const cancelFromStoreDB = (id) => {
  console.log(id)
  const storedLawyerData = getStoredLawyer();
  const updatedData = storedLawyerData.filter((lawyerId) => lawyerId !== id);
  localStorage.setItem("lawyerList", JSON.stringify(updatedData));
};

export { addToStoreDB, getStoredLawyer, cancelFromStoreDB };
