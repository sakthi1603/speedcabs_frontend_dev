export default function MarqueeStrip({ bg='#FFD600', color='#080808' }) {
  const items = ['⚡ Instant Booking','🛡 Insured Rides','💳 Cashless Payment','📱 App Available','🌙 Night Rides','✅ Verified Drivers','🔒 Safe Travel','⭐ Top Rated','🚍 All Seater Sizes','🗺️ Outstation Ready'];
  return (
    <>
      <style>{`
        .marquee-strip { background:${bg}; padding:13px 0; overflow:hidden; }
        .marquee-inner { display:flex; gap:56px; white-space:nowrap; animation:marqueeRun 22s linear infinite; width:max-content; }
        .marquee-inner:hover { animation-play-state:paused; }
        .marquee-item { font-family:'DM Sans',sans-serif; font-weight:700; font-size:13px; color:${color}; letter-spacing:0.4px; flex-shrink:0; }
        @keyframes marqueeRun { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      `}</style>
      <div className="marquee-strip">
        <div className="marquee-inner">
          {[...items,...items].map((it,i)=><span key={i} className="marquee-item">{it}</span>)}
        </div>
      </div>
    </>
  );
}
