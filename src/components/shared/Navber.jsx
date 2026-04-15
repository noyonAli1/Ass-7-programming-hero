"use client";
import { FiHome, FiClock, FiTrendingUp } from "react-icons/fi";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {

const pathName = usePathname();
 console.log("pathName:", pathName);
 

    const links = <>
      <li><Link className={pathName === "/" ? "bg-[#244D3F] text-white " : ""} href="/"> <FiHome className="text-xl" />Home</Link></li>
      <li><Link className={pathName === "/timeline" ? " bg-[#244D3F] text-white" : ""} href="/timeline"> <FiClock className="text-xl" /> Timeline</Link></li>
      <li><Link className={pathName === "/stats" ? " bg-[#244D3F] text-white" : ""} href="/stats">  <FiTrendingUp className="text-xl" /> Stats</Link></li>
     
    </>
    return (
        <div className="navbar bg-base-100 shadow-sm mx-w-[90%]">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="  menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow space-y-2">
                        {/* <li><a>Item 1</a></li> */}
                       {links}
                   
                    </ul>
                </div>
                <a className=" text-xl text-black lg:ml-[100px] md:ml-[230px] ml-8 text-[35px] font-bold ">Keen<span className="text-green-600">Keeper</span> </a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal text-black   px-1 gap-5 lg:ml-[500px] font-semibold">
                   {links}
                </ul>
            </div>
            
        </div>
    );
};

export default Navbar;