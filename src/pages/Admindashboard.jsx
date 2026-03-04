import React, { useState,useEffect } from 'react';
// import { 
//   LayoutDashboard, School, Users, CalendarDays, 
//   BarChart3, FileText, Bell, Pencil, Eye, Award 
// } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GoHome } from "react-icons/go";
import { BiSolidSchool } from "react-icons/bi";
import { LuUsers } from "react-icons/lu";
import { CiCalendar } from "react-icons/ci";
import { IoStatsChartSharp } from "react-icons/io5";
import { FiFileText } from "react-icons/fi";
import { IoIosNotificationsOutline } from "react-icons/io";
import { GoPencil } from "react-icons/go";
import { IoEyeOutline } from "react-icons/io5";
import img from "../images/logo.png";
import { FiCalendar } from "react-icons/fi";
import { GoChecklist } from "react-icons/go";
import Analytics from './Analytics';
import Manageevents from './Manageevents';
import Allevents from './Allevents';
import toast from 'react-hot-toast';



// --- Sub-Components for different views ---
const DashboardHome = () => <div className="p-10 text-2xl font-bold">Welcome to the Analytics Overview</div>;
const ManageColleges = () => <div className="p-10 text-2xl font-bold">College Directory & Management</div>;
// const Analytics = () => <div className="p-10 text-2xl font-bold">Analytics</div>;

