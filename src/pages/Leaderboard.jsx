import React,{useState} from 'react'
import { BsArrowLeft, BsList, BsX } from "react-icons/bs";
import { LiaHomeSolid } from "react-icons/lia";
import { PiNotepad } from "react-icons/pi";
import { GoTrophy } from "react-icons/go";
import { FiUser } from "react-icons/fi";
import { LuLogOut } from "react-icons/lu";
import img from "../images/logo.png";
import { Link } from "react-router-dom";


const Leaderboard = () => {
    const [activeItem, setActiveItem] = useState('Leaderboard');
      const [isMenuOpen, setIsMenuOpen] = useState(false);

      const navItems = [
          { name: 'Home', icon: <LiaHomeSolid size={20} />, path: '/userhome' },
          { name: 'My Registrations', icon: <PiNotepad size={20} /> },
          { name: 'Leaderboard', icon: <GoTrophy size={20} /> },
          { name: 'Profile', icon: <FiUser size={20} /> },
        ];
  return (
   <div className="min-h-screen bg-white">
      <style>{`
        @media (max-width: 768px) {
          .res-container { margin-left: 20px !important; margin-right: 20px !important; }
          .nav-logo-text { font-size: 1.1rem !important; }
          .nav-logo-img { height: 1.8rem !important; width: 1.8rem !important; }
          .nav-left-box { margin-left: 10px !important; }
          .nav-right-box { margin-right: 15px !important; gap: 8px !important; }
       
          .mobile-footer-logout { 
            display: flex !important; 
            justify-content: flex-start !important; 
            padding: 20px 0px 40px 0px !important;
            border-top: 2.5px solid #cccccc !important; 
            box-shadow: 0 25px 30px -5px rgba(0, 0, 0, 0.15) !important;
            margin-top: 60px !important;
          }
          .mobile-logout-btn-container {
            margin-left: 25px !important;
          }
        }
      `}</style>

       <nav className="flex items-center justify-between px-4 md:px-8 h-16 bg-white shadow-md sticky top-0 z-50">
        <div className="flex items-center gap-2 nav-left-box" style={{ marginLeft: '30px' }}>
          <div className="h-10 w-10 overflow-hidden rounded-xl nav-logo-img">
            <img src={img} alt="Logo" className="h-full w-full object-cover" />
          </div>
          <span className="text-2xl font-bold text-gray-800 nav-logo-text">CulturaFest</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 font-medium">
          {navItems.map((item) => (
            <Link key={item.name} to={item.path || "#"}>
              <button
                onClick={() => setActiveItem(item.name)}
                className="flex items-center gap-2 text-gray-500 outline-none hover:scale-105 transition-all"
              >
                {item.icon}
                <span className={activeItem === item.name ? "text-black font-bold" : "text-gray-500"}>{item.name}</span>
              </button>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6 nav-right-box" style={{ marginRight: '40px' }}>
          <div className="text-right">
            <p className="font-bold text-gray-800 leading-tight text-xs md:text-base">Arun Kumar</p>
            <p className="text-[10px] md:text-xs text-gray-500">Govt. Arts College</p>
          </div>
          
          {/* Desktop Logout - Unified Red */}
          <Link to='/home' className="hidden lg:flex">
            <button className="flex items-center gap-1 font-semibold" style={{ color: '#ef4444' }}>
              <LuLogOut size={20} style={{ color: '#ef4444' }} />
              <span>Logout</span>
            </button>
          </Link>

          <button className="lg:hidden text-gray-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <BsX size={26} /> : <BsList size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile Toggle Menu - Added Hover Scale & Fixed Spacing */}
      {isMenuOpen && (
        <div className="lg:hidden px-4 py-4">
          <div 
            className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col"
            style={{ paddingTop: '20px', paddingBottom: '20px' }}
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link 
                  key={item.name} 
                  to={item.path || "#"} 
                  onClick={() => setIsMenuOpen(false)} 
                  className="flex items-center gap-4 p-5 mx-2 text-gray-700 font-medium rounded-xl transition-all 
                             hover:scale-[1.03] hover:bg-gray-50 hover:translate-x-1
                             active:shadow-lg active:bg-gray-100 active:scale-[0.98] outline-none"
                >
                  <span className="text-gray-500">{item.icon}</span>
                  <span className="text-lg">{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Content Body */}
      <div className="res-container" style={{ marginLeft: '130px', marginRight: '130px' }}>
        <Link to='/userhome'>
          <div className="flex items-center text-gray-600 mb-6 cursor-pointer" style={{ marginTop: '40px' }}>
            <BsArrowLeft size={18} className="mr-2" />
            <span className="text-sm">Back to Home</span>
          </div>
        </Link>
 

        <div className="mobile-footer-logout lg:hidden w-full">
          <Link to='/home' className="mobile-logout-btn-container">
            <button className="flex items-center gap-2 font-bold py-2" style={{ color: '#ef4444', background: 'transparent' }}>
              <LuLogOut size={22} style={{ color: '#ef4444' }} />
              <span style={{ color: '#ef4444' }}>Logout</span>
            </button>
          </Link>
        </div>
    </div>
    </div>
  )
}

export default Leaderboard