import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCloudUploadAlt, FaCheckCircle } from "react-icons/fa";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

const Addevents = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);


  const addRuleField = () => {
  setFormData(prev => ({
    ...prev,
    rules: [...prev.rules, ''] // Adds a new empty string to the array
  }));
};

const removeRuleField = (indexToRemove) => {
  // We only remove if there's more than one rule left (to keep the form clean)
  if (formData.rules.length > 1) {
    const updatedRules = formData.rules.filter((_, index) => index !== indexToRemove);
    setFormData(prev => ({ ...prev, rules: updatedRules }));
  }
};
  const handleDiscard = () => {
  // 1. Confirm with the user so they don't lose work by mistake
  if (window.confirm("Are you sure you want to discard this draft? All progress will be lost.")) {
    
    // 2. Reset text fields to initial state
    setFormData({
      eventName: '',
      about: '',
      rules: ['', '', ''],
      eligibility: '',
      maxTeamSize: '',
      date: '',
      time: '',
      venue: '',
      maxSlots: ''
    });

    // 3. Reset image states
    setHomeImage(null);
    setDetailImage(null);

    // 4. Navigate back to the dashboard or previous page
    navigate(-1); 
  }
};

  const [formData, setFormData] = useState({
    eventName: '',
    about: '',
    rules: ['', '', ''],
    eligibility: '',
    maxTeamSize: '',
    date: '',
    time: '',
    venue: '',
    maxSlots: ''
  });

  const [homeImage, setHomeImage] = useState(null);
  const [detailImage, setDetailImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRuleChange = (index, value) => {
    const newRules = [...formData.rules];
    newRules[index] = value;
    setFormData(prev => ({ ...prev, rules: newRules }));
  };

  // --- BACKEND CONNECTION ---
  const handlePublish = async () => {
    const data = new FormData();
    
    // Append text fields
    Object.keys(formData).forEach(key => {
      if (key === 'rules') {
        data.append(key, JSON.stringify(formData[key]));
      } else {
        data.append(key, formData[key]);
      }
    });

    // Append Images for separate pages
    if (homeImage) data.append('homeCover', homeImage);
    if (detailImage) data.append('detailPoster', detailImage);

    try {
      const response = await fetch('http://localhost:4000/api/events/add', {
        method: 'POST',
        body: data, // Browser automatically sets Content-Type to multipart/form-data
      });

      if (response.ok) {
        setShowModal(true);
      } else {
        alert("Failed to publish event. Please check server connection.");
      }
    } catch (error) {
      console.error("Connection Error:", error);
      alert("Server is not responding.");
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf9f4] relative">
      <style>{`
        @media (max-width: 1024px) {
          .mobile-container-fix { margin-left: 20px !important; padding-top: 30px !important; }
          .mobile-form-stack { margin-left: 0 !important; margin-top: 20px !important; width: 100% !important; }
          .mobile-input-full { width: calc(100% - 40px) !important; margin-right: 20px !important; margin-left: 20px !important; }
          
          /* FIXED: Equal gap between both ends for upload boxes in mobile */
          .mobile-media-box { 
            margin-left: 20px !important; 
            margin-right: 20px !important; 
            width: calc(100% - 40px) !important; 
          }
          
          .mobile-upload-gap { margin-bottom: 30px !important; }
          .mobile-upload-box:active { background-color: #f8f1eb !important; border-color: #88604c !important; transform: scale(0.98); }
          .mobile-logistics-center { margin-top: 40px !important; width: 100% !important; display: flex !important; justify-content: center !important; margin-left: 0 !important; }
          .mobile-card-width { width: 95% !important; max-width: 450px !important; margin-left: 0 !important; }
        }
         
  /* This ensures the second eligibility box aligns exactly like the first one on mobile */
 .mobile-eligibility-left {
    margin-left: 20px !important;
    margin-right: 0 !important;
    width: calc(100% - 20px) !important;
  }
    @media (min-width: 1025px) {
  /* Desktop: Push away from the right border */
  .desktop-eligibility-right {
    margin-right: 20px !important;
    margin-left: 0 !important;
    width: calc(100% - 20px) !important;
  }
}

      `}</style>

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl flex flex-col items-center text-center animate-in zoom-in duration-200">
            <FaCheckCircle size={60} className="text-[#88604c] mb-4" style={{marginTop:'20px'}} />
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Event Published!</h3>
            <p className="text-slate-500 mb-6">Your event has been successfully created and is now live.</p>
            <button 
              onClick={() => setShowModal(false)}
              className="w-full py-3 bg-[#88604c] text-white font-bold rounded-xl hover:brightness-110 active:scale-95 transition-all"
            style={{marginBottom:'20px'}}>
              Great, thanks!
            </button>
          </div>
        </div>
      )}

      {/* 1. Header Section */}
      <div className="mobile-container-fix" style={{ marginLeft: '100px', paddingTop: '50px' }}>
        <h1 className="text-4xl font-medium text-slate-800 font-serif">Add New Event</h1>
        <p className="text-slate-500 mt-1 font-medium">Create a new event for the college</p>
      </div>

      <div className="relative z-10 lg:-mt-24">
        <div className="max-w-7xl mx-auto px-6 pb-20">
          <div className="flex flex-col lg:flex-row items-start lg:gap-32">
            
            {/* Left Side: Main Form */}
            <div className="flex-1 space-y-8 mobile-form-stack" style={{ marginTop: '100px', marginLeft: '100px' }}>
              
              {/* Basic Information */}
              <section className="bg-white p-10 rounded-xl border border-[#eaddca] shadow-xl" style={{ marginBottom: '50px' }}>
                <h2 className="text-2xl font-semibold mb-8 text-slate-800 border-b border-b-gray-200 pb-4">   
                  <span style={{ display: 'block', marginTop: '20px', marginLeft: '20px', marginBottom: '10px' }}>
                    Basic Information
                  </span>
                </h2>             
                <div className="space-y-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-slate-500 font-medium text-lg tracking-wider" style={{ marginTop: '20px', marginLeft: '20px', marginBottom: '10px' }}>Event Name</label>
                    <input 
                    name="eventName"
                    value={formData.eventName}
                    onChange={handleChange}
                      type="text" 
                      placeholder=" Fashion Walk "
                      className="mobile-input-full h-10 px-6 py-4 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:border-[#88604c] text-lg transition-all"
                      style={{ width: '765px', marginLeft: '20px', marginBottom: '20px', paddingLeft: '20px', marginRight: '20px' }}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-slate-500 font-medium text-lg tracking-wider" style={{ marginLeft: '20px', marginBottom: '10px' }}>About The Event</label>
                    <textarea 
                    name="about"
                    value={formData.about}
                    onChange={handleChange}
                      rows="4"
                      placeholder="Describe the essence of the event..."
                      className="mobile-input-full px-6 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-[#88604c] text-lg transition-all"
                      style={{ width: '765px', marginLeft: '20px', marginBottom: '20px', paddingLeft: '20px', paddingTop: '10px' }}
                    />
                  </div>
                </div>
              </section>

              {/* Rules & Guidelines */}
              <section className="bg-white p-10 rounded-2xl border border-[#eaddca] shadow-xl" style={{ marginBottom: '50px' }}>
                <h2 className="text-2xl font-semibold mb-8 text-slate-800 border-b border-gray-200 pb-4">
                  <span style={{ display: 'block', marginTop: '20px', marginLeft: '20px', marginBottom: '10px' }}>
                    Rules & Guidelines
                  </span>
                </h2>          
                <div className="space-y-4">
                  {formData.rules.map((rule,i) => (
                    <div key={i} className="flex items-center gap-4" style={{ marginTop: '20px' }}>
                      <div className="h-10 w-10 rounded-full text-[#88604c] flex items-center justify-center shrink-0">
                        <IoMdCheckmarkCircleOutline size={24} strokeWidth={1} style={{ marginLeft: '20px' }} />
                      </div>                      
                      <input 
                        value={rule}
                        onChange={(e)=> handleRuleChange(i,e.target.value)}
                        type="text" 
                        placeholder={`Rule #${i}`}
                        className="w-full px-4 py-3 h-10 rounded-lg border border-gray-100 bg-gray-50 focus:outline-none focus:border-[#88604c] transition-colors"
                        style={{ paddingLeft: '20px', marginRight: '20px' }}
                      />

                      {/* Show remove button only if there are at least 2 rules */}
      {formData.rules.length > 1 && (
        <button 
          type="button"
          onClick={() => removeRuleField(i)}
          className="text-slate-300 hover:text-red-500 transition-colors p-2"
          title="Remove rule"
        >
          <span className="text-xl" style={{marginRight:'50px'}}>×</span>
        </button>
      )}
                    </div>
                  ))}
                  <button type="button" onClick={addRuleField} className="mt-4 text-[#88604c] font-bold hover:underline transition-all active:scale-95" style={{ marginTop: '30px', marginLeft: '20px', marginBottom: '20px' }}>+ Add more rules</button>
                </div>
              </section>

             {/* Eligibility & Team Details */}
