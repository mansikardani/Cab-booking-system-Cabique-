import React from "react";
import { CiLocationOn } from "react-icons/ci";
import { AiOutlineMail } from "react-icons/ai";
import { BsTelephone } from "react-icons/bs";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { AiFillTwitterSquare } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

export const Footer = () => {
  const navigate = useNavigate();
  return (
    <div className="border-t-[3px] border-[#5DBE3A] bg-[#111827] text-[#9CA3AF] w-full px-10 py-8 grid space-y-6">
      <div className="w-full">
        <img
          onClick={() => navigate("/")}
          className="w-full max-w-[150px] mx-auto opacity-90 cursor-pointer hover:scale-105 transition-transform"
          src="http://localhost:4040/mainlogo/mainlogo.png"
          onError={(e) => { e.target.onerror = null; e.target.src = require('../asset/logo.png'); }}
          alt="Cabique Cabs"
        />
      </div>
      <div className="md:flex justify-between">
        <div className="w-full text-center space-y-4 p-4">
          <div className="font-bold text-lg text-white">Useful Links</div>
          <ul className="grid font-medium space-y-2">
            <li
              className="cursor-pointer hover:text-[#5DBE3A] transition-colors duration-200"
              onClick={() => navigate("/")}
            >
              Home
            </li>
            <li
              className="cursor-pointer hover:text-[#5DBE3A] transition-colors duration-200"
              onClick={() => navigate("/about")}
            >
              About
            </li>
            <li
              className="cursor-pointer hover:text-[#5DBE3A] transition-colors duration-200"
              onClick={() => navigate("/contact")}
            >
              Contact
            </li>
          </ul>
        </div>
        <div className="w-full text-center space-y-4 p-4">
          <div className="font-bold text-lg text-white">Contact Us</div>
          <ul className="font-medium space-y-2">
            <li className="flex justify-center items-center gap-2">
              <span className="text-[#5DBE3A]">
                <AiOutlineMail />
              </span>
              Info@Cabique.com
            </li>
            <li className="flex justify-center items-center gap-2">
              <span className="text-[#5DBE3A]">
                <BsTelephone />
              </span>
              +91 8401395634
            </li>
            <li className="flex justify-center items-center gap-2">
              <span className="text-[#5DBE3A]">
                <BsTelephone />
              </span>
              +91 6359058535
            </li>
          </ul>
          <ul className="flex justify-center space-x-4 text-3xl mt-2">
            <li className="hover:text-[#5DBE3A] transition-colors duration-200 cursor-pointer">
              <FaFacebookSquare className="text-blue-500 hover:text-[#5DBE3A] transition-colors" />
            </li>
            <li className="hover:text-[#5DBE3A] transition-colors duration-200 cursor-pointer">
              <FaInstagramSquare className="text-pink-500 hover:text-[#5DBE3A] transition-colors" />
            </li>
            <li className="hover:text-[#5DBE3A] transition-colors duration-200 cursor-pointer">
              <AiFillTwitterSquare className="text-blue-400 hover:text-[#5DBE3A] transition-colors" />
            </li>
          </ul>
        </div>
        <div className="w-full p-4 space-y-4 text-center">
          <div className="font-bold text-lg text-white">Address</div>
          <div className="flex justify-center gap-2">
            <CiLocationOn className="text-3xl text-[#5DBE3A] shrink-0 mt-1" />
            <div className="text-left">
              Science City Road, Sola,
              Ahmedabad, Gujarat – 380060, India
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 pt-4 text-center space-y-2">
        <div className="w-full flex items-center justify-center space-x-3">
          <span className="hover:text-[#5DBE3A] transition-colors duration-200 cursor-pointer text-sm">
            Terms & Conditions
          </span>
          <div className="w-[1px] h-4 bg-white/20"></div>
          <span className="hover:text-[#5DBE3A] transition-colors duration-200 cursor-pointer text-sm">
            Privacy Policy
          </span>
        </div>
        <div className="text-[#6B7280] text-sm">
          Copyright Cabique. All rights reserved.
        </div>
      </div>
    </div>
  );
};