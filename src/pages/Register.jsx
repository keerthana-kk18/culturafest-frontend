import React, { useState } from 'react';
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', college: '', password: '', confirmPassword: '', agreeTerms: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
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
              { label: 'Full Name', name: 'fullName', type: 'text', placeholder: 'Enter your full name' },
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

            <div>
              <label className="block text-sm font-semibold text-gray-700" style={{marginBottom:'5px'}}>College</label>
              <div className="relative">
                <select 
                  name="college"
                  className="w-lg h-10 px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-gray-300 focus:bg-white outline-none appearance-none text-gray-500 responsive-input"
                  onChange={handleChange} style={{marginBottom:'10px', paddingLeft:'10px'}}
                >
                  <option value="">Select your college</option>
                  <option value="mit">MIT Institute</option>
                  <option value="stanford">Stanford University</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700" style={{marginBottom:'5px'}}>Password</label>
              <div className="relative">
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
                  className="absolute inset-y-0 flex items-center pr-4 text-gray-400" 
                  style={{left: '280px', top: '-10px'}} // Positions icon exactly where it appears in your image
                >
                  {/* {showPassword ? <IoEyeOffOutline size={20}/> : <IoEyeOutline size={20}/>} */}
                </button>
              </div>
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