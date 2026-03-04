import React, { useState, useRef } from "react";
import { FaLock } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Forgotpassword = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const inputsRef = useRef([]);

  // Send OTP
  const handleSendOTP = async () => {
    try {
      await axios.post("http://localhost:4000/api/students/sendotp", { email });
      alert("OTP sent to your email");
    } catch (error) {
      alert(error.response?.data?.message || "Error sending OTP");
    }
  };

  // Handle OTP change with auto focus
  const handleOtpChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  // Handle backspace move
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  // Verify OTP and reset password
 const handleVerifyOTP = async () => {
  const finalOtp = otp.join("").trim(); 
  const trimmedPassword = newPassword.trim();

  // 1. Validations
  if (finalOtp.length < 6) {
    alert("Please enter the full 6-digit OTP.");
    return;
  }

  if (!trimmedPassword || trimmedPassword.length < 6) {
    alert("Please enter a new password (min 6 characters).");
    return;
  }

  try {
    setLoading(true); // Start loading

    const response = await axios.post("http://localhost:4000/api/students/verifyotp", {
      email: email.toLowerCase().trim(), // Send consistent email format
      otp: finalOtp, 
      newPassword: trimmedPassword,
    });

    // 2. Handle Success
    if (response.data.success || response.status === 200) {
      alert("Password reset successfully! ✅");
      navigate("/login"); 
    }
  } catch (error) {
    // 3. Specific Error Handling
    const errorMessage = error.response?.data?.message || "Something went wrong. Please try again.";
    alert(errorMessage);
  } finally {
    setLoading(false); // Stop loading regardless of success/fail
  }
};
  return (
    <div className="w-screen h-screen bg-gradient-to-br from-stone-100 via-orange-50 to-emerald-50 flex items-center justify-center relative overflow-hidden">

      {/* Floating shapes */}
      {/* <div className="absolute top-20 left-10 w-24 h-24 bg-stone-200 rounded-full opacity-40 hidden md:block" />
      <div className="absolute bottom-32 left-40 w-16 h-16 bg-amber-100 rounded-full opacity-40 hidden md:block" />
      <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-orange-100 rounded-full opacity-40 hidden md:block" />
      <div className="absolute top-10 right-10 w-12 h-12 bg-stone-300 rounded-full opacity-30 hidden md:block" /> */}

      {/* Card */}
      <div className="w-[90%] max-w-md rounded-3xl bg-white/90 backdrop-blur-xl 
                      border border-pink-100/30 p-8 text-gray-800 shadow-xl relative z-10"
                      style={{border: '1.5px solid #dccdb4'}}>

        {/* Header */}
        <div className="text-center mb-6" style={{marginTop:'40px'}}>
          <div style={{marginLeft:'200px', marginBottom:'20px'}}>
          <div className="w-12 h-12 mx-auto mb-3 rounded-full 
                          bg-[#fcf1e9] flex items-center justify-center">
            <FaLock className="text-[#88604c] text-xl"  />
          </div>
          </div>

          <h2 className="text-2xl font-semibold" style={{marginBottom:'10px'}}>Forgot Password?</h2>
          <p className="text-sm text-gray-600 mt-1" style={{marginBottom:'40px'}}>
            Enter your email to receive a verification code
          </p>
        </div>

        {/* Email Input */}
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-[390px] mb-4 px-4 py-3 rounded-lg bg-white h-[56px]
                     border border-gray-200 outline-none
                     placeholder-gray-400 focus:ring-2 focus:ring-[#dccdb4]"
          style={{marginLeft:'30px', paddingLeft:'20px', marginBottom:'30px'}}           
        />

        {/* Send OTP Button */}
        <button
          onClick={handleSendOTP}
          style={{ 
            backgroundColor: "#88604c",
            backdropFilter: "blur(10px)", 
            marginLeft:'30px',
            color:'#ffffff',
            marginBottom:'30px'
          }}
          className="w-[390px]  py-3 rounded-xl text-white font-semibold  h-[50px]
                     hover:bg-pink-300 transition shadow-md mb-6"
                   
        >
          Send OTP
        </button>

        {/* OTP Divider */}
        <div className="flex items-center my-4" style={{marginBottom:'30px', marginLeft:'20px', marginRight:'30px'}}>
          <div className="flex-grow border-t border-gray-200" />
          <span className="px-3 text-sm text-gray-500" style={{paddingLeft:'20px', paddingRight:'20px'}}>OTP</span>
          <div className="flex-grow border-t border-gray-200" />
        </div>

        {/* OTP Inputs */}
        <div className="flex justify-between mb-4" style={{marginLeft:'30px', marginRight:'30px'}}>
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={digit}
              ref={(el) => (inputsRef.current[index] = el)}
              onChange={(e) => handleOtpChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-12 text-center text-lg rounded-xl
                         bg-white border border-gray-200
                         outline-none focus:ring-2 focus:ring-[#dccdb4]"
            />
          ))}
        </div>

        {/* New Password Input */}
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-[390px] mb-4 px-4 py-3 rounded-lg bg-white h-[56px]
                     border border-gray-200 outline-none
                     placeholder-gray-400 focus:ring-2 focus:ring-[#dccdb4]"
           style={{marginLeft:'30px', paddingLeft:'20px', marginBottom:'30px', marginTop:'30px'}}             
        />

        {/* Verify OTP Button */}
        <button
          onClick={handleVerifyOTP}
          disabled={loading}
          style={{ 
            backgroundColor: "#88604c",
            backdropFilter: "blur(10px)",
            color:'#ffffff',
            marginLeft:'30px'
          }}
          className="w-[390px] py-3 rounded-2xl text-white font-semibold h-[50px]
                     hover:bg-pink-300 transition shadow-md mb-4"
               
        >
         {loading? "Processing..." : "Verify & Reset Password"}
        </button>

        {/* <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full mb-4 px-4 py-3 rounded-xl bg-white
                     border border-gray-200 outline-none
                     placeholder-gray-400 focus:ring-2 focus:ring-pink-300"
        /> */}
      {/* <button
          onClick={handleVerifyOTP}
          disabled={loading}
          className={`w-full py-3 rounded-2xl text-white font-bold transition-all shadow-md ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#e08594] hover:bg-pink-400"
          }`}
        >
          {loading ? "Updating..." : "SUBMIT NEW PASSWORD"}
        </button>
         */}
        <p onClick={() => navigate("/login")} className="mt-4 text-center text-gray-600 hover:text-[#88604c] cursor-pointer transition"
          style={{marginTop:'20px', marginBottom:'20px'}}>
          Back to Login
        </p>

      </div>
    </div>
  );
};

export default Forgotpassword;