import React,{useState, useEffect} from 'react'
import { BsArrowLeft, BsList, BsX } from "react-icons/bs";
import { LiaHomeSolid } from "react-icons/lia";
import { PiNotepad } from "react-icons/pi";
import { GoTrophy } from "react-icons/go";
import { FiUser } from "react-icons/fi";
import { LuLogOut } from "react-icons/lu";
import img from "../images/logo.png";
// import first from "../images/first.jpg"
// import second from "../images/second.jpg"
// import third from "../images/third.jpg"
import trophy from "../images/golden-trophy.png";

import { Link, useNavigate } from "react-router-dom";


const Leaderboard = () => {
    const navigate = useNavigate();
    const [activeItem, setActiveItem] = useState('Leaderboard');
      const [isMenuOpen, setIsMenuOpen] = useState(false);

      const [user, setUser] = useState({ fullname: '', college: '' });
      
        useEffect(() => {
            // 1. Get the stored string
            const savedUser = localStorage.getItem("studentUser");
            
            if (savedUser) {
              // 2. Convert string back to a Javascript Object
              const userData = JSON.parse(savedUser);
              
              // 3. Update the state with the actual logged-in user's data
              setUser({
                fullname: userData.fullname,
                college: userData.college
              });
            } else {
              // If no user is found in storage, send them back to login
              navigate('/login');
            }
          }, [navigate]);
        
      

      const collegeData = [
    {
      name: "Engineering College",
      events: 15,
      points: 850,
      gold: 4,
      silver: 3,
      bronze: 4,
      borderColor: "border-blue-100",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-400"
    },
    {
      name: "Fine Arts College",
      events: 12,
      points: 720,
      gold: 5,
      silver: 4,
      bronze: 3,
      borderColor: "border-yellow-200",
      iconBg: "bg-yellow-50",
      iconColor: "text-yellow-500",
      isTop: true
    },
    {
      name: "Design Institute",
      events: 10,
      points: 680,
      gold: 3,
      silver: 5,
      bronze: 2,
      borderColor: "border-orange-100",
      iconBg: "bg-orange-50",
      iconColor: "text-orange-500"
    },
   {
  name: "Govt Arts College", 
  events: 8,// Example name
  rank: 4,
  points: 500,
  gold: 1,
  silver: 3,
  bronze: 5,
  borderColor: "border-slate-100",
  iconBg: "bg-slate-50",
  iconColor: "text-slate-500"
},
{
name: "ABC college",
events: 8, 
  rank: 5,
  points: 450,
  gold: 1,
  silver: 2,
  bronze: 2,
  borderColor: "border-slate-100",
  iconBg: "bg-slate-50",
  iconColor: "text-slate-500"
}
  ];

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

      {/* Content Body */}
      <div className="min-h-screen w-full bg-[#fdf9f4]">
      <div className="res-container " style={{ marginLeft: '130px', marginRight: '130px' }}>
        <Link to='/userhome'>
          <div className="flex items-center text-gray-600 mb-6 cursor-pointer">
            <BsArrowLeft size={18} className="mr-2"  style={{marginTop:'40px'}}/>
            <span className="text-sm" style={{marginTop:'40px'}}>Back to Home</span>
          </div>
        </Link>
 

        <div className="mobile-footer-logout lg:hidden w-full">
          <Link to='/home' className="mobile-logout-btn-container">
            <button className="flex items-center gap-2 font-bold py-2" style={{ color: '#ef4444', background: 'transparent' }}>
              <LuLogOut size={22} style={{ color: '#ef4444' }} />
              <span style={{ color: '#ef4444' }}>Logout</span>
            </button>
          </Link>
        </div>
    </div>
    <main className="max-w-7xl mx-auto px-6 py-12 " style={{marginLeft:'130px', marginTop:'30px'}}>
        {/* EXACT HEADER ICON FROM IMAGE */}
        <div className="text-center mb-16 flex flex-col items-center">
          {/* <div className="flex justify-center items-center gap-3 mb-2"> */}
<img 
  src={trophy} 
  alt="Trophy" 
  className="w-20 h-20 object-contain mb-4"
/>       
     <h1 className="text-4xl font-semibold text-[#2d2d2d]">Live Leaderboard</h1>
          {/* </div> */}
          <p className="text-gray-400 leading-relaxed font-medium " style={{ marginTop:'10px'}}>College rankings based on event performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{marginTop:'80px'}}>
          {collegeData.slice(0,3).map((college, index) => (
            <div key={index} className=" rounded-2xl p-10 shadow-xl border border-gray-100 flex flex-col items-center" style={{border: '1.5px solid #dccdb4', backgroundColor: '#fffdfa'}}>
              
              {/* Card Trophy with Soft Circle Background */}
              <div className={`w-15 h-15 rounded-full ${college.iconBg} flex items-center justify-center mb-6`} style={{marginTop:"30px"}}>
                <GoTrophy size={25} className={college.iconColor} />
              </div>

              <h2 className="text-2xl font-medium  mb-4 text-[#201f1f]" style={{fontFamily:'fangsong', marginTop:'20px'}}>{college.name}</h2>
              <div className="h-[2px] w-48 mx-auto mb-6 bg-gradient-to-r from-transparent via-gray-400 to-transparent" style={{marginTop:'10px'}}></div>
              <div className="text-center mb-8 w-full">
                <p className="text-4xl font-bold text-[#88604c]" style={{marginTop:'20px'}}>{college.points}</p>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">points</p>
                {/* <div className="w-full h-[1px] bg-gray-100 mt-8"></div> */}
              </div>

              {/* ACTUAL MEDAL ICONS WITH BLUE RIBBONS */}
              <div className="flex justify-center gap-8 w-full" style={{marginTop:'20px', marginBottom:'30px'}}>
                {/* Gold */}
  {/* Gold */}
  <div className="flex items-center gap-1">
    <img src="https://cdn-icons-png.flaticon.com/512/2583/2583344.png" className="w-6 h-6" alt="Gold object-contain mix-blend-multiply contrast-[1.1] brightness-[1.1]" />
    <span className="text-lg font-bold text-gray-600">{college.gold}</span>
  </div>

  {/* Silver */}
  <div className="flex items-center gap-1">
    <img src="https://cdn-icons-png.flaticon.com/512/2583/2583319.png" className="w-6 h-6" alt="Silver" />
    <span className="text-lg font-bold text-gray-600">{college.silver}</span>
  </div>

  {/* Bronze */}
  <div className="flex items-center gap-1">
    <img src="https://cdn-icons-png.flaticon.com/512/2583/2583434.png"  className="w-6 h-6" alt="Bronze" />
    <span className="text-lg font-bold text-gray-600">{college.bronze}</span>
  </div>
</div>
            </div>
          ))}
        </div>
      </main>
      </div>
  <div className="mt-10 px-6 max-w-7xl mx-auto " style={{ marginLeft: '120px', marginTop:'40px',paddingBottom:'50px'}}>
  <div className="bg-white rounded-2xl p-10 shadow-2xl border border-[#eaddca]">
    <h2 className="text-3xl font-bold text-[#1a1a1a] mb-12" style={{marginTop:'20px', marginLeft:'40px', marginBottom:'50px'}}>Complete Rankings</h2>
    
    <div className="overflow-x-auto">
      <table className="w-full border-collapse table-fixed">
        <thead className='relative'>
          {/* Increased py-8 for header top/bottom space */}
          <tr className="text-gray-500 text-xs font-bold  tracking-wider relative">
            <th className="py-8 pl-4 text-left text-lg w-[8%]" style={{paddingBottom:'10px', paddingLeft:'50px'}}>Rank</th>
            <th className="py-8 text-left text-lg w-[25%]" style={{paddingBottom:'10px' , paddingLeft:'40px'}}>College</th>
            <th className="py-8 text-center text-lg w-[12%]" style={{paddingBottom:'10px',  paddingLeft:'5px'}}>Events</th>
            
            <th className="py-8 w-[10%]" style={{paddingBottom:'10px', paddingLeft:'60px'}}>
              <img src="https://cdn-icons-png.flaticon.com/512/2583/2583344.png" className="w-7 h-7 mx-auto" alt="G" />
            </th>
            <th className="py-8 w-[10%]"  style={{paddingBottom:'10px', paddingLeft:'60px'}}>
              <img src="https://cdn-icons-png.flaticon.com/512/2583/2583319.png" className="w-7 h-7 mx-auto" alt="S" />
            </th>
            <th className="py-8 w-[10%]" style={{paddingBottom:'10px', paddingLeft:'60px'}}>
              <img src="https://cdn-icons-png.flaticon.com/512/2583/2583434.png" className="w-7 h-7 mx-auto" alt="B" />
            </th>
            
          <th 
  className="py-8 text-right text-lg w-[15%]" 
  style={{ paddingBottom: '10px', paddingRight: '0px' }}
