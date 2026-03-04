import React, { useState } from 'react';
import { IoEyeOutline, IoEyeOffOutline,IoChevronDownOutline,IoSearchOutline } from "react-icons/io5";
import { Link,useNavigate } from 'react-router-dom';
import {toast} from 'react-hot-toast'
import { registerStudent } from '../api/api';

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullname: '', email: '', phone: '', college: '', password: '', confirmPassword: '', agreeTerms: false
  });

  const [passwordError, setPasswordError] = useState("");

  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const kannurColleges = [
  "Sree Narayana Guru College of Advanced Studies, Thottada",
  "Sree Narayana Guru College of Arts & Science, Iritty",
  "De-Paul Arts and Science College, Edathotty",
  "MM Knowledge Arts and Science College, Thaliparamba",
  "Concord Arts and Science College, Muttannur",
  "NEST Institute of Humanities and Basic Sciences, Karivellur",
  "NAHER Arts and Science College, Kanhirode",
  "Navajyothi College, Cherupuzha",
  "Wadihuda Institute of Research and Advanced Studies, Vilayancode",
  "Morazha Co-operative Arts & Science College, Morazha",
  "Pilathara Co-op Arts & Science College, Nareekamvalli",
  "AMSTECK Arts & Science College, Kalliassery",
  "Our College of Applied Sciences, Timiri",
  "SIBGA Institute of Advanced Studies, Irikkur",
  "M.E.S. College, Naravoor",
  "St. Joseph's College, Pilathara",
  "Don Bosco Arts & Science College, Angadikkadavu",
  "Chinmaya Arts & Science College for Women, Chala",
  "I.T.M. College of Arts & Science, Mayyil",
  "Mahatma Gandhi Arts & Science College, Chendayad",
  "Deva Matha Arts & Science College",
  "Taliparamba Arts & Science College",
  "Sir Syed Institute for Technical Studies, Karimbam",
  "Aditya Kiran College of Applied Studies, Kuttoor",
  "Gurudev Arts & Science College, Mathil",
  "Marthoma College for Hearing Impaired, Cherkala",
  "Thrikkaripur Arts & Science College, Kasaragod",
  "Sreenarayana College of Management Studies, Periya",
  "St. Jude’s Arts & Science College, Vellarikkundu",
  "Malik Deenar College of Graduate Studies, Seethangoli",
  "Greenwoods Arts & Science College, Palakkunnu",
  "Peoples Co-operative Arts & Science College, Munnad",
  "SNDP Yogam Arts & Science College, Kalichanadukkam",
  "Sa-Adiya Arts & Science College, Koliyadukkam",
  "Malabar Islamic Complex Arts & Science College, Thekkil",
  "St. Pius X College, Rajapuram",
  "BEJA Model College of Arts & Science, Nettanige",
  "S.E.S. College, Sreekandapuram",
  "Mary Matha Arts & Science College, Mananthavady",
  "College of Applied Science, Cheemeni",
  "College of Applied Science, Manjeswaram",
  "Model College, Madikkai, Kanhangad",
  "College of Applied Science, Pattuvam",
  "College of Applied Science, Kuthuparamba",
  "College of Applied Science, Neruvambaram",
  "EMS Memorial College of Applied Science, Iritty",
  "P.K.K.M. College of Applied Science, Mananthavady",
  "Kuniya College of Arts & Science",
  "Kannur University"
];

