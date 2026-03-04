import React, { useState } from "react";
import { useEffect } from "react";
import { BsList, BsX } from "react-icons/bs";
import { LiaHomeSolid } from "react-icons/lia";
import { PiNotepad } from "react-icons/pi";
import { GoTrophy } from "react-icons/go";
import { FiUser } from "react-icons/fi";
import { LuLogOut } from "react-icons/lu";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { CiCalendar, CiClock2, CiLocationOn } from "react-icons/ci";
import { LuUsers } from "react-icons/lu";
import img from "../images/logo.png";
import fash from "../images/fashionwalk.jpeg"
import { Link } from "react-router-dom";

// --- Sub-component ---
const DetailItem = ({ icon, label, value }) => (
  <div className="flex items-center gap-4" style={{ marginBottom: '25px' }}>
    <div 
      className="flex items-center justify-center rounded-2xl" 
      style={{ 
        backgroundColor: '#f9f1ec', 
        minWidth: '48px', 
        height: '48px',
        color: '#5c3f2f', 
        fontSize: '24px',
        flexShrink: 0 
      }}
    >
      {icon}
    </div>
    <div className="flex flex-col justify-center">
      <p style={{ 
        fontSize: '15px', 
        color: '#94a3b8', 
        fontWeight: '600',
        marginBottom: '2px', 
        letterSpacing: '0.05em'
      }}>
        {label}
      </p>
      <p style={{ 
        fontSize: '17px', 
        color: '#334155', 
        fontWeight: '700', 
        lineHeight: '1.2'
      }}>
        {value}
      </p>
    </div>
  </div>
);

