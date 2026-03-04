import React, { useState, useEffect } from "react";
import { BsArrowLeft, BsList, BsX } from "react-icons/bs";
import { CiCalendar, CiClock2, CiLocationOn } from "react-icons/ci";
import { IoEyeOutline } from "react-icons/io5";
import { LiaHomeSolid } from "react-icons/lia";
import { PiNotepad } from "react-icons/pi";
import { GoTrophy } from "react-icons/go";
import { FiUser } from "react-icons/fi";
import { LuLogOut } from "react-icons/lu";
import img from "../images/logo.png";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";

const registrations = [
  { id: 1, title: "Classical Dance Competition", date: "2025-01-15", time: "10:00 AM", location: "Main Auditorium", registeredOn: "2025-01-10", status: "Approved" },
  { id: 2, title: "Classical Dance Competition", date: "2025-01-15", time: "10:00 AM", location: "Main Auditorium", registeredOn: "2025-01-11", status: "Pending" },
  { id: 3, title: "Classical Dance Competition", date: "2025-01-15", time: "10:00 AM", location: "Main Auditorium", registeredOn: "2025-01-11", status: "Rejected" },
];

const statusStyles = {
  Approved: "bg-green-100 text-green-700 border-2 border-green-300",
  Pending: "bg-[#fffacd] text-yellow-500 border-2 border-yellow-300",
  Rejected: "bg-[#f8dada] text-red-400 border-2 border-red-300"
};

const Myregistration = () => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState('My Registrations');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [user, setUser] = useState({ fullname: '', college: '' });
  const [userRegistrations, setUserRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      // 1. Get the stored string
      const savedUser = localStorage.getItem("studentUser");
      
      if (savedUser) {
        // 2. Convert string back to a Javascript Object
        const userData = JSON.parse(savedUser);
        
        // 3. Update the state with the actual logged-in user's data
        setUser({
          fullname: userData.fullname,
          college: userData.college
        });
      } else {
        // If no user is found in storage, send them back to login
        navigate('/login');
      }
    }, [navigate]);

 useEffect(() => {
  const fetchRegistrations = async () => {
    const savedUser = localStorage.getItem("studentUser");
    if (!savedUser) return;

    const userData = JSON.parse(savedUser);
    // Use .id because that's how your login controller sends it
    const userId = userData.id || userData._id; 

    try {
      setLoading(true);
      // Change 'student' to 'students' to match server.js
      const response = await axios.get(`http://localhost:4000/api/students/registrations/${userId}`);
      
      if (response.data.success) {
        setUserRegistrations(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching registrations:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchRegistrations();
}, [navigate]);


  const navItems = [
    { name: 'Home', icon: <LiaHomeSolid size={20} />, path: '/userhome' },
    { name: 'My Registrations', icon: <PiNotepad size={20} />, path:'/myreg' },
    { name: 'Leaderboard', icon: <GoTrophy size={20} />, path:'/leaderboard' },
    { name: 'Profile', icon: <FiUser size={20} />, path:'/prof' },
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
          
          .card-main { flex-direction: column !important; padding: 20px !important; height: auto !important; }
          .card-left { margin-left: 0px !important; }
          .card-right { margin-right: 0px !important; margin-top: 20px !important; width: 100% !important; justify-content: space-between !important; }
          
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

      {/* Navigation */}
      <nav className="flex items-center justify-between px-4 md:px-8 h-16 bg-white shadow-md sticky top-0 z-50">
        <div className="flex items-center gap-2 nav-left-box" style={{ marginLeft: '30px' }}>
          <div className="h-10 w-10 overflow-hidden rounded-xl nav-logo-img">
            <img src={img} alt="Logo" className="h-full w-full object-cover" />
          </div>
          <span className="text-2xl font-bold text-gray-800 nav-logo-text">CulturaFest</span>
        </div>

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

        <div className="flex items-center gap-10" style={{ marginRight: '40px' }}>
            <div className="text-right">
              <p className="font-bold text-gray-800 leading-tight">{user.fullname || "Loading..."}</p>
              <p className="text-xs text-gray-500">{user.college}</p>
            </div>
          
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

      <div className="res-container" style={{ marginLeft: '130px', marginRight: '130px' }}>
        <Link to='/userhome'>
          <div className="flex items-center text-gray-600 mb-6 cursor-pointer" style={{ marginTop: '40px' }}>
            <BsArrowLeft size={18} className="mr-2" />
            <span className="text-sm">Back to Home</span>
          </div>
        </Link>

        <h1 className="text-3xl font-bold text-gray-900" style={{ marginTop: '40px' }}>My Registrations</h1>
        <p className="text-gray-500 mt-1 mb-8">View all your event registrations</p>

        <div className="flex flex-col gap-[20px]" style={{ marginTop: '40px' }}>
          {loading ? (
           <p style={{ marginLeft: '30px' }}>Loading registrations...</p>
          ) :userRegistrations.length===0?(
            <p style={{marginLeft:'30px'}}>No registrations found</p>
          ) : userRegistrations.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-6 min-h-[130px] flex justify-between items-center hover:shadow-xl transition-shadow duration-300 card-main">
              <div className="card-left" style={{ marginLeft: '30px' }}>
                <h2 className="text-lg font-semibold text-gray-900">{item.event?.eventName || "Event Name N/A"}</h2>
                <div className="flex flex-wrap items-center text-sm mt-2 gap-4">
                  <span className="flex items-center text-gray-500"><CiCalendar size={18} className="mr-1" style={{color:'#c0c0c0'}}/>{item. event?.date}</span>
                  <span className="flex items-center text-gray-500"><CiClock2 size={18} className="mr-1" style={{color:'#c0c0c0'}}/>{item.event?.time}</span>
                  <span className="flex items-center text-gray-500"><CiLocationOn size={18} className="mr-1" style={{color:'#c0c0c0'}}/>{item.event?.venue}</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">Registered on: {new Date(item.createdAt).toLocaleDateString()}</p>
              </div>

              <div className="flex items-center card-right" style={{ gap: '30px', marginRight: '40px' }}>
                <span className={`w-24 h-8 flex items-center justify-center rounded-full text-sm font-medium ${statusStyles[item.status] || statusStyles.Pending}`}>
                  {item.status}
                </span>
                
                {/* JUST ADDED: state property to pass the status to the Regdetails page */}
                <Link to='/regd' state={{ regId: item._id }}>
                  <button 
                    className="w-40 h-10 flex items-center justify-center border rounded-lg bg-[#f3f4f6] hover:bg-gray-200 active:scale-105 transition-all font-bold text-sm shadow-sm"
                    style={{ gap: '8px', border: '1px solid #d1d5db' }}
                  >
                    <IoEyeOutline size={18} />
                    <span>View Details</span>
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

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
  );
};

export default Myregistration;