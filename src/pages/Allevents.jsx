import React from 'react';
import { FiSearch } from "react-icons/fi";
import { CiCalendar } from "react-icons/ci";

const Allevents = () => {
  const events = [
    { id: 1, name: "Classical Dance Competition", venue: "Main Auditorium", college: "Govt. Arts College", category: "Dance", date: "Jan 15", registrations: "35/50", status: "Upcoming" },
    { id: 2, name: "Battle of Bands", venue: "Open Air Theatre", college: "Engineering College", category: "Music", date: "Jan 16", registrations: "18/20", status: "Upcoming" },
    { id: 3, name: "Painting Exhibition", venue: "Art Gallery", college: "Fine Arts College", category: "Art", date: "Jan 17", registrations: "67/100", status: "Upcoming" },
  ];

  return (
    <div className="p-10 max-w-7xl">
      {/* Header Section */}
      <div className="mb-10" style={{ marginLeft: '30px', marginTop: '50px' }}>
        <h1 className="text-4xl font-bold text-slate-800">All Events</h1>
        <p className="text-slate-500 mt-1 font-medium">Monitor all events across colleges</p>
      </div>

      {/* Filter Section */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6 flex flex-wrap gap-4 items-center mb-8" style={{ marginLeft: '30px' }}>
        <div className="relative flex-1 min-w-[300px]">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search events..." 
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#88604c]/20 transition-all"
          />
        </div>
        
        <select className="px-6 py-3 rounded-2xl border border-slate-200 text-slate-600 font-medium bg-white focus:outline-none">
          <option>All Colleges</option>
        </select>

        <select className="px-6 py-3 rounded-2xl border border-slate-200 text-slate-600 font-medium bg-white focus:outline-none">
          <option>All Categories</option>
        </select>
      </div>

      {/* Events Table Section */}
      <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden" style={{ marginLeft: '30px' }}>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Event Name</th>
              <th className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider">College</th>
              <th className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider text-center">Category</th>
              <th className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider text-center">Date</th>
              <th className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider text-center">Registrations</th>
              <th className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {events.map((event) => (
              <tr key={event.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-teal-50 rounded-xl text-teal-600">
                      <CiCalendar size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{event.name}</p>
                      <p className="text-sm text-slate-400 font-medium">{event.venue}</p>
                    </div>
                  </div>
                </td>
                <td className="p-6 text-slate-500 font-semibold">{event.college}</td>
                <td className="p-6 text-center">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                    event.category === 'Dance' ? 'bg-orange-50 text-orange-600' :
                    event.category === 'Music' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {event.category}
                  </span>
                </td>
                <td className="p-6 text-center text-slate-500 font-bold">{event.date}</td>
                <td className="p-6 text-center">
                  <span className="font-bold text-slate-800">{event.registrations.split('/')[0]}</span>
                  <span className="text-slate-400 font-medium">/{event.registrations.split('/')[1]}</span>
                </td>
                <td className="p-6 text-center">
                  <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold border border-emerald-100">
                    {event.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Allevents;