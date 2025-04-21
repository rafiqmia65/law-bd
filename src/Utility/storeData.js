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
    alert("Bhai ei data already ache.");
  } else {
    storedLawyerData.push(id);
    const data = JSON.stringify(storedLawyerData);
    localStorage.setItem("lawyerList", data);
  }
};

export { addToStoreDB, getStoredLawyer };
