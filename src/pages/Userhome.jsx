import React, { useState,useEffect } from 'react';
import img from "../images/logo.png";
import img2 from "../images/faceart.jpeg";
import img3 from "../images/fashion.jpeg";
import { LiaHomeSolid } from "react-icons/lia";
import { PiNotepad } from "react-icons/pi";
import { GoTrophy } from "react-icons/go";
import { FiUser } from "react-icons/fi";
import { LuLogOut } from "react-icons/lu";
import { CiSearch } from "react-icons/ci";
import { LuSparkles } from "react-icons/lu";
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { eventdata } from '../data/eventdata';

 const EventCard = ({ image,title, category, date, time, location, slots, registrations, total, description, path }) => {
  const progress = (registrations / total) * 100;
  const navigate = useNavigate();

  


  
 

  return (
    <div className="w-82 bg-white rounded-3xl p-5 shadow-2xl border border-gray-100 hover:shadow-xl hover:scale-[1.02] transform transition-all duration-300">
  {/* Image Container */}
  <div className="relative w-full h-80 bg-gray-100 rounded-2xl mb-5 flex items-center justify-center overflow-hidden">
    {/* Badges - Added z-10 to keep them above the image */}
    {/* <div className="w-20 h-6 absolute top-3 left-3 z-10 bg-[#fde7da] text-[#f97316] px-3 py-1 rounded-full text-xs font-bold flex items-center justify-center">
      {category}
    </div> */}
    <div className="w-20 h-6 absolute top-3 right-3 z-10 bg-[#313433] text-white px-3 py-1 rounded-full text-xs font-bold flex items-center justify-center">
      Upcoming
    </div>

    {/* The Corrected Image Tag */}
    {/* Use the 'image' prop here */}
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
  </div>

  {/* Content */}
<h3 className="text-2xl font-bold text-black hover:text-[#88604c] transition-colors duration-300 mb-2" style={{marginTop:'20px', marginLeft:'20px'}}>
  {title}
</h3>  <p className="text-gray-500 text-sm mb-4 line-clamp-2" style={{marginBottom:'20px', marginLeft:'20px'}}>{description}</p>
  
  <div className="space-y-2 mb-6 text-gray-600 text-sm font-medium" style={{marginLeft:'20px', marginBottom:'20px'}}>
    <div>📅 {date}</div>
    <div>🕒 {time}</div>
    <div>📍 {location}</div>
    <div>👥 {slots}</div>
  </div>

  {/* Progress Bar */}
  <div className="mb-6">
    <div className="flex justify-between text-sm text-gray-400 mb-2 font-semibold" style={{marginLeft:'20px', marginBottom:'10px', marginRight:'20px'}}>
      <span>Registrations</span>
      <span>{registrations}/{total}</span>
    </div>
    <div className="w-72 bg-gray-100 h-2 rounded-full overflow-hidden" style={{marginLeft:'20px'}}>
      <div 
        className="h-full bg-gradient-to-r from-[#4b2e1f] via-[#8b5e3c] to-[#dfaa79] transition-all duration-500" 
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  </div>

  <button onClick={() => navigate(path)} className="w-72 h-10 py-3 rounded-xl font-bold text-white bg-[#8c6551] hover:-translate-y-0.5 active:scale-95 transition-all shadow-lg hover:shadow-md" style={{marginTop:'20px', backgroundColor:'#7a5644', color:'#ffffff', marginLeft:'20px', marginBottom:'20px'}}>
  View Details
</button>
</div>
  );
};


