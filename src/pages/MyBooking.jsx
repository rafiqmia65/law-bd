import React, { useEffect, useState } from "react";
import { NavLink, useLoaderData } from "react-router";
import { cancelFromStoreDB, getStoredLawyer } from "../Utility/storeData";
import BookingLawyer from "../components/BookingLawyer/BookingLawyer";
import { BiSolidErrorAlt } from "react-icons/bi";
import { Bounce, toast } from "react-toastify";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
const colors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "red", "pink"];

const getPath = (x, y, width, height) => {
  return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${
    y + height / 3
  }
  ${x + width / 2}, ${y}
  C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${
    x + width
  }, ${y + height}
  Z`;
};

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;

  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

const MyBooking = () => {
  const [lawyerList, setLawyerList] = useState([]);

  const data = useLoaderData();

  useEffect(() => {
    const storedLawyerData = getStoredLawyer();
    const myLawyerList = data.filter((lawyer) =>
      storedLawyerData.includes(lawyer.id)
    );
    setLawyerList(myLawyerList);
  }, [data]);

  const handleCancel = (id) => {
    const updatedList = lawyerList.filter((lawyer) => lawyer.id !== id);
    setLawyerList(updatedList);
    cancelFromStoreDB(id);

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
    <div className="container px-3 lg:px-0 mx-auto">
      {lawyerList.length <= 0 ? (
        <>
          <div className="flex flex-col h-[89vh] justify-center items-center">
            <span className="text-amber-500">
              <BiSolidErrorAlt size={100} />
            </span>
            <h2 className="mt-3 font-bold text-center text-2xl lg:text-4xl text-amber-500">
              No Appointment has been made.
            </h2>
            <NavLink to={"/"}>
              <button className=" cursor-pointer text-white font-semibold px-7 py-3 mt-5 bg-[#0EA106] border-2 rounded-full border-[#0EA106] hover:text-[#0EA106] hover:bg-white">
                Go Back & Get Appointment
              </button>
            </NavLink>
          </div>
        </>
      ) : (
        <>
          <div className="w-full h-[250px] lg:h-[400px] mt-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={lawyerList}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="name"
                  angle={-45}
                  textAnchor="end"
                  interval={0}
                  height={110}
                />
                <YAxis />
                <Bar
                  dataKey="consultation_fee_tk"
                  fill="#8884d8"
                  shape={<TriangleBar />}
                  label={{ position: "top" }}
                >
                  {lawyerList.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % 20]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <h1 className="mt-10 text-3xl font-bold text-center">
            My Today Appointments
          </h1>
          <p className="mt-5 mx-auto text-center max-w-[1000px]">
            My Today Appointments gives you a quick view of all your scheduled
            legal consultations for the day. Stay organized with clear timing,
            client info, and case details. Whether virtual or in-person, this
            feature ensures you never miss a meeting and helps manage your daily
            workflow efficiently and professionally.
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
        </>
      )}
    </div>
  );
};

export default MyBooking;
