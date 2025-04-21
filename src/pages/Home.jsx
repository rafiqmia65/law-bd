import React, { useEffect, useState } from "react";
import Banner from "../components/Banner/Banner";
import { useLoaderData } from "react-router";
import Lawyer from "../components/Lawyer/Lawyer";

const Home = () => {
  const lawyers = useLoaderData();

  const [displayLawyer, setDisplayLawyer] = useState([]);
  const [showALl, setShowAll] = useState(false);

  useEffect(() => {
    if (showALl) {
      setDisplayLawyer(lawyers);
    } else {
      setDisplayLawyer(lawyers.slice(0, 6));
    }
  }, [lawyers, showALl]);

  return (
    <div className="container mx-auto px-3 lg:px-0">
      <div>
        <Banner></Banner>
      </div>
      <div className="mt-10 text-center">
        <h2 className="text-3xl font-bold">Our Best Lawyers</h2>
        <p className="mt-5 text-[#0F0F0F] max-w-[1000px] mx-auto ">
          Our platform connects you with verified, experienced Lawyers across
          various specialties — all at your convenience. Whether it's a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-10">
        {displayLawyer.map((lawyer) => (
          <Lawyer key={lawyer.id} lawyer={lawyer}></Lawyer>
        ))}
      </div>
      <div className="text-center mt-5">
        <button
          onClick={() => setShowAll(prev => !prev)}
          className="rounded-full px-5 border-[#0EA106] border  py-2 bg-[#0EA106] text-white text-lg cursor-pointer font-medium hover:text-[#0EA106] hover:bg-white"
        >
          {showALl ? "Show Less Lawyer" : "Show All Lawyer"}
        </button>
      </div>
    </div>
  );
};

export default Home;
