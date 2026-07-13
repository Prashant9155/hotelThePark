// src/components/InteractiveGallery.jsx
import React, { useState } from 'react';

export default function InteractiveGallery() {
  const [activeFilter, setActiveFilter] = useState('all');

  const assets = [
    {
      title: 'Sovereign Suite Luxury Bedding',
      group: 'rooms',
      tag: 'Luxury Suite',
      image: '/images/room-1.webp',
      size: 'col-span-2',
    },
    {
      title: 'Authentic Charcoal Plating Display',
      group: 'dining',
      tag: 'Gourmet Dining',
      image: '/images/dining-1.webp',
      size: 'col-span-1',
    },
    {
      title: 'Grand Assembly Main Banquet Hall',
      group: 'banquets',
      tag: 'Banquet Hall',
      image: '/images/banquet-1.webp',
      size: 'col-span-1',
    },
    {
      title: 'Elite Corporate Leadership Meeting Desk',
      group: 'banquets',
      tag: 'Corporate Events',
      image: '/images/banquet-2.webp',
      size: 'col-span-2',
    },
    {
      title: 'Bespoke Lounge Area Ambient Lighting',
      group: 'rooms',
      tag: 'Lounge Atmosphere',
      image: '/images/room-2.webp',
      size: 'col-span-1',
    },
    {
      title: 'Signature Dish Presentation Tandoor Spice',
      group: 'dining',
      tag: 'Signature Dish',
      image: '/images/food-1.webp',
      size: 'col-span-2',
    },
  ];

  const filtered = activeFilter === 'all' 
    ? assets 
    : assets.filter(a => a.group === activeFilter);

  return (
    <div className="space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-8 gap-6">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.3em] font-mono text-amber-500 font-bold block">Visual Documentation</span>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-white">The Architectural Archives</h2>
        </div>
        
        {/* Dynamic Action Tabs */}
        <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-widest font-bold">
          {['all', 'rooms', 'dining', 'banquets'].map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-3 border transition-all duration-300 rounded-xs ${
                activeFilter === category 
                  ? 'bg-amber-600 border-amber-600 text-white' 
                  : 'bg-[#121520] border-white/5 text-slate-400 hover:text-white hover:border-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Modern Asymmetric Photo Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500">
        {filtered.map((item, index) => (
          <div
            key={index}
            className={`h-72 border border-white/5 relative group overflow-hidden cursor-pointer ${item.size} flex items-end`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/55 opacity-90 group-hover:opacity-80 transition-opacity duration-300"></div>

            <div className="relative z-10 p-6 w-full text-left space-y-3">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-[8px] tracking-[0.25em] font-mono font-bold text-amber-400 bg-white/10 px-2 py-1 uppercase rounded-sm">
                  {item.group}
                </span>
                <span className="text-[8px] tracking-[0.25em] font-mono text-slate-300 bg-white/5 px-2 py-1 uppercase rounded-sm">
                  {item.tag}
                </span>
              </div>
              <h4 className="text-white font-serif text-lg tracking-wide leading-tight">
                {item.title}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}