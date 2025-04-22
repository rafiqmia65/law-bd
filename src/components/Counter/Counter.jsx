import React from "react";
import counter1 from "../../assets/counter1.png";
import counter2 from "../../assets/counter2.png";
import counter3 from "../../assets/counter3.png";
import counter4 from "../../assets/counter4.png";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const Counter = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  return (
    <div ref={ref}>
      <h2 className="text-3xl font-bold">We Provide Best Law Services</h2>
      <p className="mt-5 max-w-[1000px] mx-auto">
        At Law.BD, we are dedicated to providing top-quality legal services
        tailored to meet the unique needs of each client. Our team of
        experienced and trusted lawyers specializes in various fields including
        family law, criminal defense, business law, and property disputes. We
        believe that everyone deserves fair and accessible legal support, and we
        work tirelessly to ensure justice is served with integrity and
        professionalism.
      </p>
      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div className="p-10 items-center bg-[#0F0F0F20] text-center lg:text-left rounded-xl">
          <img
            src={counter1}
            alt="Image"
            className="w-14 h-10 mx-auto lg:mx-0"
          />
          <h3 className="text-4xl mt-2 font-extrabold">
            {inView && <CountUp start={0} end={199} duration={3} delay={0} />}+
          </h3>
          <p className="mt-1">Total Lawyer</p>
        </div>
        <div className="p-5 bg-[#0F0F0F20] text-center lg:text-left rounded-xl">
          <img src={counter2} alt="Image" className="w-14 mx-auto lg:mx-0" />
          <h3 className="text-4xl mt-2 font-extrabold">
            {inView && <CountUp start={0} end={467} duration={3} delay={0} />} +
          </h3>
          <p className="mt-1">Total Reviews</p>
        </div>
        <div className="p-5 bg-[#0F0F0F20] text-center lg:text-left rounded-xl">
          <img src={counter3} alt="Image" className="w-14 mx-auto lg:mx-0" />
          <h3 className="text-4xl mt-2 font-extrabold">
            {inView && <CountUp start={0} end={1900} duration={3} delay={0} />}{" "}
            +
          </h3>
          <p className="mt-1">Cases Initiated</p>
        </div>
        <div className="p-5 bg-[#0F0F0F20] text-center lg:text-left rounded-xl">
          <img src={counter4} alt="Image" className="w-14 mx-auto lg:mx-0" />
          <h3 className="text-4xl mt-2 font-extrabold">
            {inView && <CountUp start={0} end={300} duration={3} delay={0} />} +
          </h3>
          <p className="mt-1">Total Stuffs</p>
        </div>
      </div>
    </div>
  );
};

export default Counter;
