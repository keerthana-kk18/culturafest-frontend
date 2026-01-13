import React, { useState } from 'react';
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

 const EventCard = ({ image,title, category, date, time, location, slots, registrations, total, description }) => {
  const progress = (registrations / total) * 100;
  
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

  <button className="w-72 h-10 py-3 rounded-xl font-bold text-white bg-[#8c6551] hover:-translate-y-0.5 active:scale-95 transition-all shadow-lg hover:shadow-md" style={{marginTop:'20px', backgroundColor:'#7a5644', color:'#ffffff', marginLeft:'20px'}}>
  View Details
</button>
</div>
  );
};


const Userhome = () => {
  const [activeItem, setActiveItem] = useState('Home');
  const [activeCategory, setActiveCategory] = useState('All');

  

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
    { name: 'Leaderboard', icon: <GoTrophy size={20} /> },
    { name: 'Profile', icon: <FiUser size={20} /> },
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
              <p className="font-bold text-gray-800 leading-tight">Arun Kumar</p>
              <p className="text-xs text-gray-500">Govt. Arts College</p>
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
          <p className="text-gray-500 mt-1">6 events found</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 " style={{marginTop:'50px', marginLeft:'30px', rowGap:'50px', columnGap:'250px'}}>
          <EventCard 
            image="https://i.pinimg.com/736x/bc/e5/5c/bce55ca21b9b01fdba7ade4a77bbae7c.jpg"
            title="Bharatanatyam"
            category="Dance"
            date="Mon, Mar 2"
            time="9:00 AM"
            location="Main Auditorium"
            slots="5 slots available"
            registrations={10}
            total={15}
            description="Showcase your mastery of Bharatanatyam, the classical dance of expression..."
          />
         
           <EventCard 
            image={img2}
            title="Face Art"
            category="Art"
            date="Tue, Mar 3"
            time="10:00 AM"
            location="Presentation Hall"
            slots="10 slots available"
            registrations={20}
            total={30}
            description="Turn imagination into bold Face Art that speaks creativity without limits..."
          />

          <EventCard 
            image={img3}
            title="Fashion Walk"
            category="Fashion"
            date="Wed, Mar 4"
            time="10:00 AM"
            location=" Main Auditorium"
            slots="10 slots available"
            registrations={20}
            total={30}
            description="Step into the spotlight with your unique fashion walk and make a lasting impression..."
          />

           <EventCard 
            image="https://images.stockcake.com/public/6/3/d/63d743ad-2945-46c1-9a36-699db937dae9_large/solo-violin-performance-stockcake.jpg"
            title="Violin"
            category="Music"
            date="Tue, Mar 3"
            time="9:00 AM"
            location="Stage 2"
            slots="15 slots available"
            registrations={35}
            total={50}
            description="Showcase your violin skills in rock and pop music forms..."
          />

          <EventCard 
            image={img2}
            title="Mandala Art"
            category="Art"
            date="Tue, Mar 3"
            time="12:00 PM"
            location=" presentation Hall"
            slots="10 slots available"
            registrations={20}
            total={30}
            description="Turn ideas into art, one brushstroke at a time, and let your creativity shine..."
          />

          <EventCard 
            image="https://static.vecteezy.com/system/resources/previews/029/630/487/large_2x/handsome-young-male-singer-holds-a-microphone-stand-and-performs-on-a-concert-stage-free-photo.jpeg"
            title="Singing"
            category="Music"
            date="Tue, Mar 3"
            time="5:00 PM"
            location=" presentation Hall"
            slots="10 slots available"
            registrations={20}
            total={30}
            description="Showcase your talent and let your voice light up the stage..."
          />
        </div>
        
       
      </section>
    </div>


    </>
  );
};

export default Userhome;