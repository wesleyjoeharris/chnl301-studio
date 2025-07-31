import React from 'react';

export default function SimpleHero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Direct video implementation */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-10"
        style={{ 
          display: 'block',
          opacity: 1
        }}
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>
      
      {/* Always show gradient as backup */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black z-0"></div>
      
      {/* Content */}
      <div className="relative z-20 text-center text-white">
        <h1 className="text-6xl font-bold mb-4">chnl301</h1>
        <p className="text-xl">Music Collective</p>
      </div>
    </section>
  );
}