import React from 'react'
import { FaPlus } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';

const Manageevents = () => {
    const navigate = useNavigate();

    const stats = [
    { label: 'Total Colleges', value: '6', trend:'5',trendText:'active' },
    { label: 'Total Events', value: '42',  trend:'',trendText:'Across all colleges' },
    { label: 'Total Registrations', value:'1620',  trend:'+234',trendText:'today' },
    { label: 'Most active college', value: 'Fine',  trend:'850',trendText:'points' },
  ];
  return (
    <div className="p-10 max-w-6xl">
      <div className="mb-10" style={{ marginLeft: '30px', marginTop: '50px', marginBottom:'40px' }}>
        <h1 className="text-4xl font-medium text-slate-800 font-serif">Manage Events</h1>
        <p className="text-slate-500 mt-1 font-medium">Create, update, and organize all fest events from one place.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 h-[200px]" style={{ marginLeft: '30px' }}>
  {stats.map((stat, index) => (
    <div 
      key={index} 
      className="bg-[#fffcf7]  rounded-3xl shadow-xl border border-slate-200 overflow-hidden flex flex-col transition-all hover:scale-[1.02]"
      style={{ minHeight: '160px' }}
    >
      {/* Dark Brown Header Section */}
      <div className="bg-[#5d4037] px-6 py-3 h-13">
        <h3 className="text-white/90 text-lg font-semibold tracking-wide" 
        style={{marginLeft:'20px', marginTop:'15px'}}>
          {stat.label}
        </h3>
      </div>

      {/* Wave/Decorative Divider (Optional, adds to that specific look) */}
      <div className="h-2 bg-[#8d6e63] opacity-20 w-full"></div>

      {/* Main Content Body */}
      <div className="p-6 flex flex-col justify-center flex-1">
        <p className="text-5xl font-bold text-[#3e2723] leading-none"
        style={{marginLeft:'40px'}}>
          {stat.value}
        </p>
        
        {/* Trend Section with Zigzag Arrow */}
        <div className="flex items-center gap-2 mt-2" style={{marginLeft:'40px', marginTop:'10px'}}>
          {/* Zigzag Arrow Icon (using simple SVG for exact match) */}
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            className="text-[#5d4037]" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
            <polyline points="17 6 23 6 23 12"></polyline>
          </svg>
          
          <p className="text-sm font-bold text-[#5d4037]">
            {stat.trend && <span className="mr-1">{stat.trend}</span>}<br></br>
            <span className="font-medium text-[#8d6e63]">{stat.trendText}</span>
          </p>
        </div>
      </div>
    </div>
  ))}
</div>

<div className="flex justify-end mt-8 text-lg " style={{marginRight:'420px',}}>
        <button 
          onClick={() => navigate('/addevent')}
          className="flex  items-center justify-center gap-2 text-xl font-bold rounded-2xl shadow-2xl transition-all active:scale-95 hover:bg-[#3e2723]" 
          style={{ 
            backgroundColor: '#5d4037', 
            width: '300px', 
            height: '60px',
            color: '#ffffff',
            
            marginTop:'100px'
          }}
        >
          <FaPlus /> Add New Event
        </button>
        <button 
          onClick={() => navigate('/addevent')}
          className="flex  items-center justify-center gap-2 text-xl font-bold rounded-2xl shadow-2xl transition-all active:scale-95 hover:bg-[#3e2723]" 
          style={{ 
            backgroundColor: '#5d4037', 
            width: '300px', 
            height: '60px',
            color: '#ffffff',
            
            marginTop:'100px'
          }}
        >
          <FaPlus /> View Events
        </button>
      </div>
</div>
  )
}

export default Manageevents