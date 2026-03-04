import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { GoTrophy } from "react-icons/go";

const barData = [
  { name: 'GAC', events: 12 }, { name: 'EC', events: 8 },
  { name: 'FAC', events: 15 }, { name: 'CC', events: 6 },
  { name: 'SC', events: 0 }, { name: 'DI', events: 10 },
];

const pieData = [
  { name: 'Dance', value: 35 }, { name: 'Music', value: 28 },
  { name: 'Art', value: 20 }, { name: 'Fashion', value: 17 },
];

const collegeData = [
  { name: "Engineering College", events: 15, points: 850, gold: 4, silver: 3, bronze: 4 },
  { name: "Fine Arts College", events: 12, points: 720, gold: 5, silver: 4, bronze: 3 },
  { name: "Design Institute", events: 10, points: 680, gold: 3, silver: 5, bronze: 2 },
  { name: "Govt Arts College", events: 8, points: 500, gold: 1, silver: 3, bronze: 5 },
  { name: "ABC college", events: 8, points: 450, gold: 1, silver: 2, bronze: 2 }
];

const COLORS = ['#3e2723', '#88604c', '#8d6e63', '#ede9e0'];

const Analytics = () => {
  const [hoveredSlice, setHoveredSlice] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Delaying the render by 1 frame to ensure DOM is fully painted
    const timeout = setTimeout(() => setIsReady(true), 0);
    return () => clearTimeout(timeout);
  }, []);

  const stats = [
    { label: 'Total Colleges', value: '6', trend:'5', trendText:'active' },
    { label: 'Total Events', value: '42', trend:'', trendText:'Across all colleges' },
    { label: 'Total Registrations', value:'1620', trend:'+234', trendText:'today' },
    { label: 'Most active college', value: 'Fine', trend:'850', trendText:'points' },
  ];

  return (
    <div className="p-10 max-w-6xl">
      <div className="mb-10" style={{ marginLeft: '30px', marginTop: '50px', marginBottom:'40px' }}>
        <h1 className="text-4xl font-medium text-slate-800 font-serif">Analytics Overview</h1>
        <p className="text-slate-500 mt-1 font-medium">Real-time data and fest performance metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 h-[200px]" style={{ marginLeft: '30px' }}>
        {stats.map((stat, index) => (
          <div key={index} className="bg-[#fffcf7] rounded-3xl shadow-xl border border-slate-200 overflow-hidden flex flex-col transition-all hover:scale-[1.02]" style={{ minHeight: '160px' }}>
            <div className="bg-[#5d4037] px-6 py-3 h-13">
              <h3 className="text-white/90 text-lg font-semibold tracking-wide" style={{marginLeft:'20px', marginTop:'15px'}}>{stat.label}</h3>
            </div>
            <div className="h-2 bg-[#8d6e63] opacity-20 w-full"></div>
            <div className="p-6 flex flex-col justify-center flex-1">
              <p className="text-5xl font-bold text-[#3e2723] leading-none" style={{marginLeft:'40px'}}>{stat.value}</p>
              <div className="flex items-center gap-2 mt-2" style={{marginLeft:'40px', marginTop:'10px'}}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[#5d4037]" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
                <p className="text-sm font-bold text-[#5d4037]">
                  {stat.trend && <span className="mr-1">{stat.trend}</span>}<br/>
                  <span className="font-medium text-[#8d6e63]">{stat.trendText}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10" style={{ marginLeft: '30px', marginTop: '50px' }}>
        
        {/* Bar Chart Card */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8">
          <div style={{ marginTop: '30px', marginLeft: '20px', marginBottom: '30px' }}>
            <h3 className="text-xl font-bold text-[#3e2723]">Events per College</h3>
            <p className="text-sm text-[#8d6e63]">Number of events by college</p>
          </div>
          {/* PARENT CONTAINER MUST HAVE minHeight AND minWidth */}
          <div style={{ width: '100%', height: '300px', minWidth: '0px', minHeight: '0px' }}>
            {isReady && (
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" strokeWidth={1.5}/>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#88604c', fontSize: 12, fontWeight:600}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#88604c', fontSize: 12, fontWeight:600}} domain={[0, 16]} />
                  <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none'}} />
                  <Bar dataKey="events" fill="#88604c" radius={[4, 4, 0, 0]} barSize={35} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Pie Chart Card */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8">
          <div style={{ marginTop: '30px', marginLeft: '20px', marginBottom: '30px' }}>
            <h3 className="text-xl font-bold text-[#3e2723]">Registrations by Category</h3>
            <p className="text-sm text-[#8d6e63]">Distribution by event type</p>
          </div>
          <div style={{ width: '100%', height: '300px', minWidth: '0px', minHeight: '0px', position: 'relative' }}>
            {hoveredSlice && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10" style={{ transform: 'translateY(-20px)' }}>
                <div className="text-center bg-white px-4 py-2 rounded-xl shadow-md border border-slate-50">
                  <p className="text-slate-800 font-bold text-sm">{hoveredSlice.name} : {hoveredSlice.value}</p>
                </div>
              </div>
            )}
            {isReady && (
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%" cy="50%"
                    innerRadius={70} outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                    onMouseEnter={(data) => setHoveredSlice(data)}
                    onMouseLeave={() => setHoveredSlice(null)}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend iconType="circle" verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      <div className="mt-10 px-6 max-w-7xl mx-auto" style={{ marginLeft: '30px', marginTop:'40px', paddingBottom:'50px'}}>
        <div className="bg-white rounded-2xl p-10 shadow-2xl border border-[#eaddca]">
          <h2 className="text-3xl font-bold text-[#1a1a1a] mb-12" style={{marginTop:'20px', marginLeft:'40px', marginBottom:'50px'}}>Complete Rankings</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse table-fixed">
              <thead>
                <tr className="text-gray-500 text-xs font-bold tracking-wider border-b border-gray-200">
                  <th className="py-8 pl-4 text-left text-lg w-[8%]" style={{paddingBottom:'10px', paddingLeft:'50px'}}>Rank</th>
                  <th className="py-8 text-left text-lg w-[25%]" style={{paddingBottom:'10px' , paddingLeft:'40px'}}>College</th>
                  <th className="py-8 text-center text-lg w-[12%]" style={{paddingBottom:'10px', paddingLeft:'5px'}}>Events</th>
                  <th className="py-8 w-[10%]" style={{paddingBottom:'10px', paddingLeft:'60px'}}><img src="https://cdn-icons-png.flaticon.com/512/2583/2583344.png" className="w-7 h-7 mx-auto" alt="G" /></th>
                  <th className="py-8 w-[10%]" style={{paddingBottom:'10px', paddingLeft:'60px'}}><img src="https://cdn-icons-png.flaticon.com/512/2583/2583319.png" className="w-7 h-7 mx-auto" alt="S" /></th>
                  <th className="py-8 w-[10%]" style={{paddingBottom:'10px', paddingLeft:'60px'}}><img src="https://cdn-icons-png.flaticon.com/512/2583/2583434.png" className="w-7 h-7 mx-auto" alt="B" /></th>
                  <th className="py-8 text-right text-lg w-[15%]" style={{ paddingBottom: '10px', paddingRight: '0px' }}>
                    <span style={{ marginRight: '-50px', display: 'inline-block' }}>Points</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {collegeData.map((college, index) => (
                  <tr key={index} className="group hover:bg-[#fffdfa] transition-colors relative">
                    <td className="py-10 pl-4 relative" style={{paddingLeft:'55px', paddingTop:'25px', paddingBottom:'25px'}}>
                      {index !== collegeData.length - 1 && (<div className="absolute bottom-0 left-7 h-[1px] bg-gray-200" style={{width:'1200px'}}></div>)}
                      {index < 3 ? (<GoTrophy className={index === 0 ? 'text-yellow-500' : index === 1 ? 'text-gray-400' : 'text-orange-400'} size={22} />) : (<span className="text-gray-500 font-bold ml-1">{index + 1}</span>)}
                    </td>
                    <td className="py-10 text-left font-bold text-[#1a1a1a] text-lg" style={{paddingLeft:'40px'}}>{college.name}</td>
                    <td className="py-10 text-center font-bold text-[#2d2d2d]">{college.events}</td>
                    <td className="py-10 text-center font-bold text-gray-700" style={{paddingLeft:'20px'}}>{college.gold}</td>
                    <td className="py-10 text-center font-bold text-gray-700" style={{paddingLeft:'20px'}}>{college.silver}</td>
                    <td className="py-10 text-center font-bold text-gray-700" style={{paddingLeft:'20px'}}>{college.bronze}</td>
                    <td className="py-10 text-right font-bold text-[#88604c] text-xl">
                      <span style={{ marginRight: '-40px' }}>{college.points}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;