const filteredColleges = kannurColleges.filter(college =>
    college.toLowerCase().includes(searchTerm.toLowerCase())
  );

  React.useEffect(() => {
  const handleClickOutside = () => setIsOpen(false);
  if (isOpen) {
    window.addEventListener('click', handleClickOutside);
  }
  return () => window.removeEventListener('click', handleClickOutside);
}, [isOpen]);

  const handleSelect = (collegeName) => {
    setFormData({ ...formData, college: collegeName });
    setIsOpen(false);
    setSearchTerm(""); 
  };

  const handleChange = (e) => {
  const { name, value, type, checked } = e.target;
  const newValue = type === 'checkbox' ? checked : value;

  setFormData(prev => ({ ...prev, [name]: newValue }));

  // --- ADD THIS LOGIC ---
  if (name === "password") {
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    
    if (value.length > 0 && !passwordRegex.test(value)) {
      setPasswordError("Password must be 6+ characters with letters and numbers.");
    } else {
      setPasswordError(""); // Clears the error if the password is valid
    }
  }
};

 const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("Submit button clicked!"); // Check console

  // 1. Validation Checks with Alerts for debugging
  if (!formData.agreeTerms) {
    alert("You must agree to terms");
    return toast.error("Please agree to the Terms & Conditions");
  }

  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
  if (!passwordRegex.test(formData.password)) {
    alert("Password regex failed! Needs 1 letter and 1 number.");
    return toast.error("Password must be at least 6 characters with letters and numbers.");
  }

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords don't match");
    return toast.error("Passwords do not match!");
  }

  try {
    console.log("Attempting to send to backend...", formData);
    const response = await registerStudent(formData);
    
    console.log("Success Response:", response.data);

    if (response.data?.success) {
      toast.success("Registration Successful!");
      navigate('/login');
    }
  } catch (error) {
    console.error("Axios Error:", error);
    // This will tell you if the server is down or the URL is wrong
    const errorMsg = error.response?.data?.message || "Server connection failed";
    toast.error(errorMsg);
  }
};
  return (
    <div className="min-h-screen bg-[#dac3b7] flex items-center justify-center p-4 font-sans">
      {/* STYLING NOTE: Added 'max-width' logic for mobile 
          to prevent the 'w-lg' inputs from overflowing the screen.
      */}
      <style>{`
        @media (max-width: 768px) {
          .responsive-form-container { margin-left: 0px !important; padding: 20px !important; }
          .responsive-input { width: 100% !important; }
        }
      `}</style>

      <div className="flex flex-col md:flex-row w-full max-w-6xl bg-white shadow-2xl rounded-3xl overflow-hidden min-h-[85vh]">
        
        {/* Left Section: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-16 overflow-y-auto responsive-form-container" style={{marginLeft:'30px', marginTop:'20px'}}>
          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            
            {[
              { label: 'Full Name', name: 'fullname', type: 'text', placeholder: 'Enter your full name' },
              { label: 'Email Address', name: 'email', type: 'email', placeholder: 'Enter your email' },
              { label: 'Phone Number', name: 'phone', type: 'tel', placeholder: 'Enter your phone number' },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-semibold text-gray-700" style={{marginBottom:'5px', marginTop:'5px'}}>{field.label}</label>
                <div className="relative">
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    className="w-lg h-10 px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-gray-300 focus:bg-white outline-none transition-all responsive-input" 
                    style={{marginBottom:'10px', paddingLeft:'10px'}}
                    onChange={handleChange}
                  />
                </div>
              </div>
            ))}

            <div className="w-full max-w-lg" >
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">College</label>
      
      <div className="relative" onClick={(e) => e.stopPropagation()}>
        {/* The Display Box (Acts like the select field) */}
        <div 
          onClick={(e) => setIsOpen(!isOpen)}
          className={`w-full h-11 px-4 flex items-center justify-between bg-gray-50 border ${isOpen ? 'border-[#88604c] ring-1 ring-[#88604c]/20' : 'border-gray-200'} rounded-xl cursor-pointer transition-all`}
         >
          <span className={formData.college ? "text-gray-800" : "text-gray-500"} style={{paddingLeft:'10px'}}>
            {formData.college || "Select your college"}
          </span>
          <IoChevronDownOutline className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>

        {/* The Dropdown Menu - Appears UNDER the field */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            
            {/* Search Bar inside dropdown */}
            <div className="p-3 border-b border-gray-50 sticky top-0 bg-white">
              <div className="relative">
                <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="text"
                  placeholder="Search college..."
                  className="w-full h-[40px] pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#88604c]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  autoFocus
                  style={{paddingLeft:'40px'}}
                />
              </div>
            </div>

            {/* List of Colleges */}
            <ul className="max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200">
              {filteredColleges.length > 0 ? (
                filteredColleges.map((college, index) => (
                  <li 
                    key={index}
                    onClick={() => handleSelect(college)}
                    className="px-4 py-3 text-sm text-gray-600 hover:bg-[#fff5e6] hover:text-[#88604c] cursor-pointer transition-colors border-b border-gray-50 last:border-none"
                  >
                    {college}
                  </li>
                ))
              ) : (
                <li className="px-4 py-8 text-center text-gray-400 text-sm italic">
                  No colleges found
                </li>
              )}
            </ul>
          </div>
        )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700" style={{marginBottom:'5px'}}>Password</label>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  className="w-lg h-10 px-4 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-gray-300 focus:bg-white outline-none transition-all responsive-input"
                  onChange={handleChange} style={{marginBottom:'10px', paddingLeft:'10px'}}
                />
                <button 
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    // Removed the left: 280px and top: -10px that were breaking it
    className="absolute right-4 text-gray-400 hover:text-gray-600 focus:outline-none"
  >
    {showPassword ? <IoEyeOffOutline size={20}/> : <IoEyeOutline size={20}/>}
  </button>
              </div>
              {passwordError && (
    <p className="text-red-500 text-[11px] mt-1 mb-2 font-medium">
      {passwordError}
    </p>
  )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700" style={{marginBottom:'5px'}}>Confirm Password</label>
              <div className="relative">
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  className="w-lg h-10 px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-gray-300 focus:bg-white outline-none transition-all responsive-input"
                  onChange={handleChange} style={{marginBottom:'5px', paddingLeft:'10px'}}
                />
              </div>
            </div>

            <div className="flex items-center space-x-3" style={{marginBottom:'20px'}}>
  <input 
    type="checkbox" 
    name="agreeTerms"
    /* Changed from w-5 h-5 to w-4 h-4 to decrease the size */
    className="w-4 h-4 rounded border-gray-300 accent-[#88604c] cursor-pointer"
    onChange={handleChange}
  /> 
  
  {/* Keeps the text size we fixed earlier: small for mobile, standard for desktop */}
  <p className="text-gray-600 text-[11px] md:text-sm" style={{paddingLeft:'5px'}}>
    I agree to the <span className="text-[#88604c] font-medium cursor-pointer">Terms & Conditions</span> and <span className="text-[#88604c] font-medium cursor-pointer">Privacy Policy</span>
  </p>
</div>
            <button 
              type="submit"
              className="w-lg h-10 py-4 rounded-lg text-white text-lg flex items-center justify-center space-x-2 hover:opacity-90 transition-transform active:scale-[0.98] shadow-lg responsive-input" 
              style={{backgroundColor:'#88604c', color:'#ffffff'}}
            >
              <span>Create Account</span>
            </button>
{/* This container now matches your input width (w-lg) and uses flex to center contents */}
<div className="flex flex-col items-center w-full md:w-lg pt-4" style={{marginLeft: '0px'}}> 
  <Link to='/login' className="text-center"> 
    <p className="text-gray-500">
      Already have an account? <span className="text-[#88604c] font-bold cursor-pointer">Sign In</span>
    </p>
  </Link>
  
  <Link to='/home' className="w-full">
    <button 
      type="button" 
      className="text-gray-400 hover:text-gray-600 transition-colors flex items-center justify-center w-full" 
      style={{ marginTop: '10px', fontSize: '13px' }}
    >
      ← Back to Home
    </button>
  </Link>
</div>
          </form>
        </div>

        {/* Right Section: Info Panel */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-[#4b2e1f] via-[#8b5e3c] to-[#dfaa79] p-16 text-white flex-col justify-center relative">
          <div className='text-center' style={{marginLeft:'40px'}}>
            <i><h3 className="text-5xl font-extrabold leading-tight" style={{marginBottom:'20px', fontFamily:'math'}}>Begin Your<br />Creative Journey</h3></i>
            <i><p className="text-xl mb-10 text-teal-50 opacity-90 leading-relaxed" style={{fontFamily:'emoji'}}>
              Register now to participate in 50+ exciting events across music, dance, art, and more!
            </p></i>
          </div>
          <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-40 h-40 bg-black/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Register;