<section className="bg-white p-10 rounded-xl border border-[#eaddca] shadow-xl" style={{ marginBottom: '50px' }}>
  <h2 className="text-2xl font-semibold mb-8 text-slate-800 border-b border-gray-200 pb-4">
    <span style={{ display: 'block', marginTop: '20px', marginLeft: '20px', marginBottom: '10px' }}>
      Eligibility & Team Details
    </span>
  </h2>               
  <div className="grid grid-cols-1 md:grid-cols-2 gap-14" style={{ marginBottom: '50px' }}>
     
     {/* First Box: Eligibility (Untouched) */}
     <div className="flex flex-col gap-2">
        <label className="text-slate-500 font-medium text-lg tracking-widest" style={{ marginTop: '20px', marginLeft: '20px', marginBottom: '10px' }}>Eligibility</label>
        <input name="eligibility" value={formData.eligibility} onChange={handleChange} type="text" placeholder="Open to all students" className="mobile-input-full h-10 px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:border-[#88604c] outline-none" style={{ marginLeft: '20px', paddingLeft: '20px', width: 'calc(100% - 20px)' }} />
     </div>
     
     {/* Second Box: Max Team Size (Fixed for Desktop and Mobile) */}
     <div className="flex flex-col gap-2">
        <label className="text-slate-500 font-medium text-lg tracking-widest" style={{ marginTop: '20px', marginLeft: '20px', marginBottom: '10px' }}>Max Team Size</label>
        <input 
          name="maxTeamSize"
          value={formData.maxTeamSize}
          onChange={handleChange}
          type="number" 
          placeholder="4" 
          /* We use both classes; the CSS media queries decide which one to activate */
          className="mobile-input-full desktop-eligibility-right mobile-eligibility-left h-10 px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:border-[#88604c] outline-none" 
          style={{ paddingLeft: '20px' }} 
        />
     </div>
  </div>
