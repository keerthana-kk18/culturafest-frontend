import React, { useState } from "react";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { IoArrowBack } from "react-icons/io5";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom"
import img from "../images/logo.png";
import { Link } from "react-router-dom";
import { loginStudent } from "../api/api";


const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await loginStudent(formData);
    
    if (response.data && response.data.success) {
      const user = response.data.student; 
      
      // Save user to localStorage (includes usertype: 'admin' or 'student')
      localStorage.setItem("studentUser", JSON.stringify(user));

      // FIX: Use 'usertype' (matches your Mongoose model) instead of 'role'
      // Also adding a hard check for your admin email for testing
      if (user.usertype === 'admin' || user.email === 'admin@gmail.com') {
        toast.success(`Welcome Admin, ${user.fullname}`);
        navigate('/admin'); // Or '/admindashboard' depending on your Route path
      } else {
        toast.success("Login Successful");
        navigate('/userhome');
      }
    }
  } catch (error) {
    console.error("Login error:", error);
    toast.error(error.response?.data?.message || "Login failed");
  }
};
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#dac3b7]">
      <div className="absolute bottom-10 left-10 w-24 h-24 bg-[#d4a790] rounded-full opacity-60 hidden md:block" />
      <div className="absolute bottom-25 left-25 w-16 h-16 bg-[#a5816f] rounded-full opacity-60 hidden md:block" />
      <div className="absolute top-10 right-10 w-24 h-24 bg-[#d4a790] rounded-full opacity-60 hidden md:block" />
      <div className="absolute top-20 right-28 w-16 h-16 bg-[#a5816f] rounded-full opacity-60 hidden md:block" />

      <div className="flex w-[900px] h-[600px] rounded-[36px] shadow-2xl bg-white overflow-hidden">

        {/* LEFT */}
        <div className="w-1/2 flex items-center justify-center bg-gradient-to-br from-[#4b2e1f] via-[#8b5e3c] to-[#dfaa79]">
          <div className="w-[340px] text-white">

            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-12 rounded-3xl bg-white/20 overflow-hidden">
                <img src={img} alt="logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">CulturaFest</h2>
                <p className="text-xs opacity-70">2026</p>
              </div>
            </div><br></br>

            <h1 className="text-4xl font-extrabold leading-tight mb-5">
              Welcome to <br /> Cultural Excellence
            </h1>

            <p className="italic mb-8 text-white/90">
              Be a part of Kannur University’s biggest cultural fest where thousands
              of students showcase their talents
            </p><br></br>

            <div className="flex gap-6">
              <div className="w-24 h-24 rounded-3xl bg-white/10 flex flex-col items-center justify-center border border-white/20">
                <span className="text-xl font-bold">50+</span>
                <span className="text-[11px] uppercase tracking-wider">Events</span>
              </div>
              <div className="w-24 h-24 rounded-3xl bg-white/10 flex flex-col items-center justify-center border border-white/20">
                <span className="text-xl font-bold">30+</span>
                <span className="text-[11px] uppercase tracking-wider">Colleges</span>
              </div>
            </div>

          </div>
        </div>

      <div className="w-1/2 flex items-center justify-center">
          <div className="w-[340px]">

            <p className="text-center text-gray-400 text-sm mb-8">
              Enter your credentials to access your account
            </p><br /><br></br><br></br>

            <form className="space-y-6" onSubmit={handleSubmit}>


              <div className="flex flex-col gap-2">
                <label className="font-semibold text-sm text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className=" h-12 w-full px-4 rounded-xl bg-[#f8fafb] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#88604c]" />
              </div><br></br>
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-sm text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="h-12 w-full px-4 pr-12 rounded-xl bg-[#f8fafb] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#88604c]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <IoEyeOffOutline size={20} /> : <IoEyeOutline size={20} />}
                  </button><br></br>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-[#88604c] h-4 w-4 cursor-pointer"/>
                  <span className="text-gray-700">Remember me</span>
                </label>
                <p onClick={() => navigate("/forgot")}  className="font-bold text-[#88604c]" style={{color:'#88604c'}}>
                  Forgot password?
                </p>
              </div><br></br>

              {/* Sign In */}
              <button 
    type="submit"
    className="w-full min-h-[40px] text-white rounded-xl font-bold shadow-lg transition-transform duration-150 active:scale-95 flex items-center justify-center" 
    style={{ backgroundColor: '#88604c', color: '#ffffff' }}
  >
    Log In
  </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">
              Don’t have an account?
              <Link to='/reg'>
              <span className="ml-1 font-bold text-[#88604c] cursor-pointer">
                Register Now
              </span></Link>
            </div>
            <Link to="/home">
           <div className="flex items-center justify-center gap-2 mt-5 text-gray-600 cursor-pointer" style={{marginTop:'20px'}}>
  <span className="text-lg">←</span>
  <h2 className="text-sm">Back to Home</h2>
</div>
</Link>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;