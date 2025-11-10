import React from "react";
import { IoIosArrowDown } from "react-icons/io";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/images/logo.png";
import vactor from "../assets/images/Vector .png"

const Header = () => {
  return (
    <div className="sticky top-0 z-50 bg-[#FFFFFF] shadow-md backdrop-blur-lg transition-all duration-300">
      <div className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src={logo} alt="logo" />
          </Link>
          {/* site Logo */}
          <Link to="/" className="flex-shrink-0 ml-3">
            <div className="flex justify-between items-center gap-2">
            <img src={vactor} alt="logo" />
            <h3 className="text-md font-semibold">Hot Deals</h3>
            </div>
          </Link>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </label>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-white rounded-box w-52 backdrop-blur-md"
              >
                <li>
                  <NavLink to="/" end className="hover:bg-transparent">
                    About
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/" end className="hover:bg-transparent">
                    Shop 
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/" end className="hover:bg-transparent">
                    Mega Menu 
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/" end className="hover:bg-transparent">
                   Vendors 
                  </NavLink>
                </li>
                                <li>
                  <NavLink to="/" end className="hover:bg-transparent">
                   Blog  
                  </NavLink>
                </li>
                                <li>
                  <NavLink to="/" end className="hover:bg-transparent">
                   Pages  
                  </NavLink>
                </li>
                                <li>
                  <NavLink to="/" end className="hover:bg-transparent">
                   Contact 
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/register"
                    className="btn bg-[#3BB77E] text-white rounded-b-md font-semibold mt-2"
                  >
                    Login
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex flex-1 justify-center">
            <ul className="menu menu-horizontal gap-8 items-center bg-transparent">
              <li className="group">
                <NavLink to="/" end className="hover:bg-transparent">
                  <span className="relative inline-block text-base font-medium text-gray-700 hover:text-[#3BB77E] transition-colors">
                    About
                    <span className="absolute left-0 bottom-[-2px] h-[2px] bg-[#3BB77E] w-0 group-hover:w-full transition-all"></span>
                  </span>
                </NavLink>
              </li>
              <li className="group">
                <NavLink to="/" end className="hover:bg-transparent">
                  <span className="relative inline-block text-base font-medium text-gray-700 hover:text-[#3BB77E] transition-colors">
                    Shop 
                    <span className="absolute left-0 bottom-[-2px] h-[2px] bg-[#3BB77E] w-0 group-hover:w-full transition-all"></span>
                  </span>
                </NavLink>
              </li>
              <li className="group">
                <NavLink to="/" end className="hover:bg-transparent">
                  <span className="relative inline-block text-base font-medium text-gray-700 hover:text-[#3BB77E] transition-colors">
                    Mega Menu 
                    <span className="absolute left-0 bottom-[-2px] h-[2px] bg-[#3BB77E] w-0 group-hover:w-full transition-all"></span>
                  </span>
                </NavLink>
              </li>
              <li className="group">
                <NavLink to="/" end className="hover:bg-transparent">
                  <span className="relative inline-block text-base font-medium text-gray-700 hover:text-[#3BB77E] transition-colors">
                    Vendors 
                    <span className="absolute left-0 bottom-[-2px] h-[2px] bg-[#3BB77E] w-0 group-hover:w-full transition-all"></span>
                  </span>
                </NavLink>
              </li>
                            <li className="group">
                <NavLink to="/" end className="hover:bg-transparent">
                  <span className="relative inline-block text-base font-medium text-gray-700 hover:text-[#3BB77E] transition-colors">
                    Blog  
                    <span className="absolute left-0 bottom-[-2px] h-[2px] bg-[#3BB77E] w-0 group-hover:w-full transition-all"></span>
                  </span>
                </NavLink>
              </li>
                            <li className="group">
                <NavLink to="/" end className="hover:bg-transparent">
                  <span className="relative inline-block text-base font-medium text-gray-700 hover:text-[#3BB77E] transition-colors">
                    Pages  
                    <span className="absolute left-0 bottom-[-2px] h-[2px] bg-[#3BB77E] w-0 group-hover:w-full transition-all"></span>
                  </span>
                </NavLink>
              </li>
             <li className="group">
                <NavLink to="/" end className="hover:bg-transparent">
                  <span className="relative inline-block text-base font-medium text-gray-700 hover:text-[#3BB77E] transition-colors">
                    Contact 
                    <span className="absolute left-0 bottom-[-2px] h-[2px] bg-[#3BB77E] w-0 group-hover:w-full transition-all"></span>
                  </span>
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Desktop Register */}
          <div className="hidden lg:flex">
            <NavLink
              to="/"
              className="btn bg-[#3BB77E] text-white rounded-b-md font-semibold px-6"
            >
              Login
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
