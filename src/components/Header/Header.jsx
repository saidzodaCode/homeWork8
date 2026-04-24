import React, { useState } from "react";
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { Drawer, IconButton } from "@mui/material";
import NorthEastIcon from '@mui/icons-material/NorthEast';
import EastIcon from '@mui/icons-material/East';

import img1 from '../img/img1.png';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = (open) => () => {
    setIsMenuOpen(open);
  };

  return (
    <div className="bg-[#0F0F0F] text-white font-sans min-h-screen">
      <nav className="p-4 md:p-6">
        <div className="bg-[#1A1A1A] flex justify-between items-center p-4 md:p-5 w-full max-w-[1400px] mx-auto rounded-[12px] border border-[#262626] relative z-50">
          <h1 className="font-bold text-[22px] md:text-[24px] tracking-tighter">NexGen</h1>

          <div className="hidden xl:flex items-center gap-2">
            {["Home", "Services", "Projects", "About", "Careers", "Blogs"].map((item) => (
              <button key={item} className="bg-black hover:bg-[#262626] transition-colors p-2 w-[100px] rounded-[8px] text-sm">
                {item}
              </button>
            ))}
            <button className="bg-[#CE7D63] p-2 w-[110px] text-black font-bold rounded-[8px] ml-2 hover:bg-[#e28b6f] transition-colors text-sm">
              Contact Us
            </button>
          </div>

          <div className="xl:hidden">
            <IconButton 
              onClick={toggleMenu(true)} 
              sx={{ color: 'white', bgcolor: 'black', border: '1px solid #262626', borderRadius: '8px', '&:hover': { bgcolor: '#262626' } }}
            >
              <MenuIcon />
            </IconButton>
          </div>

          <Drawer
            anchor="right"
            open={isMenuOpen}
            onClose={toggleMenu(false)}
            PaperProps={{
              sx: { width: '100%', maxWidth: '320px', bgcolor: '#0F0F0F', color: 'white', p: 3, borderLeft: '1px solid #262626' }
            }}
          >
            <div className="flex justify-between items-center mb-10">
              <h1 className="font-bold text-[22px]">NexGen</h1>
              <IconButton onClick={toggleMenu(false)} sx={{ color: 'white' }}>
                <CloseIcon />
              </IconButton>
            </div>
            <div className="flex flex-col gap-2">
              {["Home", "Services", "Projects", "About", "Careers", "Blogs"].map((item) => (
                <button key={item} onClick={toggleMenu(false)} className="text-left p-4 hover:bg-[#1A1A1A] rounded-lg transition-colors border-b border-[#1A1A1A]">
                  {item}
                </button>
              ))}
              <button className="bg-[#CE7D63] p-4 text-black font-bold rounded-[8px] mt-6 hover:bg-[#e28b6f]">
                Contact Us
              </button>
            </div>
          </Drawer>
        </div>
      </nav>

      <div className="px-4 md:px-10 pb-10">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-5">
          <div className="flex-[2] bg-[#141414] border border-[#262626] rounded-[20px] p-6 md:p-14 flex flex-col justify-between">
            <div className="mb-10">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-8">
                <h2 className="text-[32px] sm:text-[42px] md:text-[50px] font-bold uppercase tracking-tighter leading-[1.1]">
                  Our Comprehensive
                  Digital Solutions
                </h2>
                <div className="inline-flex items-center gap-2 border border-[#262626] rounded-full px-5 py-3 bg-[#1A1A1A] hover:bg-[#262626] cursor-pointer transition-all self-start">
                  <div className="bg-[#CE7D63] rounded-full p-1 flex items-center justify-center">
                    <EastIcon sx={{ color: 'black', fontSize: 18 }} />
                  </div>
                  <span className="text-[#CE7D63] text-xs font-bold uppercase tracking-widest">Start a Project</span>
                </div>
              </div>
              <p className="text-[#98989A] text-base md:text-lg max-w-[800px] leading-relaxed">
                At NexGen, we offer a comprehensive suite of digital solutions designed to propel your business to new heights in the digital realm.
              </p>
            </div>

            <div className="bg-[#0F0F0F] border border-[#262626] rounded-[14px] p-4 flex flex-wrap items-center gap-3">
              {["Marketing", "Website Design", "Branding", "Development", "Mobile App"].map((tag, i, arr) => (
                <React.Fragment key={tag}>
                  <span className="text-[#98989A] uppercase text-[9px] font-bold tracking-widest">{tag}</span>
                  {i < arr.length - 1 && <div className="w-1 h-1 bg-[#CE7D63] rounded-full" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="flex-1 bg-[#1A1A1A] border border-[#262626] rounded-[24px] p-5 relative overflow-hidden flex flex-col justify-end min-h-[350px] md:min-h-[500px]">
            <div className="absolute inset-0 z-0">
              <img src={img1} alt="Visual" className="w-full h-full object-cover opacity-70" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] to-transparent opacity-60" />
            </div>
            <div className="relative z-10 flex justify-between items-center w-full">
              <div className="flex items-center gap-2 bg-black/70 backdrop-blur-md border border-[#262626] rounded-full pl-2 pr-4 py-1.5 hover:bg-black cursor-pointer transition-colors">
                <div className="bg-white rounded-full p-1 flex items-center justify-center">
                  <NorthEastIcon sx={{ color: 'black', fontSize: 16 }} />
                </div>
                <span className="text-white text-xs font-semibold">View Blog</span>
              </div>
              <div className="bg-[#262626]/90 backdrop-blur-md border border-[#333333] px-3 py-1.5 rounded-lg">
                <span className="text-[#98989A] text-[9px] uppercase font-bold tracking-widest">Web Development</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}