const Userhome = () => {
  const [activeItem, setActiveItem] = useState('Home');
  const [activeCategory, setActiveCategory] = useState('All');
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  const [user, setUser] = useState({ fullname: '', college: '' });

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
    const fetchEvents = async () => {
      try {
        const response = await fetch('http://localhost:4000/api/events/all');
        const data = await response.json();
        if (data.success) {
          setEvents(data.events); 
        }
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };
    fetchEvents();
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.2, duration: 0.6, ease: "easeOut" }
    })
  };

  const navItems = [
    { name: 'Home', icon: <LiaHomeSolid size={20} />,path: '/userhome' },
    { name: 'My Registrations', icon: <PiNotepad size={20}/>,path: '/myreg' },
    { name: 'Leaderboard', icon: <GoTrophy size={20} />, path:'/leaderboard' },
    { name: 'Profile', icon: <FiUser size={20} />, path:'/prof' },
  ];

  const categories = [
    'All', 'Dance', 'Music', 'Art', 'Fashion'
  ];

  return (
    <>
      <div className="min-h-screen">
        {/* Navigation Bar - Keeping your original alignment */}
        <nav className="flex items-center justify-between px-8 h-16 bg-white/80 backdrop-blur-md shadow-lg">
          <div className="flex items-center gap-2" style={{ marginLeft: '30px' }}>
            <div className="h-10 w-10 overflow-hidden rounded-xl">
              <img src={img} alt="Logo" className="h-full w-full object-cover" />
            </div>
            <span className="text-2xl font-bold text-gray-800">CulturaFest</span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium">
  {navItems.map((item) => (
    <Link  key={item.name} to={item.path}>
    <button
      onClick={() => setActiveItem(item.name)}
      // Removed the conditional color logic to keep it 'text-gray-500' always
      // Added transition-transform for a smoother scaling effect
      className={`flex items-center gap-2 text-gray-500 outline-none transition-all duration-200 
        hover:scale-105 
        active:scale-90`} 
    >
      {item.icon}
      <span className={activeItem === item.name ? "text-black" : "text-gray-500"}>
        {item.name}
      </span>
    </button>
    </Link>
  ))}
</div>

          <div className="flex items-center gap-10" style={{ marginRight: '40px' }}>
            <div className="text-right">
              <p className="font-bold text-gray-800 leading-tight">{user.fullname || "Loading..."}</p>
              <p className="text-xs text-gray-500">{user.college}</p>
            </div>
            <Link to='/home'>
            <button className="flex items-center gap-1 font-semibold hover:opacity-80 transition-opacity" style={{ color: '#ef4444' }}>
              <LuLogOut size={20} />
              <span>Logout</span>
            </button>
            </Link>
          </div>
        </nav>

        {/* Hero Section - Removed min-h so it doesn't push filters too far */}
        <main className="flex flex-col items-center justify-center px-4 text-center bg-[#fff1e6] pb-20">
          <motion.div 
            variants={fadeInUp} initial="hidden" animate="visible" custom={0}
            className="bg-[#fde7da] text-[#f97316] px-4 py-1.5 rounded-full flex items-center gap-2 mb-8 border border-[#fad8c5] w-72 h-7" 
            style={{ marginTop: '60px' }}
          >
            <LuSparkles className="text-orange-400" style={{ marginLeft: '13px' }} />
            <span className="font-semibold text-sm">Kannur University Cultural Fest 2026</span>
          </motion.div>

          <motion.h1 
            variants={fadeInUp} initial="hidden" animate="visible" custom={1}
            className="text-4xl md:text-6xl font-extrabold text-[#2d3436] mb-6" 
            style={{ marginTop: '20px', marginBottom: '20px' }}
          >
            Discover <span className="bg-gradient-to-r from-[#6f4733] via-[#8b5e3c] to-[#c27a56] bg-clip-text text-transparent">Amazing Events</span>
          </motion.h1>

          <motion.p 
            variants={fadeInUp} initial="hidden" animate="visible" custom={2}
            className="text-gray-500 text-lg md:text-xl max-w-3xl mb-10 leading-relaxed"
          >
            Browse through our exciting lineup of cultural events and register for your favorites
          </motion.p>

          <motion.div 
            variants={fadeInUp} initial="hidden" animate="visible" custom={3}
            whileHover={{ scale: 1.02 }}
            className="relative w-full max-w-xl group" 
            style={{ marginTop: '40px', marginBottom: '60px' }} // Adjusted marginBottom
          >
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <CiSearch className="text-gray-600 group-focus-within:text-orange-500 transition-colors" size={24} />
            </div>
            <input
              type="text"
              placeholder="Search events..."
              className="w-full h-12 pr-6 py-4 rounded-lg bg-white border-none shadow-lg focus:ring-2 focus:ring-[#C0C0C0] outline-none text-lg transition-shadow" 
              style={{ paddingLeft: '50px' }}
            />
          </motion.div>
        </main>

        {/* Filter Bar - Fixed Positioning and Visibility */}
      <div className="w-full flex justify-center -mt-6 relative z-10"> 
  <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-2" style={{marginTop:'40px'}}>
    {categories.map((category) => {
      const isActive = activeCategory === category;
      
      return (
        <button 
          key={category} 
          onClick={() => setActiveCategory(category)}
          className={`
            w-24 h-10 rounded-full text-sm font-semibold transition-all duration-200 
            outline-none border shadow-lg flex items-center justify-center
            ${isActive ? 'text-white' : 'bg-white text-gray-700 border-gray-500'}
          `}
          // Inline style is a "fail-safe" - Vite cannot ignore this
          style={isActive ? { backgroundColor: '#88604c', borderColor: '#88604c', color:'#ffffff'} : {}}
        >
          {category}
        </button>
      );
    })}
  </div>
</div>
<section className="max-w-7xl mx-auto px-8 py-12">
        <div className="mb-8 text-left" style={{marginTop:'100px', marginLeft:'30px'}}>
          <h2 className="text-3xl font-bold text-gray-800">Available Events</h2>
          <p className="text-gray-500 mt-1">
  {events.filter(e => activeCategory === 'All' || e.category === activeCategory).length} events found
</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style={{ marginTop: '50px', marginLeft: '30px', rowGap: '50px', columnGap: '250px' }}>
  {events
    .filter(event => activeCategory === 'All' || event.category === activeCategory)
    .map((event) => (
      <EventCard 
        key={event._id} 
        image={`http://localhost:4000/${event.homeCoverPath?.replace(/\\/g, '/')}`}
        title={event.eventName}
        // IMPORTANT: The path now uses the event ID
        path={`/event/${event._id}`} 
        category={event.category || "General"}
        date={event.date}
        time={event.time}
        location={event.venue}
        slots={`${event.maxSlots} slots available`}
        registrations={event.registrations || 0} // Add registrations to your JS data
        total={event.maxSlots || 30}              // Add total to your JS data
        description={event.about}
      />
  ))}
</div>
        
       
      </section>
    </div>


    </>
  );
};

export default Userhome;