const GuidelinesView = () => {
  const rules = [
    "All participating colleges must be affiliated with Kannur University.",
    "Each college can register a maximum of 50 participants across all events.",
    "College administrators are responsible for verifying student eligibility.",
    "Registration deadlines must be strictly followed.",
    "All participants must carry valid college ID cards during events.",
    "The organizing committee's decision on all matters will be final."
  ];

  const participation=[
     "Students must be currently enrolled in an affiliated college.",
     "Each student can participate in a maximum of 3 events.",
     "Team events require all members to be from the same college.",
     "Substitution of team members is allowed up to 24 hours before the event.",
     "Late entries will not be accepted under any circumstances.",
    "Participants must report at the venue 30 minutes before the event."
  ];

  const conduct=[
    "All participants must maintain decorum and dignity throughout the fest.",
    "Any form of ragging, harassment, or discrimination is strictly prohibited.",
    "Damage to property or infrastructure will result in immediate disqualification.",
    "Use of prohibited substances is not allowed on campus.",
    "Participants must respect judges' decisions without argument.",
    "Violation of any rules may result in disqualification of the entire college team."
  ];

  return (
    <div className="p-10 max-w-6xl" style={{marginBottom:'50px'}}>
      <div className="flex justify-between items-start mb-10">
        <div style={{marginTop:'50px', marginLeft:'30px'}}>
          <h1 className="text-4xl font-medium text-slate-800 font-serif">Fest Guidelines</h1>
          <p className="text-slate-500 mt-1 font-medium">Create and manage university-level fest guidelines</p>
        </div>
       <button 
  className="rounded-2xl   flex items-center gap-2 shadow-lg transition-all duration-150 active:scale-95 hover:opacity-90"
  style={{ 
    marginTop: '50px', 
    paddingLeft: '20px',
    backgroundColor: '#88604c', // Force brown background
    color: '#fff5e6',           // Force cream text
    height: '50px',             // h-15 equivalent
    width: '144px'              // w-36 equivalent
  }}
>
  {/* Force the icon color to match the text */}
  <IoEyeOutline size={18} style={{ color: '#fff5e6' }} /> 
  Publish All
</button>
      </div>

      <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8" style={{marginTop:'40px', marginLeft:"30px"}}>
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4" style={{marginLeft:'30px', marginTop:'20px'}}>
            {/* <div className="bg-teal-50 p-3 rounded-2xl text-teal-600"><FileText size={24} /></div> */}
            <h3 className="text-xl font-bold text-slate-800">General Rules</h3>
          </div>
          <button className="flex items-center gap-2 px-5 py-2 border border-slate-200 rounded-lg h-8 w-20 text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
          style={{marginRight:'30px', marginTop:'40px', backgroundColor:'#fff5e6',border: '1.5px solid #dccdb4', color:'#88604c'}}>
            <GoPencil size={16}  style={{marginLeft:'10px'}}/> Edit
          </button>
        </div>
        <ol className="flex flex-col" style={{marginLeft:'30px', marginBottom:'30px', gap:'10px'}}>
          {rules.map((rule, index) => (
            <li key={index} className="flex gap-4 text-slate-500 font-medium leading-relaxed">
              <span className="text-slate-400 w-4">{index + 1}.</span>
              <p>{rule}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8" style={{marginTop:'40px', marginLeft:"30px"}}>
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4" style={{marginLeft:'30px', marginTop:'20px'}}>
            {/* <div className="bg-teal-50 p-3 rounded-2xl text-teal-600"><FileText size={24} /></div> */}
            <h3 className="text-xl font-bold text-slate-800">Participation Rules</h3>
          </div>
          <button className="flex items-center gap-2 px-5 py-2 border border-slate-200 rounded-lg h-8 w-20 text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
          style={{marginRight:'30px', marginTop:'40px', backgroundColor:'#fff5e6',border: '1.5px solid #dccdb4', color:'#88604c'}}>
            <GoPencil size={16}  style={{marginLeft:'10px'}}/> Edit
          </button>
        </div>
        <ol className="flex flex-col" style={{marginLeft:'30px', marginBottom:'30px', gap:'10px'}}>
          {participation.map((rule, index) => (
            <li key={index} className="flex gap-4 text-slate-500 font-medium leading-relaxed">
              <span className="text-slate-400 w-4">{index + 1}.</span>
              <p>{rule}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8" style={{marginTop:'40px', marginLeft:"30px"}}>
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4" style={{marginLeft:'30px', marginTop:'20px'}}>
            {/* <div className="bg-teal-50 p-3 rounded-2xl text-teal-600"><FileText size={24} /></div> */}
            <h3 className="text-xl font-bold text-slate-800">Code of Conduct</h3>
          </div>
          <button className="flex items-center gap-2 px-5 py-2 border border-slate-200 rounded-lg h-8 w-20 text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
          style={{marginRight:'30px', marginTop:'40px', backgroundColor:'#fff5e6',border: '1.5px solid #dccdb4', color:'#88604c'}}>
            <GoPencil size={16}  style={{marginLeft:'10px'}}/> Edit
          </button>
        </div>
        <ol className="flex flex-col" style={{marginLeft:'30px', marginBottom:'30px', gap:'10px'}}>
          {conduct.map((rule, index) => (
            <li key={index} className="flex gap-4 text-slate-500 font-medium leading-relaxed">
              <span className="text-slate-400 w-4">{index + 1}.</span>
              <p>{rule}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

// --- Main App Component ---
const Admindashboard = () => {
  const navigate = useNavigate();
  // 1. State to track which view is active
  const [activeTab, setActiveTab] = useState('Guidelines');

  // 2. Navigation items configuration
  const navItems = [
    { id: 'Dashboard', icon: GoHome, label: 'Dashboard' },
    { id: 'Manageevents' , icon: GoChecklist, label: 'Manage Events'},
    { id: 'Colleges', icon: BiSolidSchool, label: 'Manage Colleges' },
    { id: 'Admins', icon: LuUsers, label: 'College Admins' },
    { id: 'Events', icon: FiCalendar, label: 'All Events' },
    { id: 'Analytics', icon: IoStatsChartSharp, label: 'Analytics' },
    { id: 'Guidelines', icon: FiFileText, label: 'Guidelines' },
  ];

  // 3. Logic to switch content
  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard': return <DashboardHome />;
      case 'Manageevents': return <Manageevents />;
      case 'Colleges': return <ManageColleges />;
      case 'Events': return <Allevents />;
      case 'Analytics': return <Analytics />;
      case 'Guidelines': return <GuidelinesView />;
      // default: return <GuidelinesView />;
    }
  };

  useEffect(() => {
  const user = JSON.parse(localStorage.getItem("studentUser"));
  if (!user || user.usertype !== 'admin') {
    toast.error("Access Denied!");
    navigate('/userhome'); // Kick them out if they aren't admin
    toast.error("Access Denied!");
  }
}, [navigate]);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* Sidebar - Static */}
      <aside className="w-72 bg-[#88604c] p-6 flex flex-col fixed h-full shadow-xl z-50">
  {/* Logo Section */}
  <div className="flex flex-col mb-10 px-2" style={{ marginTop: '30px', marginLeft:'20px' }}>
    <h1 className="text-white font-bold text-2xl leading-none">CulturaFest</h1>
    <span className="text-xs text-white/80 font-semibold mt-1">2025</span>
    <div className="mt-4 border-b border-white/20 w-full" style={{marginTop:'20px'}}></div>
  </div>

  <nav className="flex-1 flex flex-col" style={{marginLeft:'20px', rowGap:'30px'}}>
    <p 
      className="text-[10px] font-bold uppercase tracking-widest text-white px-3" 
      style={{ marginBottom: '20px',  marginTop:'20px'}}
    >
      University Admin
    </p>
    
    {navItems.map((item) => {
      const isActive = activeTab === item.id;
      
      return (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          // 1. Added 'group' class to the parent button
          // 2. Used !important style for creamy background to ensure it overrides everything
          className={` flex items-center gap-4 p-3 rounded-2xl transition-all duration-200 group relative ${
            isActive 
              ? 'bg-[#fff5e6] shadow-md h-13 w-[230px] ' 
              : 'hover:bg-white/10' 
          }`}
          style={isActive ? { backgroundColor: '#fff5e6' } : {}}
        >
          {/* ICON logic: stay white on hover, turn brown only when active */}
          <item.icon 
            size={22} 
            className={`transition-colors duration-200 ${
              isActive ? 'text-[#88604c]' : 'text-white group-hover:text-white '
            }`} 
          />
          
          {/* TEXT logic: stay white on hover, turn brown only when active */}
          <span className={`font-medium transition-colors duration-200 ${
            isActive ? 'text-[#88604c] text-lg' : 'text-white text-lg group-hover:text-white '
          }`}>
            {item.label}
          </span>
        </button>
      );
    })}
  </nav>
</aside>

      {/* Main Content Area - Dynamic */}
      <main className="flex-1 flex flex-col ml-72" style={{marginLeft:"290px", backgroundColor:'#fdf9f4'}}>
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 shadow-lg" >
          <div className="flex items-center gap-3" style={{marginLeft:'20px'}}>
<div className="h-10 w-10 overflow-hidden rounded-xl nav-logo-img">
                  <img src={img} alt="Logo" className="h-full w-full object-cover" />
                </div>            <h2 className="text-2xl font-bold text-gray-800 nav-logo-text">CulturaFest</h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer">
    {/* The Bell Icon */}
    <IoIosNotificationsOutline className="text-slate-400" size={22} />
    
    {/* The Orange Badge (The "2") */}
    <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
      2
    </span>
  </div>
             {/* Profile/Notif section remains the same */}
             <div className="flex items-center gap-3" style={{marginRight:'40px'}}>
                <p className="text-sm font-bold">Arnav</p>
                {/* <div className="w-10 h-10 bg-teal-500 rounded-full"></div> */}
             </div>
          </div>
        </header>

        <section className="flex-1">
          {renderContent()} {/* This function switches based on state */}
        </section>
      </main>
    </div>
  );
};

export default Admindashboard;