>
  {/* The text MUST be inside the span for the margin to move it */}
  <span style={{ marginRight: '-50px', display: 'inline-block' }}>
    Points
  </span>
</th>
           <div 
      className="absolute bottom-0 left-7  h-[1px] bg-gray-200" style={{width:'1200px'}}

    ></div>
          </tr>
        </thead>
        
       <tbody>
  {/* Remove .slice(3) so ALL colleges show in the table */}
  {collegeData.map((college, index) => (
    <tr 
      key={index} 
      className="group hover:bg-[#fffdfa] transition-colors relative"
    >
      <td className="py-10 pl-4  relative" style={{paddingLeft:'55px', paddingTop:'25px', paddingBottom:'25px'}}>
        {index !== collegeData.length - 1 && (
          <div className="absolute bottom-0 left-7  h-[1px] bg-gray-200" style={{width:'1200px'}}></div>
        )}
        {/* Check index to show Trophy for top 3, and Number for others */}
        {index < 3 ? (
          <GoTrophy 
            className={index === 0 ? 'text-yellow-500' : index === 1 ? 'text-gray-400' : 'text-orange-400'} 
            size={22}
          />
        ) : (
          <span className="text-gray-500 font-bold ml-1">{index + 1}</span>
        )}
      </td>

      <td className="py-10 text-left font-bold text-[#1a1a1a] text-lg" style={{paddingLeft:'40px'}}>
        {college.name}
      </td>

      <td className="py-10 text-center font-bold text-[#2d2d2d]">
        {college.events}
      </td>

      <td className="py-10 text-center font-bold text-gray-700" style={{paddingLeft:'20px'}}> 
        {college.gold}
      </td>
      <td className="py-10 text-center font-bold text-gray-700" style={{paddingLeft:'20px'}}>
        {college.silver}
      </td>
      <td className="py-10 text-center font-bold text-gray-700" style={{paddingLeft:'20px'}}>
        {college.bronze}
      </td>

      <td className="py-10 text-right font-bold text-[#88604c] text-xl">
  <span style={{ marginRight: '-40px' }}> {/* Pushes the text 10px further right */}
    {college.points}
  </span>
</td>
    </tr>
  ))}
</tbody>
      </table>
    </div>
  </div>
</div>
    </div>
  )
}

export default Leaderboard