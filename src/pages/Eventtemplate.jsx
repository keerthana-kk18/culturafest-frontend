import React, { useState, useEffect } from "react";
import { useParams, Link } from 'react-router-dom';
import { eventdata } from '../data/eventdata'; 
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
import { useNavigate } from 'react-router-dom';
import axios from "axios";


const DetailItem = ({ icon, label, value }) => (
  <div className="flex items-center gap-4" style={{ marginBottom: '25px' }}>
    <div 
      className="flex items-center justify-center rounded-2xl" 
      style={{ backgroundColor: '#f9f1ec', minWidth: '48px', height: '48px', color: '#5c3f2f', fontSize: '24px', flexShrink: 0 }}
    >
      {icon}
    </div>
    <div className="flex flex-col justify-center">
      <p style={{ fontSize: '15px', color: '#94a3b8', fontWeight: '600', marginBottom: '2px', letterSpacing: '0.05em' }}>{label}</p>
      <p style={{ fontSize: '17px', color: '#334155', fontWeight: '700', lineHeight: '1.2' }}>{value}</p>
    </div>
  </div>
);

const Eventtemplate = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null); // Changed from static to state
  const [loading, setLoading] = useState(true); // Add loading state
  // const event = eventdata.find(e => e.id === eventId);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Home');

  const [showToast, setShowToast] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const navigate = useNavigate();
  
    const [user, setUser] = useState({ fullname: '', college: '' });
  
    useEffect(() => {
    const fetchUserData = () => {
      const savedUser = localStorage.getItem("studentUser");
      
      if (savedUser) {
        try {
          const userData = JSON.parse(savedUser);
          setUser({
            fullname: userData.fullname || userData.fullName || "User", 
            college: userData.college || "N/A"
          });
        } catch (error) {
          console.error("Error parsing user data:", error);
          navigate('/login');
        }
      } else {
        navigate('/login');
      }
    };

    fetchUserData();
  }, [navigate]);
  

  useEffect(() => { window.scrollTo(0, 0)
    const getEventData = async () => {
      try {
        setLoading(true);
        // Fetch the specific event from your backend using the ID
        const response = await fetch(`http://localhost:4000/api/events/${eventId}`);
        const data = await response.json();
        
        if (data.success) {
          setEvent(data.event);
        }
      } catch (error) {
        console.error("Error fetching event details:", error);
      } finally {
        setLoading(false);
      }
    };

    getEventData();
  }, [eventId]);

  // Handle Loading and Error states
  if (loading) return <div className="p-20 text-center text-2xl">Loading event details...</div>

  if (!event) return <div className="p-20 text-center text-2xl">Event Not Found</div>;

  const navItems = [
    { name: 'Home', icon: <LiaHomeSolid size={20} />, path: '/userhome' },
    { name: 'My Registrations', icon: <PiNotepad size={20} />, path: '/myreg' },
    { name: 'Leaderboard', icon: <GoTrophy size={20} />, path: '/leaderboard' },
    { name: 'Profile', icon: <FiUser size={20} />, path: '/prof' },
  ];

  const handleRegister = async () => {
  try {
    const savedUser = localStorage.getItem("studentUser");
    if (!savedUser) {
      alert("Please login first");
      navigate('/login');
      return;
    }

    const userData = JSON.parse(savedUser);
    const userId = userData.id || userData._id;

    setIsRegistering(true); // 1. Start Loading

    const response = await axios.post("http://localhost:4000/api/students/register-event", {
      studentId: userId,
      eventId: eventId 
    });

    if (response.data.success) {
      // 2. Success Feedback
      setShowToast(true); 
      // The toast stays on screen to tell the user it worked.
      // We only navigate away after 3 seconds so they can read it.
      setTimeout(() => {
        setShowToast(false);
        navigate("/myreg"); 
      }, 3000);
    }
  } catch (error) {
    // 3. Error Feedback
    console.error("Registration failed", error);
    alert(error.response?.data?.message || "Registration failed. Please try again.");
  } finally {
    setIsRegistering(false); // 4. Stop Loading
  }
};

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @media (max-width: 1024px) {
          .responsive-side-margin { margin-left: 0px !important; }
          .responsive-main-flex { flex-direction: column !important; align-items: center !important; }
          .responsive-aside { margin-left: 0px !important; width: 100% !important; max-width: 400px; position: relative !important; }
        }
        @media (max-width: 768px) {
          .nav-logo-container { margin-left: 20px !important; gap: 4px !important; }
          .nav-logo-text { font-size: 0.9rem !important; }
          .nav-logo-img { height: 1.4rem !important; width: 1.4rem !important; }
          
          /* Smaller Name and College text as requested */
          .user-name-text { font-size: 0.7rem !important; }
          .user-college-text { font-size: 0.5rem !important; line-height: 1 !important; max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          
          .mobile-footer-logout { 
             display: flex !important; 
             padding: 20px 0px 40px 0px !important; 
             border-top: 2.5px solid #cccccc !important; 
             margin-top: 60px !important; 
             background-color: white;
          }
        }
      `}</style>

      {/* --- NAVBAR --- */}
      <nav className="flex items-center justify-between px-4 md:px-8 h-16 bg-white shadow-md sticky top-0 z-[100]">
        {/* Logo Section */}
        <div className="flex items-center gap-2 nav-logo-container" style={{ marginLeft: '30px' }}>
          <div className="h-10 w-10 overflow-hidden rounded-xl nav-logo-img">
            <img src={img} alt="Logo" className="h-full w-full object-cover" />
          </div>
          <span className="text-2xl font-bold text-gray-800 nav-logo-text">CulturaFest</span>
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center gap-8 font-medium" style={{ marginLeft: '120px' }}>
          {navItems.map((item) => (
            <Link key={item.name} to={item.path} onClick={() => setActiveItem(item.name)}>
              <div className="flex items-center gap-2 transition-all">
                <span className={activeItem === item.name ? "text-black" : "text-gray-500"}>{item.icon}</span>
                <span className={activeItem === item.name ? "text-black font-bold" : "text-gray-500 font-normal"}>
                  {item.name}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* User and Toggle Section */}
        <div className="flex items-center gap-3 md:gap-6" style={{ marginRight: '40px' }}>
          <div className="flex flex-col items-center justify-center text-center">
    {/* REPLACED "janvi" with {user.fullname} */}
    <p className="font-bold text-gray-900 leading-tight user-name-text">
      {user.fullname || "Loading..."}
    </p>
    
    {/* REPLACED hardcoded college with {user.college} */}
    <p className="text-[11px] text-gray-500 user-college-text">
      {user.college}
    </p>
  </div>
          
          <Link to='/home' className="hidden lg:flex">
            <button className="flex items-center gap-1 font-bold" style={{ color: '#ef4444' }}>
              <LuLogOut size={20} />
              <span>Logout</span>
            </button>
          </Link>

          {/* TOGGLE BUTTON: Icon swaps between List and X based on state */}
          <button 
            className="lg:hidden text-gray-800 flex items-center justify-center" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ width: '40px', height: '40px', position: 'relative', zIndex: 110 }}
          >
            {isMenuOpen ? <BsX size={38} color="black" /> : <BsList size={30} />}
          </button>
        </div>

        {/* Mobile Sidebar Drawer */}
        {isMenuOpen && (
          <>
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm lg:hidden z-[101]" onClick={() => setIsMenuOpen(false)} />
            <div className="fixed top-20 right-4 w-64 bg-white shadow-2xl rounded-2xl z-[102] lg:hidden overflow-hidden border border-gray-100">
              <div className="flex flex-col py-4 px-2" style={{marginTop:'20px', marginBottom:'10px', marginLeft:'20px'}}>
                {navItems.map((item) => (
                  <Link key={item.name} to={item.path} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 py-3 px-4 text-gray-800" style={{ marginBottom: '30px' }}>
                    <span className="text-black">{item.icon}</span>
                    <span className="font-semibold text-[16px]">{item.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </nav>

      {/* --- CONTENT (RESTORED EXACTLY) --- */}
      <div className="font-sans min-h-screen relative">
        <div className="sticky top-16 w-full h-[500px] md:h-[600px] z-0">
          <img src={`http://localhost:4000/${event.detailPosterPath?.replace(/\\/g, '/')}`} alt={event.eventName} className="absolute inset-0 w-full h-full object-contain bg-black" />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        <div className="relative z-10 bg-gray-50 -mt-24 shadow-[0_-20px_50px_rgba(0,0,0,0.1)]">
          <div className="max-w-7xl mx-auto px-6 pb-20">
            <div className="flex flex-col lg:flex-row items-start responsive-main-flex">
              
              <div className="flex-1 space-y-8 responsive-side-margin" style={{marginLeft:'70px', marginTop:'50px'}}>
                <section className="bg-white p-8 rounded-xl border border-gray-100 shadow-lg">
                  <h2 className="text-2xl font-semibold mb-4 text-slate-800" style={{marginLeft:'30px', marginTop:'20px', marginBottom:'20px'}}>About {event.eventName}</h2>
                  <p className="text-gray-600 leading-relaxed text-lg" style={{marginLeft:'30px', marginBottom:'30px'}}>{event.about}</p>
                </section>

                <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg" style={{ marginTop: '50px' }}>
                  <h2 className="text-2xl font-semibold mb-4 text-slate-800" style={{ marginLeft: '30px', marginTop: '20px', marginBottom:'20px' }}>Rules & Guidelines</h2>
                  <ul style={{ marginLeft: '30px', marginBottom: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {event.rules && event.rules.map((rule, i) => (
                      <li key={i} className="flex items-center text-gray-700 text-lg">
                        <IoMdCheckmarkCircleOutline style={{ marginRight: '12px', color: '#88604c', fontSize: '24px' }} />
                        <span>{rule}</span> 
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg" style={{ marginTop: '50px', marginBottom:'50px' }}>
                  <h2 className="text-2xl font-semibold mb-4 text-slate-800" style={{ marginLeft: '30px', marginTop: '20px' }}>Eligibility & Team Size</h2>
                  <div style={{ marginLeft: '30px', marginTop: '20px' }}>
                    <h4 className="text-lg font-medium tracking-wider">Eligibility</h4>
                    <p className="text-gray-700 font-normal" style={{marginTop:'10px'}}>{event.eligibility}</p>
                    <h4 className="text-lg font-medium tracking-wider" style={{marginTop:'20px'}}>Team Size</h4>
                    <p className="text-gray-700 font-normal" style={{marginTop:'10px', marginBottom:'20px'}}>Max {event.maxTeamSize} members</p>
                  </div>
                </section>
              </div>

              <aside className="w-full lg:w-80 lg:sticky lg:top-24 responsive-aside" style={{marginLeft:'200px', marginTop:'50px'}}>
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg">
                  <h2 className="text-xl font-bold mb-6 text-slate-800" style={{marginLeft:'30px', marginTop:'20px'}}>Event Details</h2>
                  <div className="space-y-6 mb-8" style={{marginLeft:'30px'}}>
                    <DetailItem icon={<CiCalendar/>} label="Date" value={event.date} />
                    <DetailItem icon={<CiClock2/>} label="Time" value={event.time} />
                    <DetailItem icon={<CiLocationOn/>} label="Venue" value={event.venue} />
                    <DetailItem icon={<LuUsers strokeWidth={1}/>} label="Available Slots" value={event.maxSlots} />
                  </div>
                  <button onClick={handleRegister} disabled={isRegistering}className={`text-white h-11 font-bold rounded-lg shadow-lg flex items-center justify-center transition-all duration-200 
    ${isRegistering ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#88604c] hover:scale-105 active:scale-95'}`} style={{backgroundColor:'#88604c', marginLeft:'30px', width:'260px', color:'#ffffff', marginBottom:'30px'}} 
                  >
                   {isRegistering ? (
    <div className="flex items-center gap-2">
      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      <span>Processing...</span>
    </div>
  ) : (
    "Register Now"
  )}
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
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

        <div className="mobile-footer-logout lg:hidden w-full relative">
          <Link to='/home' style={{marginLeft: '25px'}}>
            <button className="flex items-center gap-2 font-bold py-2" style={{ color: '#ef4444' }}>
              <LuLogOut size={22} />
              <span>Logout</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Eventtemplate;