const Fashion = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('');
  const [showToast, setShowToast] = useState(false);

   useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

  const handleRegister = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  const navItems = [
    { name: 'Home', icon: <LiaHomeSolid size={20} />, path: '/userhome' },
    { name: 'My Registrations', icon: <PiNotepad size={20} />, path: '/myreg' },
    { name: 'Leaderboard', icon: <GoTrophy size={20} />, path: '/leaderboard' },
    { name: 'Profile', icon: <FiUser size={20} />, path: '/prof' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @media (max-width: 1024px) {
          .responsive-side-margin { margin-left: 0px !important; }
          .responsive-main-flex { flex-direction: column !important; align-items: center !important; }
          .responsive-aside { margin-left: 0px !important; width: 100% !important; max-width: 400px; position: relative !important; }
        }
        @media (max-width: 768px) {
          .nav-logo-text { font-size: 1.1rem !important; }
          .nav-logo-img { height: 1.8rem !important; width: 1.8rem !important; }
          .nav-left-box { margin-left: 10px !important; }
          .nav-right-box { margin-right: 15px !important; gap: 8px !important; }
          .mobile-footer-logout { 
            display: flex !important; 
            padding: 20px 0px 40px 0px !important;
            border-top: 2.5px solid #cccccc !important; 
            margin-top: 60px !important;
          }
          .hero-container { height: 350px !important; }
          .hero-title { 
            font-size: 1.8rem !important; 
            margin-right: 20px !important; 
            line-height: 1.1 !important;
          }
        }
      `}</style>

      {/* Navigation */}
      <nav className="flex items-center justify-between px-4 md:px-8 h-16 bg-white shadow-md sticky top-0 z-[100]">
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

        {/* Mobile Menu Box */}
        {isMenuOpen && (
          <>
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm lg:hidden z-[101]" onClick={() => setIsMenuOpen(false)} />
            <div className="fixed top-20 right-4 w-64 bg-white shadow-2xl rounded-2xl z-[102] lg:hidden overflow-hidden">
              <div className="flex flex-col py-4 px-2" style={{marginTop:'20px', marginBottom:'10px', marginLeft:'20px'}}>
                {navItems.map((item) => (
                  <Link key={item.name} to={item.path} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 py-3 px-4 text-gray-800 hover:bg-gray-50 rounded-xl" style={{ marginBottom: '30px' }}>
                    <span className="text-black flex items-center justify-center">{item.icon}</span>
                    <span className="font-semibold text-[16px]">{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </nav>

      <div className="font-sans  min-h-screen relative">
        {/* Hero Section */}
        <div className="sticky top-16 w-full h-[500px] md:h-[600px] z-0 hero-container">
<img
  src={fash}
  alt="fashion"
  className="absolute inset-0 w-full h-full object-contain bg-black"
/>          <div className="absolute inset-0 bg-black/20"></div>
          {/* <div className="relative text-right text-white px-4 h-full flex flex-col justify-center">
            <h1 className="text-3xl md:text-6xl font-bold drop-shadow-lg text-[#daa520] hero-title" style={{ marginRight:'40px'}}>Faceart</h1>
          </div> */}
        </div>

        <div className="relative z-10 bg-gray-50  -mt-24 shadow-[0_-20px_50px_rgba(0,0,0,0.1)]">
          <div className="max-w-7xl mx-auto px-6 pb-20">
            <div className="flex flex-col lg:flex-row items-start responsive-main-flex">
              
              <div className="flex-1 space-y-8 responsive-side-margin" style={{marginLeft:'70px', marginTop:'50px'}}>
                <section className="bg-white p-8 rounded-xl border border-gray-100 shadow-lg">
                  <h2 className="text-2xl font-semibold mb-4 text-slate-800 pb-2" style={{marginLeft:'30px', marginTop:'20px'}}>About This Event</h2>
                  <p className="text-gray-600 leading-relaxed text-lg" style={{marginLeft:'30px', marginTop:'20px', marginBottom:'20px'}}> 
                    The Fashion Walk is a vibrant showcase of style, confidence, and creativity. 
                    Participants present unique looks on the runway, expressing personality through fashion and attitude.
                     This event celebrates individuality and stage presence.
                  </p>
                </section>

                <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg" style={{ marginTop: '50px' }}>
                  <h2 className="text-2xl font-semibold mb-4 text-slate-800 pb-2" style={{ marginLeft: '30px', marginTop: '20px' }}>Rules & Guidelines</h2>
                  <ul style={{ marginLeft: '30px', marginTop: '20px', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {['Each participant/team will be given a specific time limit', 'Participants must arrange their own costumes, accessories, and makeup', 'Judging will be based on confidence, walk, coordination, outfit, and stage presence', 'Judges will award scores based on both individual and group rounds', 'Use of props is not allowed unless approved by the organizers'].map((rule, i) => (
                      <li key={i} className="flex items-center text-gray-700 text-lg">
                        <IoMdCheckmarkCircleOutline style={{ marginRight: '12px', color: '#88604c', fontSize: '24px', flexShrink: 0 }} />
                        <span>{rule}</span> 
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg" style={{ marginTop: '50px', marginBottom:'50px' }}>
                  <h2 className="text-2xl font-semibold mb-4 text-slate-800 pb-2" style={{ marginLeft: '30px', marginTop: '20px' }}>Eligibility & Team Size</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div style={{ marginLeft: '30px', marginTop: '20px' }}>
                      <h4 className="text-lg font-medium tracking-wider">Eligibility</h4>
                      <p className="text-gray-700 font-normal" style={{marginTop:'10px'}}>Open to all college students</p>
                      <h4 className="text-lg font-medium tracking-wider" style={{marginTop:'20px'}}>Team Size</h4>
                      <p className="text-gray-700 font-normal" style={{marginTop:'10px', marginBottom:'20px'}}>Round 1: Individual participation<br></br>Round 2: Group Participation(maximum 4 members)</p>
                    </div>
                  </div>
                </section>
              </div>

              <aside className="w-full lg:w-80 lg:sticky lg:top-24 responsive-aside" style={{marginLeft:'200px', marginTop:'50px'}}>
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
                  <h2 className="text-xl font-bold mb-6 text-slate-800" style={{marginLeft:'30px', marginTop:'20px'}}>Event Details</h2>
                  <div className="space-y-6 mb-8" style={{marginLeft:'30px', marginTop:'20px'}}>
                    <DetailItem icon={<CiCalendar/>} label="Date" value="Wednesday, 4 Mar 2026" />
                    <DetailItem icon={<CiClock2/>} label="Time" value="10:00 AM" />
                    <DetailItem icon={<CiLocationOn/>} label="Venue" value="Main Auditorium " />
                    <DetailItem icon={<LuUsers strokeWidth={1}/>} label="Available Slots" value="20 of 30" />
                  </div>
                  <button onClick={handleRegister} className="text-white h-11 font-bold rounded-lg shadow-lg flex items-center justify-center" style={{backgroundColor:'#88604c', marginTop:'20px', marginBottom:'20px', marginLeft:'30px', width:'260px', color:'#ffffff'}}>
                    Register Now
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>

        {/* Success Toast (Restored Aligned Box) */}
        {showToast && (
          <div className="fixed bottom-6 right-6 z-[200]">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xl max-w-sm relative">
              <button onClick={() => setShowToast(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                <BsX size={20} />
              </button>
              <div className="pr-4" style={{marginLeft:'30px', marginTop:'10px', marginBottom:'10px'}}>
                <h3 className="text-slate-900 font-bold text-lg mb-1">Registration Submitted!</h3>
                <p className="text-gray-600 text-sm leading-relaxed" style={{marginTop:'10px'}}>
                  Your registration is pending approval. Check <Link to="/myreg" className="text-teal-600 font-semibold hover:underline">My Registrations</Link> for updates.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mobile-footer-logout lg:hidden w-full bg-white z-[110] relative">
          <Link to='/home' className="mobile-logout-btn-container" style={{marginLeft: '25px'}}>
            <button className="flex items-center gap-2 font-bold py-2" style={{ color: '#ef4444', background: 'transparent' }}>
              <LuLogOut size={22} />
              <span>Logout</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Fashion;