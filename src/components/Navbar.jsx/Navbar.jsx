import { Github, House } from "lucide-react";
import React from "react";
import { Link, NavLink } from "react-router";
import logo from '../../assets/logo.png'
import { FaAppStore } from "react-icons/fa";
import { MdInstallDesktop } from "react-icons/md";
import { TbHomeDot } from "react-icons/tb";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm lg:px-10 md:px-5 fixed z-10 ">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-4 w-52 p-2 shadow  md  "
          >
            {/* smal devisee */}
            <li>
              <NavLink className=" text-base font-medium" to="/">
                  <TbHomeDot className="inline w-5"  />
                Home
              </NavLink>
            </li>
            <li>
              <NavLink className=" text-base font-medium" to="/apps">
               <FaAppStore className="inline w-5"/>
                Apps
              </NavLink>
            </li>
            <li>
              <NavLink className=" text-base font-medium" to="/installation">
              <MdInstallDesktop className="inline w-5" />
                Installation
              </NavLink>
            </li>
          </ul>
        </div>
        <Link to="/" className="flex  items-center gap-1">
          <img className="w-10 h-10" src={logo} alt="" />
          <h1 className="font-semibold text-lg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">HERO.IO</h1>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className=" px-1 flex justify-center items-center md">
          <li >
            <NavLink className="mr-10 text-base font-medium" to="/">
             <TbHomeDot className="inline w-5"  />  Home
            </NavLink>
          </li>
          <li>
            <NavLink className="mr-10 text-base font-medium" to="/apps">
             <FaAppStore className="inline w-5"/>  Apps
            </NavLink>
          </li>
          <li>
            <NavLink className="mr-10 text-base font-medium" to="/installation">
             <MdInstallDesktop className="inline w-5" />  Installation
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end ">
        <a href="https://github.com/stackdaemon" target="_blank">
          <button className="bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] py-2 px-3 rounded-md flex items-center gap-1 cursor-pointer text-white">
            <span>
              <Github />
            </span>
            <span> Contribute</span>
          </button>
        </a>
      </div>
    </div>
  );
};

export default Navbar;
