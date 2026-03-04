import React, { useState } from "react";
import img from "../images/logo.png";
import { FiMenu, FiX } from "react-icons/fi";
import { GoCalendar } from "react-icons/go";
import { FiUsers } from "react-icons/fi";
import { GoTrophy } from "react-icons/go";
import { FaRegStar } from "react-icons/fa";
import { LuSparkles } from "react-icons/lu";
import { Link } from "react-router-dom";

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const StatCard = ({ Icon, value, label }) => (
    <div className="bg-[#FFFFF0] h-48 p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col items-center justify-center transition-transform hover:scale-105">
      <Icon className="text-[#88604c] mb-3" size={32} />
      <span className="text-3xl font-bold text-slate-800">{value}</span>
      <span className="text-gray-400 text-sm font-medium">{label}</span>
    </div>
  );

  return (
    <>
      {/* NAVBAR */}
      <nav className="sticky top-0 z-[100] w-full bg-white shadow-lg">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between h-16 px-4 sm:px-8 md:px-16" style={{marginLeft:'50px'}}>
          {/* LEFT: Logo */}
          <div className="flex items-center gap-2 md:ml-[50px]">
            <div className="h-10 w-10 overflow-hidden rounded-xl">
              <img src={img} alt="Logo" className="h-full w-full object-cover" />
            </div>
            <span className="text-2xl font-bold text-slate-900">CulturaFest</span>
          </div>

          {/* CENTER: Desktop Links */}
          <div className="hidden md:flex items-center gap-10 text-lg font-medium text-slate-500">
            <a href="#" className="hover:text-black transition">Events</a>
            <a href="#" className="hover:text-black transition">About</a>
            <a href="#" className="hover:text-black transition">Contact</a>
          </div>

          {/* RIGHT: Buttons (Desktop) + Toggle (Mobile) */}
          <div className="flex items-center gap-4">
            {/* DESKTOP BUTTONS */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/login">
              <button className="rounded-lg w-[100px] h-[40px] font-semibold text-slate-800  border-2 border-[#88604c]" style={{backgroundColor:'#FFFFF0'}}>
                Login
              </button>
              </Link>
              <button 
                className="rounded-lg w-[100px] h-[40px] font-semibold text-white" 
                style={{ backgroundColor: "#88604c", color: "white" }}
              >
                Register
              </button>
            </div>

            {/* MOBILE TOGGLE BOX */}
            <button 
              className="md:hidden flex items-center justify-center text-black mr-2 w-12 h-12 border-[1px] border-black rounded-lg bg-white" 
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        {menuOpen && (
          <div className="absolute top-16 left-0 w-full bg-white shadow-xl z-[110] md:hidden border-t border-gray-100">
            <div className="flex flex-col items-center gap-6 py-8 text-xl font-semibold text-slate-700">
              <a href="#" onClick={() => setMenuOpen(false)}>Events</a>
              <a href="#" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#" onClick={() => setMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO CONTENT */}
      <div className="min-h-screen bg-[#e4d1c7] flex flex-col items-center pt-10 p-4 font-sans">
        <div className="max-w-5xl w-full flex flex-col items-center text-center">
          
          {/* MOBILE BUTTONS (Displayed below Navbar on phone) */}
          <div className="md:hidden flex flex-row items-center justify-center gap-4 mt-10 mb-4">
            <Link to="/login">

            <button className="rounded-lg w-[100px] h-[40px] font-semibold text-slate-800 border-2 border-[#88604c]" style={{backgroundColor:'#FFFFF0'}}>
              Login
            </button>
            </Link>
            <Link to="/reg">
            <button 
              className="rounded-lg w-[100px] h-[40px] font-semibold text-white" 
              style={{ backgroundColor: "#88604c", color: "white" }}
            >
              Register
            </button></Link>
          </div>

          <div className="inline-flex items-center justify-center gap-2 bg-[#fff1e6] text-[#f97316] px-4 py-1.5 rounded-full text-sm font-semibold mb-8 shadow-lg w-40 h-7" style={{marginTop:'50px'}}>
            <LuSparkles className="text-orange-400" />
            <span>March 2-5, 2026</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800 tracking-tight mb-2 mx-auto" style={{marginTop:'20px'}}>
            Kannur University
          </h1>
          <h2 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight mx-auto">
            <span className="text-[#6d4f40]">Cultural</span>{" "}
            <span className="bg-gradient-to-r from-[#6f4733] via-[#8b5e3c] to-[#c27a56] bg-clip-text text-transparent">
              Fest 2026
            </span>
          </h2>

          <p className="text-gray-500 text-lg md:text-xl max-w-3xl mb-12 leading-relaxed mx-auto text-center" style={{marginTop:'30px'}}>
            Celebrate talent, creativity, and culture. Join thousands of students from 
            colleges across Kerala in the biggest cultural extravaganza of the year.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mx-auto w-full" style={{marginTop:'70px'}}>
            <StatCard Icon={GoCalendar} value="50+" label="Events" />
            <StatCard Icon={FiUsers} value="2000+" label="Participants" />
            <StatCard Icon={GoTrophy} value="₹10L+" label="Prizes Worth" />
            <StatCard Icon={FaRegStar} value="30+" label="Colleges" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;