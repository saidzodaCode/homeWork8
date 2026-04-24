import React from "react";
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import SportsBasketballIcon from '@mui/icons-material/SportsBasketball';

import { 
  Accordion, 
  AccordionSummary, 
  AccordionDetails, 
  Typography 
} from "@mui/material";

export default function Footer() {
  const [expanded, setExpanded] = React.useState('panel1');

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const renderIcon = (panel) => (
    <div className="bg-[#0F0F0F] border border-[#262626] rounded-full p-1 flex items-center justify-center w-8 h-8">
      {expanded === panel ? (
        <RemoveIcon sx={{ color: 'white', fontSize: 18 }} />
      ) : (
        <AddIcon sx={{ color: 'white', fontSize: 18 }} />
      )}
    </div>
  );

  const accordionStyle = {
    backgroundColor: '#1A1A1A',
    color: 'white',
    borderRadius: '16px !important',
    border: '1px solid #262626',
    '&:before': { display: 'none' },
    marginBottom: '12px',
    boxShadow: 'none',
  };

  return (
    <footer className="bg-[#0F0F0F] text-white p-4 md:p-10 font-sans">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="flex justify-between items-center mb-10 bg-[#1A1A1A] border border-[#262626] rounded-xl p-6 md:p-10">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter">Frequently Asked Questions</h2>
          <div className="flex items-center gap-2 bg-[#0F0F0F] border border-[#262626] px-5 py-3 rounded-lg cursor-pointer hover:bg-[#262626] transition-colors">
            <ArrowOutwardIcon sx={{ color: '#CE7D63', fontSize: 24 }} />
            <span className="text-sm font-bold uppercase tracking-wider text-gray-300">View All</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 mb-20">
          <div className="flex-[1.5]">
            <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')} sx={accordionStyle}>
              <AccordionSummary expandIcon={renderIcon('panel1')} sx={{ padding: '15px 30px' }}>
                <Typography className="text-lg font-medium">How long does it take to complete a web development project?</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ padding: '0 30px 30px 30px', borderTop: '1px solid #262626' }}>
                <Typography className="text-gray-400 pt-4 leading-relaxed">
                  The timeline varies depending on the project's complexity and requirements. Our team strives to deliver projects on time while maintaining the highest quality standards.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')} sx={accordionStyle}>
              <AccordionSummary expandIcon={renderIcon('panel1')} sx={{ padding: '15px 30px' }}>
                <Typography className="text-lg font-medium">How long does it take to complete a web development project?</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ padding: '0 30px 30px 30px', borderTop: '1px solid #262626' }}>
                <Typography className="text-gray-400 pt-4 leading-relaxed">
                  The timeline varies depending on the project's complexity and requirements. Our team strives to deliver projects on time while maintaining the highest quality standards.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion expanded={expanded === 'panel2'} onChange={handleChange('panel2')} sx={accordionStyle}>
              <AccordionSummary expandIcon={renderIcon('panel2')} sx={{ padding: '15px 30px' }}>
                <Typography className="text-lg font-medium">Can you handle large-scale mobile app development projects?</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ padding: '0 30px 30px 30px', borderTop: '1px solid #262626' }}>
                <Typography className="text-gray-400 pt-4">
                  Yes, we specialize in high-load systems and scalable mobile architectures using React Native and Flutter.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion expanded={expanded === 'panel3'} onChange={handleChange('panel3')} sx={accordionStyle}>
              <AccordionSummary expandIcon={renderIcon('panel3')} sx={{ padding: '15px 30px' }}>
                <Typography className="text-lg font-medium">Can you integrate third-party APIs into our mobile app?</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ padding: '0 30px 30px 30px', borderTop: '1px solid #262626' }}>
                <Typography className="text-gray-400 pt-4">
                  We have extensive experience integrating payment systems, social networks, and custom enterprise APIs.
                </Typography>
              </AccordionDetails>
            </Accordion>
            
          </div>

          <div className="flex-1 bg-[#1A1A1A] border border-[#262626] rounded-[24px] p-8 md:p-10 h-fit">
            <h3 className="text-xl font-bold uppercase mb-8 tracking-wide">Ask your question</h3>
            <form className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-bold text-gray-500 tracking-widest">Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your name"
                  className="bg-[#0F0F0F] border border-[#262626] rounded-xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#CE7D63] transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-bold text-gray-500 tracking-widest">Email</label>
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="bg-[#0F0F0F] border border-[#262626] rounded-xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#CE7D63] transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-bold text-gray-500 tracking-widest">Your Question</label>
                <textarea 
                  rows="4"
                  placeholder="Enter Your Question Here ...."
                  className="bg-[#0F0F0F] border border-[#262626] rounded-xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#CE7D63] transition-colors resize-none"
                />
              </div>
              <button type="button" className="bg-[#CE7D63] hover:bg-[#e28b6f] transition-all text-black font-extrabold uppercase py-5 rounded-2xl w-full text-base mt-4 shadow-lg shadow-[#CE7D63]/10">
                Send Your Message
              </button>
            </form>
          </div>
        </div>

        <div className="bg-[#CE7D63] rounded-2xl p-8 md:p-12 mb-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-bold text-black uppercase leading-tight mb-4">
              Ready to transform your digital presence?
            </h2>
            <p className="text-black/80 text-sm md:text-base">
              Take the first step towards digital success with NexGen by your side. Our team of experts is eager to craft tailored solutions that drive growth for your business.
            </p>
          </div>
          <button className="bg-black text-white px-8 py-4 rounded-xl flex items-center gap-2 hover:bg-[#1A1A1A] transition-colors whitespace-nowrap">
            GET IN TOUCH <ArrowOutwardIcon fontSize="small" />
          </button>
        </div>

        <div className="border-y border-[#262626] py-4 mb-4 overflow-hidden whitespace-nowrap">
          <div className="flex gap-8 items-center text-[10px] md:text-xs text-gray-500 uppercase tracking-widest animate-pulse">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <React.Fragment key={i}>
                <span>Follow us on social media</span>
                <div className="w-1.5 h-1.5 bg-[#CE7D63] rounded-full"></div>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 grid grid-cols-2 gap-4">
            <SocialCard icon={<InstagramIcon />} name="Instagram" desc="Share visually appealing snippets of our latest projects." />
            <SocialCard icon={<TwitterIcon />} name="Twitter" desc="Tweet about interesting coding challenges." />
            <SocialCard icon={<SportsBasketballIcon />} name="Dribbble" desc="Showcase design elements of our web projects." />
            <SocialCard icon={<span className="font-bold">Bē</span>} name="Behance" desc="Create detailed presentations for our projects." />
          </div>

          <div className="md:col-span-7 flex flex-col gap-4">
            <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
              <FooterColumn title="Home" links={["Why Us", "About Us", "Testimonials", "FAQ's"]} />
              <FooterColumn title="Services" links={["Web Development", "App Development", "Web Design", "Digital Marketing"]} />
              <FooterColumn title="Projects" links={["Klothink", "Zenith", "Novus", "Apex"]} />
              
              <div className="flex flex-col gap-3">
                <h4 className="text-gray-500 uppercase text-xs font-bold mb-2">Blogs</h4>
                <div className="text-sm flex flex-col gap-2">
                  <span className="text-gray-300">Business</span>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Design</span>
                    <span className="text-[10px] bg-[#262626] px-2 py-0.5 rounded border border-[#333]">Soon</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Development</span>
                    <span className="text-[10px] bg-[#262626] px-2 py-0.5 rounded border border-[#333]">Soon</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <p className="text-gray-500 text-[10px] uppercase mb-1">Newsletter</p>
                <h3 className="text-xl font-bold uppercase">Subscribe to our newsletter</h3>
              </div>
              <div className="relative w-full md:w-auto min-w-[300px]">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-transparent border-b border-[#262626] w-full py-3 pr-10 focus:outline-none focus:border-[#CE7D63] transition-colors"
                />
                <button className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#262626] p-2 rounded-full hover:bg-[#CE7D63] hover:text-black transition-all">
                  <ArrowOutwardIcon fontSize="small" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-[#1A1A1A] border border-[#262626] rounded-xl p-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2024 NexGen. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <div className="w-[1px] h-4 bg-[#262626]"></div>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialCard({ icon, name, desc }) {
  return (
    <div className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 flex flex-col group hover:border-[#CE7D63] transition-colors cursor-pointer">
      <div className="flex justify-between items-start mb-6">
        <div className="bg-[#262626] p-2.5 rounded-lg border border-[#333] text-[#CE7D63] group-hover:bg-[#CE7D63] group-hover:text-black transition-colors">
          {icon}
        </div>
        <ArrowOutwardIcon className="text-gray-600 group-hover:text-white transition-colors" fontSize="small" />
      </div>
      <h3 className="font-bold uppercase mb-2">{name}</h3>
      <p className="text-gray-500 text-[11px] leading-relaxed line-clamp-2">{desc}</p>
    </div>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="text-gray-500 uppercase text-xs font-bold mb-2">{title}</h4>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="text-sm text-gray-300 hover:text-[#CE7D63] transition-colors">{link}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}