import React from "react";
import { NavLink } from "react-router";
import { FaFacebook, FaTwitter, FaLinkedin, FaYoutube } from "react-icons/fa";
import logo from "../assets/footerLogo.png";

const Footer = () => {
  return (
    <div className="bg-[#0F0F0F] py-10 mt-10">
      <div className="container mx-auto px-3 lg:px-0">
        <div className="flex gap-2 justify-center items-center">
          <img src={logo} alt="Logo" className="w-35" />
        </div>
        <ul className="flex justify-center items-center gap-5 text-white mt-5">
          <li>
            <NavLink
              to={"/"}
              className={({ isActive }) => (isActive ? "underline" : "")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/my-booking"}
              className={({ isActive }) => (isActive ? "underline" : "")}
            >
              My-Booking
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/blogs"}
              className={({ isActive }) => (isActive ? "underline" : "")}
            >
              Blogs
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/contact-us"}
              className={({ isActive }) => (isActive ? "underline" : "")}
            >
              Contact US
            </NavLink>
          </li>
        </ul>
        <hr className="border-t border-dotted border-gray-500 mt-5" />
        <div className="mt-5">
          <ul className="flex gap-5 justify-center items-center">
            <li className="text-white cursor-pointer hover:text-[#1877F2]">
              <a href="https://www.facebook.com/rafiqmia65" target="_blank">
                <FaFacebook size={25} />
              </a>
            </li>
            <li className="text-white cursor-pointer hover:text-[#1DA1F2]">
              <a href="https://x.com/rafiqmia65" target="_blank">
                <FaTwitter size={25} />
              </a>
            </li>
            <li className="text-white cursor-pointer hover:text-[#0A66C2]">
              <a href="https://www.linkedin.com/in/rafiqmia65/" target="_blank">
                <FaLinkedin size={25} />
              </a>
            </li>
            <li className="text-white cursor-pointer hover:text-[#FF0000]">
              <a href="https://www.youtube.com/" target="_blank">
                <FaYoutube size={25} />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
