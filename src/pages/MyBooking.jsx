import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredLawyer } from '../Utility/storeData';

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
      
    },[data]);

    console.log(lawyerList)

    return (
        <div>
            <h1>My Today Appointments</h1>
            <p>My Today Appointments gives you a quick view of all your scheduled legal consultations for the day. Stay organized with clear timing, client info, and case details. Whether virtual or in-person, this feature ensures you never miss a meeting and helps manage your daily workflow efficiently and professionally.</p>
            <div>
                
            </div>
        </div>
    );
};

export default MyBooking;