import React, { useState } from "react";
// import { useEffect } from "react";
import { BsList, BsX } from "react-icons/bs";
import { LiaHomeSolid } from "react-icons/lia";
import { PiNotepad } from "react-icons/pi";
import { GoTrophy } from "react-icons/go";
import { FiUser, FiAlertTriangle, FiXCircle } from "react-icons/fi";
import { LuLogOut } from "react-icons/lu";
import { CiCalendar, CiClock2, CiLocationOn } from "react-icons/ci";
import img from "../images/logo.png";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";

const Regdetails = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('');
  const location = useLocation();

  const currentStatus = location.state?.status || "Approved";

  const [registrationData, setRegistrationData] = useState({
    id: "1", 
    eventName: "Bharatanatyam",
    status: currentStatus, // This is now dynamic based on what you clicked
    date: "2025-01-15",
    time: "10:00 AM",
    location: "Main Auditorium",
    name: "Arun Kumar", 
    email: "arun@example.com",
    registeredOn: "2025-01-10"
  });

   const navItems = [
      { name: 'Home', icon: <LiaHomeSolid size={20} />, path: '/userhome' },
      { name: 'My Registrations', icon: <PiNotepad size={20} />, path: '/myreg' },
      { name: 'Leaderboard', icon: <GoTrophy size={20} />, path: '/leaderboard' },
      { name: 'Profile', icon: <FiUser size={20} />, path: '/prof' },
    ];

    const renderStatusSection = () => {
    switch (registrationData.status) {
      case 'Pending':
        return (
          <div className="bg-orange-50 rounded-xl p-10 flex flex-col items-center justify-center border border-orange-100/50 responsive-status-box"
          style={{marginLeft:'30px', marginRight:'30px', marginBottom:'30px'}}>
            <FiAlertTriangle className="text-yellow-400 mb-4" size={48}  style={{marginTop:'20px'}}/>
            <p className="text-gray-600 font-medium text-center max-w-sm leading-relaxed" style={{marginTop:'20px', marginBottom:'20px'}}>
              Your registration is pending approval.
            </p>
          </div>
        );
      case 'Rejected':
        return (
          <div className="bg-red-50 rounded-xl p-10 flex flex-col items-center justify-center border border-red-100 responsive-status-box"
           style={{marginLeft:'30px', marginRight:'30px', marginBottom:'30px'}}>
            <FiXCircle className="text-red-400 mb-4" size={48}  style={{marginTop:'20px'}}/>
            <p className="text-gray-600 font-medium text-center max-w-sm leading-relaxed"  style={{marginTop:'20px', marginBottom:'20px'}}>
              Your registration was not approved.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

    return (
    <div className="min-h-screen bg-[#fdf9f4]">
          <style>{`
            @media (max-width: 1024px) {
              .responsive-main { 
                margin-left: 0px !important; 
                padding: 20px !important; 
              }
              .responsive-card {
                padding: 30px 30px !important;
              }
              .responsive-header {
                flex-direction: column !important;
                align-items: center !important;
                text-align: center !important;
              }
              .responsive-header > div {
                margin-left: 0px !important;
              }
              .responsive-badge {
                margin-top: 10px !important;
                margin-right: 0px !important;
                margin-bottom: 50px !important;
              }
              .responsive-info-bar {
                margin-left: 0px !important;
                margin-right: 0px !important;
              }
              .responsive-info-item {
                margin-left: 0px !important;
              }
              .responsive-participant {
                margin-left: 0px !important;
              }
            }
            @media (max-width: 768px) {
              .nav-logo-text { font-size: 1.1rem !important; }
              .nav-logo-img { height: 1.8rem !important; width: 1.8rem !important; }
              .nav-left-box { margin-left: 10px !important; }
              .nav-right-box { margin-right: 15px !important; gap: 8px !important; }
              .mobile-footer-logout { 
                display: flex !important; 
                justify-content: flex-start !important; 
                padding: 20px 0px 40px 0px !important;
                border-top: 2.5px solid #cccccc !important; 
                margin-top: 60px !important;
              }
              .mobile-logout-btn-container {
                margin-left: 25px !important;
              }
            }
          `}</style>
    
          {/* Navigation - Single Correct Version */}
          <nav className="flex items-center justify-between px-4 md:px-8 h-16 bg-white shadow-md sticky top-0 z-[100] ">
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
                    <span className={activeItem === item.name ? "text-black font-bold" : "text-gray-500"}>
                      {item.name}
                    </span>
                  </button>
                </Link>
              ))}
            </div>
    
            <div className="flex items-center gap-6 nav-right-box" style={{ marginRight: '40px' }}>
              <div className="text-right">
                <p className="font-bold text-gray-800 leading-tight text-xs md:text-base">Arun Kumar</p>
                <p className="text-[10px] md:text-xs text-gray-500">Govt. Arts College</p>
              </div>
              <Link to='/home' className="hidden lg:flex">
                <button className="flex items-center gap-1 font-semibold" style={{ color: '#ef4444' }}>
                  <LuLogOut size={20} />
                  <span>Logout</span>
                </button>
              </Link>
              <button className="lg:hidden text-gray-800 z-[110]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <BsX size={30} /> : <BsList size={30} />}
              </button>
            </div>
    
            {/* Mobile Menu */}
            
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

          <main className="max-w-4xl min-h-screen mx-auto responsive-main" style={{marginTop:'100px', marginLeft:'300px', paddingBottom:'50px'}}>
            <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 border border-[#e6c49c] responsive-card">
          
              {/* Header & Status Badge */}
              <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-10 responsive-header" >
                <div style={{marginLeft:'30px' }}>
                  <h1 className="text-2xl md:text-3xl font-medium text-slate-700 leading-tight" style={{marginTop:'20px'}}>
                    {registrationData.eventName}
                  </h1>
                  <p className="text-slate-500 font-medium mt-2" style={{marginBottom:'30px'}}>
                    Registration ID: {registrationData.id}
                  </p>
                </div>
                <span className={`responsive-badge px-5 py-1.5 rounded-full text-sm font-medium tracking-wide flex items-center justify-center ${
                  registrationData.status === 'Approved' ? 'bg-green-100 text-green-700 border-2 border-green-300'  : 
                  registrationData.status === 'Pending' ? 'bg-orange-100 text-orange-600 border-2 border-orange-300' : 'bg-red-100 text-red-600 border-2 border-red-300'
                }`} style={{marginTop:'50px', marginRight:'25px', width:'100px', height:'30px', paddingTop:'2px'}}>
                  {registrationData.status}
                </span>
              </div>

              {/* Event Quick Info Bar */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 mb-10 mx-8 responsive-info-bar" style={{marginBottom:'20px'}}>
                <div className="flex items-center gap-4 responsive-info-item" style={{marginLeft:'30px', marginBottom:'20px'}}>
                  <div className="p-3 bg-slate-50 rounded-2xl text-slate-500"><CiCalendar size={25}/></div>
                  <div className="flex flex-col items-start">
                    <p className="text-[15px] tracking-widest text-slate-400 font-medium">Date</p>
                    <p className="font-bold text-slate-700">{registrationData.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 responsive-info-item" style={{marginBottom:'20px'}}>
                  <div className="p-3 bg-slate-50 rounded-2xl text-slate-500"><CiClock2 size={25}/></div>
                  <div className="flex flex-col items-start">
                    <p className="text-[15px] tracking-widest text-slate-400 font-medium">Time</p>
                    <p className="font-bold text-slate-700">{registrationData.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 responsive-info-item" style={{marginBottom:'20px'}}>
                  <div className="p-3 bg-slate-50 rounded-2xl text-slate-500"><CiLocationOn size={25}/></div>
                  <div className="flex flex-col items-start">
                    <p className="text-[15px] tracking-widest text-slate-400 font-medium">Venue</p>
                    <p className="font-bold text-slate-700">{registrationData.location}</p>
                  </div>
                </div>
              </div>

              <div style={{ borderBottom: '2px solid #e2e8f0', width: '95%', margin: '0 auto 40px auto' }}/>

              {/* Participant Information */}
              <div className="mb-12 responsive-participant" style={{marginLeft:'30px', marginTop:'20px', marginBottom:'40px'}}>
                <h2 className="text-lg font-medium text-slate-700 mb-6">Participant Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8" style={{marginTop:'20px'}}> 
                  <DetailItem label="Name" value={registrationData.name} />
                  <DetailItem label="Email" value={registrationData.email} />
                  <DetailItem label="Registered On" value={registrationData.registeredOn} />
                </div>
              </div>
              
              {renderStatusSection()}
            </div>
          </main>
    
          {/* Mobile Logout Footer */}
          <div className="mobile-footer-logout lg:hidden w-full">
            <Link to='/home' className="mobile-logout-btn-container">
              <button className="flex items-center gap-2 font-bold py-2" style={{ color: '#ef4444', background: 'transparent' }}>
                <LuLogOut size={22} style={{ color: '#ef4444' }} />
                <span style={{ color: '#ef4444' }}>Logout</span>
              </button>
            </Link>
          </div>
        </div>
  );
};

const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-sm text-slate-400 font-medium tracking-wider mb-1">{label}</p>
    <p className="text-lg font-medium text-slate-700">{value}</p>
  </div>
);

export default Regdetails;