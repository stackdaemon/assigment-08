import React from "react";
import { Link } from "react-router";
import play from "../../assets/play.png"
import app from "../../assets/app.png"
import hero from "../../assets//hero.png"


const Banner = () => {
  return (
    <div>
      {/* 1st section */}
      <div className="text-center mt-20 space-y-5 px-5">
        <h1 className="md:text-5xl text-2xl font-bold md:leading-14">
          We Build <br /> <span className="text-violet-800"> Productive</span>{" "}
          Apps
        </h1>
        <p className="md:text-lg text-sm text-[#667785] max-sm:text-justify">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br /> Our goal is to turn your
          ideas into digital experiences that truly make an impact.
        </p>
        <div className="flex justify-center items-center gap-5">
          <a href="https://play.google.com/store" target="_blank">
            <button className=" hover:scale-105  transition duration-500 hover:shadow-md py-2 px-3 rounded-md border border-gray-300  cursor-pointer ">
              <img className="inline mr-1" src={play} alt="" />
              <span> Contribute</span>
            </button>
          </a>
          <a href="https://www.apple.com/app-store/" target="_blank">
            <button className=" hover:scale-105 transition duration-500 hover:shadow-md py-2 px-3 rounded-md border border-gray-300  cursor-pointer ">
              <img className="inline mr-2" src={app} alt="" />
              <span> App Store</span>
            </button>
          </a>
        </div>
      </div>
      {/* 2n section  */}
      <div className="text-center mt-10 px-5">
        <img className="inline max-md:w-full" src={hero} alt="" />
      </div>

      {/* 3rd section  */}
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] h-full text-center text-white space-y-5 p-20 ">
        <h2 className="md:text-4xl text-2xl font-bold">Trusted by Million, Built For You</h2>
        <div className="flex flex-col md:flex-row md:gap-20  gap-5 justify-center items-center">
          <div className="leading-11 max-sm:leading-9">
            <p className="text-[#eadefc]">Total Downloads</p>
            <h3 className="text-5xl font-bold">29.6M</h3>
            <p className="text-[#eadefc]">21% more than last month</p>
          </div>
          <div className="leading-15 max-sm:leading-9">
            <p className="text-[#eadefc]">Total Reviews</p>
            <h3 className="text-5xl font-bold">960K</h3>
            <p className="text-[#eadefc]">46% more than last month</p>
          </div>
          <div className="leading-11 max-sm:leading-9">
            <p className="text-[#eadefc]">Active Apps</p>
            <h3 className="text-5xl font-bold">132+</h3>
            <p className="text-[#eadefc]">31 more will Launch</p>
          </div>
        </div>
      </div>
      </div>
    
  );
};

export default Banner;
