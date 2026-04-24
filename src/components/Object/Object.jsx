import React, { useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { Drawer, IconButton } from "@mui/material";
import NorthEastIcon from '@mui/icons-material/NorthEast';

import img1 from '../img/img1.png';

import con1 from '../img/con1.png';
import con2 from '../img/con2.png';
import con3 from '../img/con3.png';
import con4 from '../img/con4.png';
import con5 from '../img/con5.png';
import con6 from '../img/con6.png';
import con7 from '../img/con7.png';
import con8 from '../img/con8.png';



const servicesData = [
  {
    id: 1,
    title: "WEB DESIGN",
    description: "Our Web Design service is all about creating visually stunning and user-friendly websites that leave a lasting.",
    price: "$1,500",
    projects: [con1, con2, img1] 
  },
  {
    id: 2,
    title: "MOBILE APP DEVELOPMENT",
    description: "With our Mobile App Development service, we harness the power of mobile technology to create cutting-edge applications that engage your customers on-the-go.",
    price: "$2,500",
    projects: [con3, con4,img1]
  },
  {
    id: 3,
    title: "WEB DEVELOPMENT",
    description: "Our Web Development service is focused on turning your website into a powerful digital asset. We utilize the latest technologies and industry best practices to build websites.",
    price: "$1,800",
    projects: [con5, con6, img1]
  },
  {
    id: 4,
    title: "DIGITAL MARKETING",
    description: "In the digital age, marketing is a critical aspect of your business's success. Our Digital Marketing service employs data-driven strategies to enhance your brand's visibility.",
    price: "$1,200",
    projects: [con7, con8, img1]
  }
];

export default function Services() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-[#0F0F0F] text-white font-sans min-h-screen p-4 md:p-8">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-6 mb-10 flex justify-between items-center">
          <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">Our Services</h2>
        </div>

        <div className="space-y-6">
          {servicesData.map((service) => (
            <div key={service.id} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              
              <div className="bg-[#141414] border border-[#262626] rounded-[24px] p-8 md:p-12 flex flex-col justify-between min-h-[320px]">
                <div>
                  <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#1A1A1A] border border-[#262626] rounded-lg flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-[#CE7D63] rounded-sm transform rotate-45" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold uppercase">{service.title}</h3>
                    </div>
                    <div className="flex items-center gap-2 cursor-pointer group">
                      <span className="text-[10px] font-bold text-[#98989A] uppercase tracking-widest group-hover:text-white transition-colors">Book a Call</span>
                      <NorthEastIcon sx={{ fontSize: 18, color: '#98989A' }} />
                    </div>
                  </div>
                  <p className="text-[#98989A] text-sm md:text-base leading-relaxed max-w-md mb-10">
                    {service.description}
                  </p>
                </div>
                <div className="text-2xl md:text-3xl font-bold uppercase">
                  Starts From <span className="text-white ml-2">{service.price}</span>
                </div>
              </div>

              <div className="bg-[#141414] border border-[#262626] rounded-[24px] p-6 flex flex-col">
                <div className="flex justify-between items-center mb-6 px-2">
                  <span className="text-[11px] font-bold text-[#98989A] uppercase tracking-[2px]">{service.title} Projects</span>
                  <div className="flex items-center gap-2 cursor-pointer group">
                    <span className="text-[11px] font-bold text-[#98989A] uppercase group-hover:text-white transition-colors">View All</span>
                    <NorthEastIcon sx={{ fontSize: 16, color: '#98989A' }} />
                  </div>
                </div>

                <div className="flex-grow">
                  <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={16}
                    slidesPerView={1}
                    breakpoints={{
                      640: { slidesPerView: 2 },
                    }}
                    className="h-full rounded-2xl"
                  >
                    {service.projects.map((img, index) => (
                      <SwiperSlide key={index}>
                        <div className="relative group cursor-grab active:cursor-grabbing h-full">
                          <img 
                            src={img} 
                            alt="Project" 
                            className="w-full h-full object-cover rounded-2xl border border-[#262626] opacity-80 group-hover:opacity-100 transition-all duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl flex items-end p-4">
                            <div className="w-full bg-[#1A1A1A]/90 backdrop-blur-md border border-[#262626] rounded-xl p-3 flex justify-between items-center">
                              <span className="text-[10px] font-bold uppercase tracking-wider">Open Project</span>
                              <div className="bg-white rounded-full p-1">
                                <NorthEastIcon sx={{ fontSize: 12, color: 'black' }} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}