import React from "react";

const Banner = () => {
  return (
    <div className="banner-section my-5 rounded-2xl">
      <div className="flex h-full gap-5 flex-col justify-center items-center text-center text-white">
        <h1 className="font-extrabold text-3xl lg:text-5xl max-w-[900px] leading-10 lg:leading-16">
          It avoids subjective claims or exaggeration that might raise red flags
          legally
        </h1>
        <p className="max-w-[1050px] font-medium ">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
      </div>
    </div>
  );
};

export default Banner;