</section>
              {/* Event Media */}
              <section className="bg-white p-10 rounded-xl border border-[#eaddca] shadow-xl" style={{ marginBottom: '50px' }}>
                <h2 className="text-2xl font-semibold mb-8 text-slate-800 border-b border-gray-200 pb-4">
                  <span style={{ display: 'block', marginTop: '20px', marginLeft: '20px', marginBottom: '10px' }}>
                    Event Media
                  </span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 px-5">
                  <div className="flex flex-col gap-3 mobile-upload-gap">
                    <label className="text-lg font-medium text-slate-400 tracking-widest" style={{ marginLeft: '20px', marginTop:'20px', marginBottom:'10px' }}>Home Page Cover</label>
                    <input type="file" id="homeImageInput" hidden onChange={(e)=> setHomeImage(e.target.files[0])}></input>
                    <div
                     onClick={()=> document.getElementById('homeImageInput').click()}
                     className="mobile-media-box mobile-upload-box h-48 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 hover:border-[#88604c] hover:text-[#88604c] transition-all group" style={{ marginLeft: '20px' }}>
                      <FaCloudUploadAlt size={40} className="group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-bold mt-3">{homeImage? homeImage.name:'Upload Thumbnail'}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-lg font-medium text-slate-400 tracking-widest" style={{ marginLeft: '20px', marginTop:'20px', marginBottom:'10px' }}>Details Page Poster</label>
                    <input type="file" id="detailImageInput" hidden onChange={(e) => setDetailImage(e.target.files[0])}></input>
                    <div
                     onClick={()=>document.getElementById('detailImageInput').click()}
                     className="mobile-media-box mobile-upload-box h-48 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 hover:border-[#88604c] hover:text-[#88604c] transition-all group" style={{ marginRight: '20px' }}>
                      <FaCloudUploadAlt size={40} className="group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-bold mt-3">{detailImage ? detailImage.name : 'UPLOAD MAIN POSTER'}</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-10 ml-6 italic" style={{marginTop:'30px', marginBottom:'20px', marginLeft:'20px'}}>
                  * Preferred ratios: 1:1 for Home Cover, 16:9 for Details Poster.
                </p>
              </section>
            </div>

            {/* Sidebar (Logistics) */}
            <aside className="mobile-logistics-center lg:w-96 lg:sticky lg:top-24 flex-shrink-0" style={{ marginTop: '100px' }}>
              <div className="mobile-card-width bg-white p-8 rounded-2xl border border-[#eaddca] shadow-xl" style={{ marginBottom: '50px' }}>
                <h2 className="text-xl font-bold mb-8 text-slate-800" style={{ marginTop: '20px', marginLeft: '20px', marginBottom: '20px' }}>Logistics</h2>
                <div className="space-y-6 mb-10">
                  <div className="flex flex-col gap-2">
                    <label className="text-slate-500 font-medium text-sm tracking-widest" style={{ marginLeft: '20px', marginTop: '10px', marginBottom: '10px' }}>Date</label>
                    <input name="date" value={formData.date} onChange={handleChange} type="date" className="h-11 px-4 rounded-xl border border-gray-200 bg-gray-50 focus:border-[#88604c] outline-none" style={{ marginLeft: '20px', width: 'calc(100% - 40px)', paddingLeft: '20px', paddingRight: '20px' }} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-slate-500 font-medium text-sm tracking-widest" style={{ marginLeft: '20px', marginTop: '10px', marginBottom: '10px' }}>Time</label>
                    <input  name="time" value={formData.time} onChange={handleChange} type="time" className="h-11 px-4 rounded-xl border border-gray-200 bg-gray-50 focus:border-[#88604c] outline-none" style={{ marginLeft: '20px', width: 'calc(100% - 40px)', paddingLeft: '20px', paddingRight: '20px' }} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-slate-500 font-medium text-sm tracking-widest" style={{ marginLeft: '20px', marginTop: '10px', marginBottom: '10px' }}>Venue</label>
                    <input name="venue" value={formData.venue} onChange={handleChange} type="text" placeholder="Venue Name" className="h-11 px-4 rounded-xl border border-gray-200 bg-gray-50 focus:border-[#88604c] outline-none" style={{ marginLeft: '20px', width: 'calc(100% - 40px)', paddingLeft: '20px', paddingRight: '20px' }} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-slate-500 font-medium text-sm tracking-widest" style={{ marginLeft: '20px', marginTop: '10px', marginBottom: '10px' }}>Max Slots</label>
                    <input name="maxSlots" value={formData.maxSlots} onChange={handleChange} type="number" placeholder="e.g. 50" className="h-11 px-4 rounded-xl border border-gray-200 bg-gray-50 focus:border-[#88604c] outline-none" style={{ marginLeft: '20px', width: 'calc(100% - 40px)', paddingLeft: '20px', paddingRight: '20px' }} />
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={handlePublish}
                    className="h-12 text-white text-xl font-bold rounded-xl shadow-lg transition-all hover:brightness-110 active:scale-95" 
                    style={{ backgroundColor: '#88604c', width: 'calc(100% - 40px)', marginLeft: '20px', marginTop:'30px', color:'#ffffff' }}
                  >
                    Publish Event
                  </button>
                  <button onClick={handleDiscard} className="w-full h-12 text-gray-400 font-bold rounded-xl border border-gray-200 hover:bg-gray-50 transition-all active:scale-95" style={{ marginBottom: '20px' }}>
                    Discard Draft
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Addevents;