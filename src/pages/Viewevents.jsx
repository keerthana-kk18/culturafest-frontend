import React, { useState, useEffect } from 'react';
import { FiEdit2, FiTrash2, FiX, FiCalendar, FiMapPin, FiClock, FiImage, FiAward, FiUsers } from 'react-icons/fi';

const Viewevents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  // File states for editing images
  const [homeCoverFile, setHomeCoverFile] = useState(null);
  const [detailPosterFile, setDetailPosterFile] = useState(null);

  const fetchEvents = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/events/all');
      const data = await response.json();
      if (data.success) setEvents(data.events);
    } catch (err) { console.error("Fetch Error:", err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleDelete = async (id) => {
  if (window.confirm("Delete this event?")) {
    console.log("Attempting to delete ID:", id); // Check console if this is undefined
    
    try {
      // IMPORTANT: Ensure this path matches your server.js config
      const res = await fetch(`http://localhost:4000/api/events/${id}`, { 
        method: 'DELETE' 
      });

      if (res.status === 404) {
        console.error("The server says this route does not exist. Check your backend routes.");
        alert("Delete failed: Route not found (404)");
        return;
      }

      const data = await res.json();
      if (data.success) {
        setEvents(events.filter(e => e._id !== id));
      }
    } catch (err) {
      console.error("Network error:", err);
      alert("Delete failed: Server unreachable");
    }
  }
};
  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    // Mapping ALL editable fields
    formData.append('eventName', editingEvent.eventName);
    formData.append('date', editingEvent.date);
    formData.append('time', editingEvent.time);
    formData.append('venue', editingEvent.venue);
    formData.append('eligibility', editingEvent.eligibility);
    formData.append('about', editingEvent.about);
    formData.append('maxSlots', editingEvent.maxSlots);
    formData.append('rules', JSON.stringify(editingEvent.rules));

    if (homeCoverFile) formData.append('homeCover', homeCoverFile);
    if (detailPosterFile) formData.append('detailPoster', detailPosterFile);

    try {
      const response = await fetch(`http://localhost:4000/api/events/${editingEvent._id}`, {
        method: 'PUT',
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        alert("Event updated! Changes are now live for all users.");
        setShowModal(false);
        setHomeCoverFile(null);
        setDetailPosterFile(null);
        fetchEvents(); // Refresh list to sync with database
      }
    } catch (err) { alert("Update failed"); }
  };

  if (loading) return <div className="p-10 text-center font-bold text-indigo-600">Syncing with Database...</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto" style={{marginLeft:'30px', marginTop:'40px'}}>
        <h1 className="text-4xl font-medium text-slate-800 font-serif" style={{marginBottom:'60px'}}>Manage Events</h1>
        
        <div className="bg-white rounded-xl shadow-xl  overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-[#8d634f] text-white text-lg uppercase tracking-widest">
              <tr>
                <th className="p-6">Event Details</th>
                <th className="p-6">Schedule & Venue</th>
                <th className="p-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {events.map(event => (
                <tr key={event._id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      {/* <img 
                        src={`http://localhost:4000/${event.homeCoverPath?.replace(/\\/g, '/')}`} 
                        className="w-14 h-14 rounded-lg object-cover bg-slate-200 shadow-sm"
                        alt="thumb"
                      /> */}
                      <div>
                        <p className="font-bold text-slate-800 text-lg">{event.eventName}</p>
                        <p className="text-xs text-slate-400">{event.eligibility}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="space-y-1 text-sm text-slate-600">
                      <div className="flex items-center gap-2"><FiCalendar className="text-indigo-500"/> {event.date}</div>
                      <div className="flex items-center gap-2"><FiClock className="text-indigo-500"/> {event.time}</div>
                      <div className="flex items-center gap-2"><FiMapPin className="text-rose-500"/> {event.venue}</div>
                    </div>
                  </td>
                  <td className="p-6 flex justify-center gap-3 mt-4">
                    <button onClick={() => { setEditingEvent(event); setShowModal(true); }} className="p-3 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"><FiEdit2 /></button>
                    <button onClick={() => handleDelete(event._id)} className="p-3 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all shadow-sm"><FiTrash2 /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- FULL EDIT MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 z-[1000] flex justify-end">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative w-full max-w-2xl bg-white h-full p-8 overflow-y-auto animate-in slide-in-from-right shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-slate-800">Edit Full Content</h2>
              <button onClick={() => setShowModal(false)} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-all"><FiX size={20}/></button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-6 pb-20">
              {/* Event Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Event Name</label>
                <input type="text" value={editingEvent.eventName} onChange={(e) => setEditingEvent({...editingEvent, eventName: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-indigo-500 font-bold" />
              </div>

              {/* Date, Time, Venue */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Date</label>
                  <input type="date" value={editingEvent.date} onChange={(e) => setEditingEvent({...editingEvent, date: e.target.value})} className="w-full bg-slate-50 border p-3 rounded-xl focus:border-indigo-500 outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Time</label>
                  <input type="text" value={editingEvent.time} onChange={(e) => setEditingEvent({...editingEvent, time: e.target.value})} className="w-full bg-slate-50 border p-3 rounded-xl focus:border-indigo-500 outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Venue</label>
                  <input type="text" value={editingEvent.venue} onChange={(e) => setEditingEvent({...editingEvent, venue: e.target.value})} className="w-full bg-slate-50 border p-3 rounded-xl focus:border-indigo-500 outline-none" />
                </div>
              </div>

              {/* Eligibility & Slots */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Eligibility</label>
                  <input type="text" value={editingEvent.eligibility} onChange={(e) => setEditingEvent({...editingEvent, eligibility: e.target.value})} className="w-full bg-slate-50 border p-3 rounded-xl outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Max Slots</label>
                  <input type="number" value={editingEvent.maxSlots} onChange={(e) => setEditingEvent({...editingEvent, maxSlots: e.target.value})} className="w-full bg-slate-50 border p-3 rounded-xl outline-none" />
                </div>
              </div>

              {/* Image Previews & Uploads */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2"><FiImage /> Home Cover</label>
                  <div className="relative h-32 w-full bg-slate-100 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
                    {homeCoverFile ? <img src={URL.createObjectURL(homeCoverFile)} className="w-full h-full object-cover" /> : <p className="text-[10px] text-slate-400">Click to change</p>}
                    <input type="file" onChange={(e) => setHomeCoverFile(e.target.files[0])} className="absolute inset-0 opacity-0 cursor-pointer" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2"><FiImage /> Detail Poster</label>
                  <div className="relative h-32 w-full bg-slate-100 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
                    {detailPosterFile ? <img src={URL.createObjectURL(detailPosterFile)} className="w-full h-full object-cover" /> : <p className="text-[10px] text-slate-400">Click to change</p>}
                    <input type="file" onChange={(e) => setDetailPosterFile(e.target.files[0])} className="absolute inset-0 opacity-0 cursor-pointer" />
                  </div>
                </div>
              </div>

              {/* Rules & Description */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Rules (One per line)</label>
                <textarea rows="5" value={Array.isArray(editingEvent.rules) ? editingEvent.rules.join('\n') : ''} onChange={(e) => setEditingEvent({...editingEvent, rules: e.target.value.split('\n')})} className="w-full bg-slate-50 border-2 border-slate-100 p-3 rounded-xl font-mono text-sm outline-none focus:border-indigo-500" />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">About Event</label>
                <textarea rows="4" value={editingEvent.about} onChange={(e) => setEditingEvent({...editingEvent, about: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-indigo-500" />
              </div>

              <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg shadow-lg hover:bg-indigo-700 active:scale-95 transition-all">Update Live Event</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Viewevents;