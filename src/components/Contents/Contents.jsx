import React from "react";
import NorthEastIcon from '@mui/icons-material/NorthEast';
import FaceIcon from '@mui/icons-material/Face';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';

export default function SuccessStories() {
  return (
    <div className="bg-[#0F0F0F] text-white font-sans min-h-screen p-4 md:p-10">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-6 mb-8 flex justify-between items-center">
          <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">Success Stories</h2>
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="border border-[#262626] rounded-full p-2 group-hover:bg-[#262626] transition-colors">
              <NorthEastIcon sx={{ fontSize: 20, color: '#98989A' }} />
            </div>
            <span className="text-xs font-bold text-[#98989A] uppercase tracking-widest">View All</span>
          </div>
        </div>

        <div className="space-y-8">
          
          <div className="bg-[#1A1A1A] border border-[#262626] rounded-[24px] p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-[#141414] border border-[#262626] rounded-[20px] p-8 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#1A1A1A] border border-[#262626] rounded-xl flex items-center justify-center text-[#CE7D63]">
                      <FaceIcon fontSize="large" />
                    </div>
                    <h3 className="text-2xl font-bold tracking-wide">KLOTHINK</h3>
                  </div>
                  <div className="flex items-center gap-2 cursor-pointer group">
                    <div className="border border-[#262626] rounded-full p-2 group-hover:bg-[#262626] transition-colors">
                      <NorthEastIcon sx={{ fontSize: 18, color: '#98989A' }} />
                    </div>
                    <span className="text-[10px] font-bold text-[#98989A] uppercase">Visit Website</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <div className="bg-[#1A1A1A] border border-[#262626] px-4 py-2 rounded-full">
                    <span className="text-xs text-[#98989A]">Industry: <span className="text-white">E-commerce</span></span>
                  </div>
                  <div className="bg-[#1A1A1A] border border-[#262626] px-4 py-2 rounded-full">
                    <span className="text-xs text-[#98989A]">Service Utilized: <span className="text-white">Design & Development</span></span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex bg-[#141414] border border-[#262626] p-2 rounded-xl w-fit">
                <button className="px-6 py-2 rounded-lg text-xs font-bold uppercase text-[#98989A]">Challenge</button>
                <button className="px-6 py-2 rounded-lg text-xs font-bold uppercase bg-[#CE7D63] text-black">Solution</button>
                <button className="px-6 py-2 rounded-lg text-xs font-bold uppercase text-[#98989A]">Results</button>
              </div>
              <div className="bg-[#141414] border border-[#262626] rounded-[20px] p-8 lg:p-12">
                <h4 className="text-3xl font-bold uppercase mb-6 tracking-wider">Solution</h4>
                <p className="text-[#98989A] leading-relaxed text-sm md:text-base">
                  Our team conducted a thorough analysis of their target audience and business objectives. We designed a modern and intuitive website with seamless navigation and a mobile-responsive layout. Additionally, we integrated an efficient checkout process and optimized the site for search engines.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#262626] rounded-[24px] p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-[#141414] border border-[#262626] rounded-[20px] p-8 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#1A1A1A] border border-[#262626] rounded-xl flex items-center justify-center text-[#CE7D63]">
                      <FitnessCenterIcon fontSize="large" />
                    </div>
                    <h3 className="text-2xl font-bold tracking-wide">FITNESS TRACKER APP</h3>
                  </div>
                  <div className="flex items-center gap-2 cursor-pointer group">
                    <div className="border border-[#262626] rounded-full p-2 group-hover:bg-[#262626] transition-colors">
                      <NorthEastIcon sx={{ fontSize: 18, color: '#98989A' }} />
                    </div>
                    <span className="text-[10px] font-bold text-[#98989A] uppercase">Visit Website</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <div className="bg-[#1A1A1A] border border-[#262626] px-4 py-2 rounded-full">
                    <span className="text-xs text-[#98989A]">Industry: <span className="text-white">Health & Fitness</span></span>
                  </div>
                  <div className="bg-[#1A1A1A] border border-[#262626] px-4 py-2 rounded-full">
                    <span className="text-xs text-[#98989A]">Service Utilized: <span className="text-white">Mobile App Development</span></span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex bg-[#141414] border border-[#262626] p-2 rounded-xl w-fit">
                <button className="px-6 py-2 rounded-lg text-xs font-bold uppercase text-[#98989A]">Challenge</button>
                <button className="px-6 py-2 rounded-lg text-xs font-bold uppercase bg-[#CE7D63] text-black">Solution</button>
                <button className="px-6 py-2 rounded-lg text-xs font-bold uppercase text-[#98989A]">Results</button>
              </div>
              <div className="bg-[#141414] border border-[#262626] rounded-[20px] p-8 lg:p-12">
                <h4 className="text-3xl font-bold uppercase mb-6 tracking-wider">Solution</h4>
                <p className="text-[#98989A] leading-relaxed text-sm md:text-base">
                  Leveraging our expertise in app development, we built an interactive mobile app with user-friendly features. The app allowed users to set personalized fitness goals, track their progress, and share achievements on social media platforms. Real-time data synchronization enabled users to access their data on multiple devices.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}