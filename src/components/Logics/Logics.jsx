import React, { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, IconButton } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import InfoIcon from '@mui/icons-material/Info';

import user1 from '../img/con1.png';
import user2 from '../img/con2.png';
import user3 from '../img/con3.png';
import user4 from '../img/con4.png';

export default function Testimonials() {
  const [items, setItems] = useState([
    { id: 1, name: "Sarah Thompson", role: "CEO of BlueBloom", title: "NEXGEN TURNED OUR BUSINESS AROUND!", text: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months.", img: user1 },
    { id: 2, name: "Wade Warren", role: "Art Director", title: "NEXGEN TURNED OUR BUSINESS AROUND!", text: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months.", img: user2 },
    { id: 3, name: "Lisa Williams", role: "CEO Of HealthTech", title: "WORKING WITH NEXGEN WAS A PLEASURE.", text: "Their web design team created a stunning website that perfectly captured our brand's essence.", img: user3 },
    { id: 4, name: "Jennifer Lee", role: "COO of Foodie Haven", title: "NEXGEN'S WEB DESIGN TEAM BROUGHT OUR VISION TO LIFE.", text: "Their responsive design ensures our website looks stunning on all devices, contributing to increased user engagement.", img: user4 },
  ]);

  const [openEdit, setOpenEdit] = useState(false);
  const [openInfo, setOpenInfo] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleDelete = (id) => { setItems(items.filter(t => t.id !== id)); };
  const handleEditOpen = (item) => { setSelected(item); setOpenEdit(true); };
  const handleInfoOpen = (item) => { setSelected(item); setOpenInfo(true); };

  const handleSaveEdit = () => {
    setItems(items.map(t => t.id === selected.id ? selected : t));
    setOpenEdit(false);
  };

  return (
    <div className="bg-[#0F0F0F] text-white font-sans min-h-screen p-4 md:p-10">
      <div className="max-w-[1400px] mx-auto">

        <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-8 mb-8">
          <h2 className="text-3xl font-bold uppercase">Testimonials</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          
          <div className="bg-[#141414] border border-[#262626] rounded-[24px] p-6 flex flex-col h-[420px]">
            <div className="mb-4">
              <h4 className="font-bold text-sm leading-tight uppercase">{items[0]?.title}</h4>
            </div>
            <div className="mb-6">
              <p className="text-[#98989A] text-[13px] leading-relaxed">{items[0]?.text}</p>
            </div>
            <div className="mt-auto pt-6 border-t border-[#262626]">
              <div className="flex items-center gap-3 mb-4">
                <img src={items[0]?.img} className="w-10 h-10 rounded-full object-cover" alt="" />
                <div>
                  <div className="text-sm font-bold">{items[0]?.name}</div>
                  <div className="text-[11px] text-[#59595A]">{items[0]?.role}</div>
                </div>
              </div>
              <div className="flex justify-between items-center bg-[#1A1A1A] rounded-xl p-1 border border-[#262626]">
                <IconButton onClick={() => handleInfoOpen(items[0])} sx={{ color: '#98989A' }}><InfoIcon fontSize="small" /></IconButton>
                <IconButton onClick={() => handleEditOpen(items[0])} sx={{ color: '#98989A' }}><EditIcon fontSize="small" /></IconButton>
                <IconButton onClick={() => handleDelete(items[0]?.id)} sx={{ color: '#98989A' }}><DeleteIcon fontSize="small" /></IconButton>
              </div>
            </div>
          </div>

          <div className="bg-[#141414] border border-[#262626] rounded-[24px] p-6 flex flex-col h-[420px]">
            <div className="mb-4">
              <h4 className="font-bold text-sm leading-tight uppercase">{items[1]?.title}</h4>
            </div>
            <div className="mb-6">
              <p className="text-[#98989A] text-[13px] leading-relaxed">{items[1]?.text}</p>
            </div>
            <div className="mt-auto pt-6 border-t border-[#262626]">
              <div className="flex items-center gap-3 mb-4">
                <img src={items[1]?.img} className="w-10 h-10 rounded-full object-cover" alt="" />
                <div>
                  <div className="text-sm font-bold">{items[1]?.name}</div>
                  <div className="text-[11px] text-[#59595A]">{items[1]?.role}</div>
                </div>
              </div>
              <div className="flex justify-between items-center bg-[#1A1A1A] rounded-xl p-1 border border-[#262626]">
                <IconButton onClick={() => handleInfoOpen(items[1])} sx={{ color: '#98989A' }}><InfoIcon fontSize="small" /></IconButton>
                <IconButton onClick={() => handleEditOpen(items[1])} sx={{ color: '#98989A' }}><EditIcon fontSize="small" /></IconButton>
                <IconButton onClick={() => handleDelete(items[1]?.id)} sx={{ color: '#98989A' }}><DeleteIcon fontSize="small" /></IconButton>
              </div>
            </div>
          </div>

          <div className="bg-[#141414] border border-[#262626] rounded-[24px] p-6 flex flex-col h-[420px]">
            <div className="mb-4">
              <h4 className="font-bold text-sm leading-tight uppercase">{items[2]?.title}</h4>
            </div>
            <div className="mb-6">
              <p className="text-[#98989A] text-[13px] leading-relaxed">{items[2]?.text}</p>
            </div>
            <div className="mt-auto pt-6 border-t border-[#262626]">
              <div className="flex items-center gap-3 mb-4">
                <img src={items[2]?.img} className="w-10 h-10 rounded-full object-cover" alt="" />
                <div>
                  <div className="text-sm font-bold">{items[2]?.name}</div>
                  <div className="text-[11px] text-[#59595A]">{items[2]?.role}</div>
                </div>
              </div>
              <div className="flex justify-between items-center bg-[#1A1A1A] rounded-xl p-1 border border-[#262626]">
                <IconButton onClick={() => handleInfoOpen(items[2])} sx={{ color: '#98989A' }}><InfoIcon fontSize="small" /></IconButton>
                <IconButton onClick={() => handleEditOpen(items[2])} sx={{ color: '#98989A' }}><EditIcon fontSize="small" /></IconButton>
                <IconButton onClick={() => handleDelete(items[2]?.id)} sx={{ color: '#98989A' }}><DeleteIcon fontSize="small" /></IconButton>
              </div>
            </div>
          </div>

          <div className="bg-[#141414] border border-[#262626] rounded-[24px] p-6 flex flex-col h-[420px]">
            <div className="mb-4">
              <h4 className="font-bold text-sm leading-tight uppercase">{items[3]?.title}</h4>
            </div>
            <div className="mb-6">
              <p className="text-[#98989A] text-[13px] leading-relaxed">{items[3]?.text}</p>
            </div>
            <div className="mt-auto pt-6 border-t border-[#262626]">
              <div className="flex items-center gap-3 mb-4">
                <img src={items[3]?.img} className="w-10 h-10 rounded-full object-cover" alt="" />
                <div>
                  <div className="text-sm font-bold">{items[3]?.name}</div>
                  <div className="text-[11px] text-[#59595A]">{items[3]?.role}</div>
                </div>
              </div>
              <div className="flex justify-between items-center bg-[#1A1A1A] rounded-xl p-1 border border-[#262626]">
                <IconButton onClick={() => handleInfoOpen(items[3])} sx={{ color: '#98989A' }}><InfoIcon fontSize="small" /></IconButton>
                <IconButton onClick={() => handleEditOpen(items[3])} sx={{ color: '#98989A' }}><EditIcon fontSize="small" /></IconButton>
                <IconButton onClick={() => handleDelete(items[3]?.id)} sx={{ color: '#98989A' }}><DeleteIcon fontSize="small" /></IconButton>
              </div>
            </div>
          </div>

        </div>
      </div>

      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} PaperProps={{ sx: { bgcolor: '#1A1A1A', color: 'white' } }}>
        <DialogTitle>Edit Review</DialogTitle>
        <DialogContent>
          <TextField fullWidth margin="dense" label="Title" value={selected?.title || ''} onChange={(e) => setSelected({...selected, title: e.target.value})} sx={{ input: { color: 'white' }, label: { color: '#98989A' } }} />
          <TextField fullWidth multiline rows={3} margin="dense" label="Text" value={selected?.text || ''} onChange={(e) => setSelected({...selected, text: e.target.value})} sx={{ textarea: { color: 'white' }, label: { color: '#98989A' } }} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)} sx={{ color: '#98989A' }}>Cancel</Button>
          <Button onClick={handleSaveEdit} sx={{ color: '#CE7D63' }}>Save</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openInfo} onClose={() => setOpenInfo(false)} PaperProps={{ sx: { bgcolor: '#1A1A1A', color: 'white' } }}>
        <DialogTitle>Review Details</DialogTitle>
        <DialogContent>
          <div className="p-2">
            <p className="mb-2"><strong>Author:</strong> {selected?.name}</p>
            <p><strong>Position:</strong> {selected?.role}</p>
            <p className="mt-4 text-[#98989A]">{selected?.text}</p>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenInfo(false)} sx={{ color: '#CE7D63' }}>Close</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}