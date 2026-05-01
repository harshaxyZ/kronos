export function Marquee() {
  const text = "KRONOS SS25 — WEAR THE SILENCE — FREE SHIPPING ABOVE ₹1,999 — NEW DROP LIVE — BUILT DIFFERENT — ";
  
  return (
    <div className="bg-black h-[40px] flex items-center overflow-hidden z-10 relative">
      <div className="animate-marquee flex">
        {[...Array(4)].map((_, i) => (
          <span 
            key={i} 
            className="text-white font-body text-[10px] font-semibold tracking-[0.3em] uppercase whitespace-nowrap px-4"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
