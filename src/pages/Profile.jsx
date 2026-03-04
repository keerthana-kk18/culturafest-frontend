import React, { useState,useEffect } from "react";
import { BsArrowLeft, BsList, BsX } from "react-icons/bs";
import { LiaHomeSolid } from "react-icons/lia";
import { PiNotepad } from "react-icons/pi";
import { GoTrophy } from "react-icons/go";
import { FiUser } from "react-icons/fi";
import { LuLogOut } from "react-icons/lu";
import img from "../images/logo.png";
import { Link,useNavigate } from "react-router-dom";

const Profile = () => {
    const navigate = useNavigate();
    const [activeItem, setActiveItem] = useState('Profile');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const [isEditing, setIsEditing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const [user, setUser] = useState({ fullname: '', college: '' });
    
     useEffect(() => {
  const fetchProfile = async () => {
    // 1. Get the ID from localStorage
    const savedUser = localStorage.getItem("studentUser");
    
    if (!savedUser) {
      navigate('/login');
      return;
    }

    const userData = JSON.parse(savedUser);
    
    // Optional: Set the navbar name immediately from localStorage so it doesn't say "Loading"
    setUser({
      fullname: userData.fullname,
      college: userData.college
    });

    try {
      // 2. Fetch the LATEST data from your new Backend route
      const response = await fetch(`http://localhost:4000/api/student/profile/${userData._id}`);
      const result = await response.json();

      if (result.success) {
        // 3. Update the Form fields (The inputs in the middle of the page)
        setFormData({
          fullName: result.data.fullname,
          college: result.data.college,
          email: result.data.email 
        });

        // 4. Update the Navbar state (The text at the top right)
        // This ensures the Navbar matches the Database perfectly
        setUser({
          fullname: result.data.fullname,
          college: result.data.college
        });
      }
    } catch (error) {
      console.error("Error connecting to server:", error);
    }
  };

  fetchProfile();
}, [navigate]);

const [formData, setFormData] = useState({
  fullName: "",
  college: "",
  email: ""
});

const handleSave = () => {
  // Add your save logic here (e.g., API call)
  setIsEditing(false);
  setShowSuccess(true);

  setTimeout(() => {
    setShowSuccess(false);
  }, 3000);
};

const handleCancel = () => {
  setIsEditing(false);
  // Optional: Reset fields to original values here
};
    
    
    const navItems = [
        { name: 'Home', icon: <LiaHomeSolid size={20} />, path: '/userhome' },
        { name: 'My Registrations', icon: <PiNotepad size={20} />, path:'/myreg' },
        { name: 'Leaderboard', icon: <GoTrophy size={20} />, path:'/leaderboard' },
        { name: 'Profile', icon: <FiUser size={20} />, path:'/prof' },
      ];
  return (
   <div className="min-h-screen bg-white">
      <style>{`
        @media (max-width: 768px) {
          .res-container { margin-left: 20px !important; margin-right: 20px !important; }
          .nav-logo-text { font-size: 1.1rem !important; }
          .nav-logo-img { height: 1.8rem !important; width: 1.8rem !important; }
          .nav-left-box { margin-left: 10px !important; }
          .nav-right-box { margin-right: 15px !important; gap: 8px !important; }
          
           .mobile-footer-logout { 
            display: flex !important; 
            justify-content: flex-start !important; 
            padding: 20px 0px 40px 0px !important;
            border-top: 2.5px solid #cccccc !important; 
            box-shadow: 0 25px 30px -5px rgba(0, 0, 0, 0.15) !important;
            margin-top: 60px !important;
          }
          .mobile-logout-btn-container {
            margin-left: 25px !important;
          }
        }
      `}</style>

      {/* Navigation */}
            <nav className="flex items-center justify-between px-4 md:px-8 h-16 bg-white shadow-md sticky top-0 z-50">
              <div className="flex items-center gap-2 nav-left-box" style={{ marginLeft: '30px' }}>
                <div className="h-10 w-10 overflow-hidden rounded-xl nav-logo-img">
                  <img src={img} alt="Logo" className="h-full w-full object-cover" />
                </div>
                <span className="text-2xl font-bold text-gray-800 nav-logo-text">CulturaFest</span>
              </div>
      
              {/* Desktop Links */}
              <div className="hidden lg:flex items-center gap-8 font-medium">
                {navItems.map((item) => (
                  <Link key={item.name} to={item.path || "#"}>
                    <button
                      onClick={() => setActiveItem(item.name)}
                      className="flex items-center gap-2 text-gray-500 outline-none hover:scale-105 transition-all"
                    >
                      {item.icon}
                      <span className={activeItem === item.name ? "text-black font-bold" : "text-gray-500"}>{item.name}</span>
                    </button>
                  </Link>
                ))}
              </div>
      
              <div className="flex items-center gap-10" style={{ marginRight: '40px' }}>
            <div className="text-right">
              <p className="font-bold text-gray-800 leading-tight">{user.fullname || "Loading..."}</p>
              <p className="text-xs text-gray-500">{user.college}</p>
            </div>
                
                {/* Desktop Logout - Unified Red */}
                <Link to='/home' className="hidden lg:flex">
                  <button className="flex items-center gap-1 font-semibold" style={{ color: '#ef4444' }}>
                    <LuLogOut size={20} style={{ color: '#ef4444' }} />
                    <span>Logout</span>
                  </button>
                </Link>
      
                <button className="lg:hidden text-gray-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                  {isMenuOpen ? <BsX size={26} /> : <BsList size={26} />}
                </button>
              </div>
            </nav>
      
            {/* Mobile Toggle Menu - Added Hover Scale & Fixed Spacing */}
            {isMenuOpen && (
              <div className="lg:hidden px-4 py-4">
                <div 
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col"
                  style={{ paddingTop: '20px', paddingBottom: '20px' }}
                >
                  <div className="flex flex-col gap-2">
                    {navItems.map((item) => (
                      <Link 
                        key={item.name} 
                        to={item.path || "#"} 
                        onClick={() => setIsMenuOpen(false)} 
                        className="flex items-center gap-4 p-5 mx-2 text-gray-700 font-medium rounded-xl transition-all 
                                   hover:scale-[1.03] hover:bg-gray-50 hover:translate-x-1
                                   active:shadow-lg active:bg-gray-100 active:scale-[0.98] outline-none"
                      >
                        <span className="text-gray-500">{item.icon}</span>
                        <span className="text-lg">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
             <div className="min-h-screen w-full bg-[#fdf9f4]">
            <div className="res-container" style={{ marginLeft: '430px', marginRight: '130px' }}>
                    <Link to='/userhome'>
                      <div className="flex items-center text-gray-600 mb-6 cursor-pointer">
                        <BsArrowLeft size={18} className="mr-2" style={{marginTop:'40px'}}/>
                        <span className="text-sm" style={{marginTop:'40px'}}>Back to Home</span>

          
                      </div>
                    </Link>
            </div>
            
            {/* Profile Card Section */}
             
<div className="flex justify-center items-center pb-12" style={{paddingTop:'30px', paddingBottom:'30px'}}>
  <div className="w-full max-w-2xl bg-white border border-gray-100 shadow-2xl rounded-2xl p-8 md:p-12">
    
    {/* Avatar Circle */}
    <div className="flex justify-center mb-6" style={{marginTop:'30px'}}>
      <div className="h-24 w-24 bg-[#88604c] rounded-full flex items-center justify-center text-white text-3xl font-bold">
        A
      </div>
    </div>

    <h2 className="text-2xl font-bold text-center text-gray-800 mb-8" style={{marginTop:'20px'}}>My Profile</h2>

    {/* Form Fields */}
   <div className="space-y-6" style={{ marginLeft: '40px', marginRight: '40px', marginTop: '20px' }}>

  {/* Full Name */}
  <div>
    <label className="flex items-center gap-2 text-lg font-bold text-gray-800 mb-2" style={{ marginBottom: '10px' }}>
       Full Name
    </label>
    <input
      type="text"
      disabled={!isEditing}
      value={formData.fullName}
      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
      className="w-full h-10 p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none"
      style={{ 
        paddingLeft: '20px', 
        backgroundColor: isEditing ? '#ffffff' : '#f9fafb', 
        color: isEditing ? '#000000' : '#9ca3af',
        border: isEditing ? '1px solid #d1d5db' : '1px solid #e5e7eb'
      }}
    />
  </div>

  {/* Email Address - Always Disabled */}
  <div>
    <label className="flex items-center gap-2 text-lg font-bold text-gray-800 mb-2" style={{ marginBottom: '10px', marginTop: '20px' }}>
      Email Address
    </label>
    <input 
      type="email" 
      disabled 
      value={formData.email} 
      className="w-full h-10 p-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-400 outline-none"
      style={{ paddingLeft: '20px' }}
    />
    <p className="text-sm text-gray-400 mt-1 ml-1" style={{ marginTop: '10px' }}>Email cannot be changed</p>
  </div>

  {/* College */}
  <div>
    <label className="flex items-center gap-2 text-lg font-bold text-gray-800 mb-2" style={{ marginBottom: '10px', marginTop: '20px' }}>
       College
    </label>
    <input
      type="text"
      disabled={!isEditing}
      value={formData.college}
      onChange={(e) => setFormData({ ...formData, college: e.target.value })}
      className="w-full h-10 p-3 bg-gray-50 border border-gray-200 rounded-lg outline-none"
      style={{ 
        paddingLeft: '20px', 
        backgroundColor: isEditing ? '#ffffff' : '#f9fafb', 
        color: isEditing ? '#000000' : '#9ca3af',
        border: isEditing ? '1px solid #d1d5db' : '1px solid #e5e7eb'
      }}
    />
  </div>

  {/* Conditional Buttons */}
  <div style={{ marginTop: '40px', marginBottom: '40px' }}>
    {!isEditing ? (
      <button
        onClick={() => setIsEditing(true)}
        className="w-full text-white font-bold h-10 rounded-lg transition-colors flex items-center justify-center"
        style={{ backgroundColor: '#88604c', color: '#ffffff' }}
      >
        Edit Profile
      </button>
    ) : (
      <div className="flex gap-4">
        <button
          onClick={handleSave}
          className="flex-1 text-white font-bold h-10 rounded-lg flex items-center justify-center gap-2"
          style={{ backgroundColor: '#88604c', color: '#ffffff' }}
        >
          {/* Using your existing PiNotepad icon for the save button style */}
           Save Changes
        </button>

        <button
          onClick={handleCancel}
          className="flex-1 font-bold h-10 rounded-lg border border-gray-600"
          style={{ backgroundColor: '#f3f4f6', color: '#4b5563',border: '1px solid #9ca3af' }}
        >
          Cancel
        </button>
      </div>
    )}
  </div>

 {showSuccess && (
  <div 
    className="fixed bottom-10 right-10 bg-white shadow-2xl rounded-lg p-5 transition-all h-24 w-36"
    style={{ 
      minWidth: '300px', 
      zIndex: 9999, // Extremely high z-index to ensure visibility
      borderTop: '1px solid #f3f4f6',
      borderRight: '1px solid #f3f4f6',
      borderBottom: '1px solid #f3f4f6'
    }}
  >
    <h4 className="font-medium text-black text-lg" style={{marginTop:'20px', marginBottom:'5px', marginLeft:'20px'}}>Profile Updated</h4>
    <p className="text-gray-600 text-sm" style={{marginBottom:'20px', marginLeft:'20px'}}>Your profile has been saved successfully.</p>
  </div>
)}
</div>
  </div>
</div>
</div>
  {/* Footer Logout (Mobile) */}
        <div className="mobile-footer-logout lg:hidden w-full">
          <Link to='/home' className="mobile-logout-btn-container">
            <button className="flex items-center gap-2 font-bold py-2" style={{ color: '#ef4444', background: 'transparent' }}>
              <LuLogOut size={22} style={{ color: '#ef4444' }} />
              <span style={{ color: '#ef4444' }}>Logout</span>
            </button>
          </Link>
        </div>
            </div>
  )
}


export default Profile