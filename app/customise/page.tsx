"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Type, Trash2, ChevronRight, Check } from "lucide-react";
import { customisationBlanks, ProductSize, formatPrice } from "@/lib/products";
import { useCartStore } from "@/store/cart";

const PRESET_GRAPHICS = [
  { id: "1", url: "/images/customise/graphics/preset1.png" },
  { id: "2", url: "/images/customise/graphics/preset2.png" },
  { id: "3", url: "/images/customise/graphics/preset3.png" },
];

export default function CustomisePage() {
  const [step, setStep] = useState(1);
  const [type, setType] = useState<"hoodie" | "shirt" | "sweatpants">("hoodie");
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState<ProductSize | null>(null);
  const [showBack, setShowBack] = useState(false);
  const [text, setText] = useState("");
  const [textColor, setTextColor] = useState("#111111");
  const [font, setFont] = useState("display");
  const [textSize, setTextSize] = useState(24);
  const [graphic, setGraphic] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const { addItem, openCart } = useCartStore();
  const blank = customisationBlanks.find(b => b.type === type)!;
  const color = blank.colors[colorIdx];

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setGraphic(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAddToCart = () => {
    if (!size) return;
    setIsAdding(true);
    addItem({
      id: `custom-${Date.now()}`,
      name: `CUSTOM ${blank.label}`,
      price: blank.basePrice + (graphic || text ? 500 : 0),
      size,
      quantity: 1,
      image: showBack ? color.backImage : color.frontImage,
      isCustom: true,
      customConfig: {
        garment: type,
        color: color.name,
        graphic: graphic || undefined,
        text: text || undefined,
      }
    });
    setTimeout(() => {
      setIsAdding(false);
      openCart();
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-24 bg-surface pb-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row gap-16">
        
        {/* Left: Preview Canvas */}
        <div className="flex-1 lg:sticky lg:top-32 h-fit">
          <div className="relative w-full max-w-[420px] aspect-[4/5] mx-auto bg-surface border border-border overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={color.frontImage + (showBack ? "-back" : "-front")}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative w-full h-full"
              >
                <Image
                  src={showBack ? color.backImage : color.frontImage}
                  alt="Preview"
                  fill
                  className="object-contain p-8"
                />
                
                {/* Custom Overlay */}
                {!showBack && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-1/2 h-1/2 pointer-events-none">
                      {graphic && (
                        <motion.div drag dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 pointer-events-auto cursor-move">
                          <img src={graphic} className="w-full h-full object-contain opacity-90" />
                        </motion.div>
                      )}
                      {text && (
                        <motion.div 
                          drag 
                          dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                          style={{ 
                            color: textColor, 
                            fontSize: `${textSize}px`,
                            fontFamily: font === 'display' ? 'var(--font-tenor)' : 'var(--font-jost)'
                          }}
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 uppercase tracking-widest whitespace-nowrap pointer-events-auto cursor-move"
                        >
                          {text}
                        </motion.div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Toggle Front/Back */}
            <div className="absolute top-6 right-6 flex gap-px bg-border p-px">
              <button 
                onClick={() => setShowBack(false)}
                className={`px-4 py-2 text-[10px] font-semibold uppercase tracking-widest transition-colors ${!showBack ? "bg-black text-white" : "bg-white text-black hover:bg-surface"}`}
              >
                FRONT
              </button>
              <button 
                onClick={() => setShowBack(true)}
                className={`px-4 py-2 text-[10px] font-semibold uppercase tracking-widest transition-colors ${showBack ? "bg-black text-white" : "bg-white text-black hover:bg-surface"}`}
              >
                BACK
              </button>
            </div>
          </div>
          <p className="mt-6 text-center text-text-muted text-[10px] uppercase tracking-[3px] font-semibold">
            Drag elements to reposition
          </p>
        </div>

        {/* Right: Workflow Controls */}
        <div className="lg:w-[480px] space-y-12">
          <header>
            <span className="text-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">
              KRONOS LAB
            </span>
            <h1 className="font-display text-[40px] uppercase leading-tight mb-4">
              MAKE IT YOURS
            </h1>
            <div className="flex gap-4 text-[11px] text-text-muted uppercase tracking-widest">
              <span className={step === 1 ? "text-black font-bold" : ""}>01 Base</span>
              <ChevronRight size={12} />
              <span className={step === 2 ? "text-black font-bold" : ""}>02 Design</span>
              <ChevronRight size={12} />
              <span className={step === 3 ? "text-black font-bold" : ""}>03 Review</span>
            </div>
          </header>

          <div className="space-y-12">
            {/* Step 1: Base */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
                <div>
                  <span className="text-[10px] uppercase tracking-[3px] text-text-muted mb-4 block font-bold">TYPE</span>
                  <div className="flex gap-px bg-border p-px">
                    {["HOODIE", "SHIRT", "PANTS"].map((t) => (
                      <button
                        key={t}
                        onClick={() => { setType(t.toLowerCase() as any); setColorIdx(0); }}
                        className={`flex-1 py-4 text-[10px] font-semibold tracking-[2px] transition-colors ${type === t.toLowerCase() ? "bg-black text-white" : "bg-white text-black hover:bg-surface"}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-[3px] text-text-muted mb-4 block font-bold">COLOUR</span>
                  <div className="grid grid-cols-4 gap-4">
                    {blank.colors.map((c, i) => (
                      <button
                        key={c.name}
                        onClick={() => setColorIdx(i)}
                        className={`w-[52px] h-[52px] rounded-full border p-1 transition-all flex items-center justify-center ${colorIdx === i ? "border-black" : "border-transparent"}`}
                      >
                        <div className="w-full h-full rounded-full" style={{ backgroundColor: c.hex }} />
                      </button>
                    ))}
                  </div>
                  <p className="mt-4 text-[12px] uppercase tracking-wider text-text-secondary">{color.name}</p>
                </div>

                <button onClick={() => setStep(2)} className="btn-primary w-full py-5">
                  NEXT STEP &rarr;
                </button>
              </motion.div>
            )}

            {/* Step 2: Design */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
                <div>
                  <span className="text-[10px] uppercase tracking-[3px] text-text-muted mb-4 block font-bold">ADD MARK (+₹500)</span>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="border border-dashed border-border py-8 flex flex-col items-center gap-2 cursor-pointer hover:border-black transition-colors bg-white">
                      <Upload size={20} strokeWidth={1.5} />
                      <span className="text-[10px] font-semibold tracking-widest uppercase">UPLOAD</span>
                      <input type="file" onChange={handleUpload} className="hidden" accept="image/*" />
                    </label>
                    <button 
                      onClick={() => setText(text ? "" : "KRONOS")}
                      className={`border py-8 flex flex-col items-center gap-2 transition-all ${text ? "bg-black text-white border-black" : "bg-white border-border hover:border-black"}`}
                    >
                      <Type size={20} strokeWidth={1.5} />
                      <span className="text-[10px] font-semibold tracking-widest uppercase">TEXT</span>
                    </button>
                  </div>
                </div>

                {text && (
                  <div className="p-6 bg-white border border-border space-y-6">
                    <input 
                      type="text" 
                      value={text}
                      onChange={(e) => setText(e.target.value.toUpperCase())}
                      className="input-field border-0 border-b p-0 pb-2 text-[18px] tracking-[4px]"
                      placeholder="ENTER TEXT"
                    />
                    <div className="flex gap-4">
                      {["display", "body"].map(f => (
                        <button key={f} onClick={() => setFont(f)} className={`flex-1 py-2 text-[10px] border ${font === f ? "bg-black text-white" : "border-border"}`}>
                          {f.toUpperCase()}
                        </button>
                      ))}
                    </div>
                    <input 
                      type="range" min="12" max="64" value={textSize}
                      onChange={(e) => setTextSize(parseInt(e.target.value))}
                      className="w-full accent-black"
                    />
                  </div>
                )}

                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="flex-1 py-5 border border-black text-[10px] font-semibold uppercase tracking-widest">BACK</button>
                  <button onClick={() => setStep(3)} className="btn-primary flex-[2]">NEXT STEP &rarr;</button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
                <div>
                  <span className="text-[10px] uppercase tracking-[3px] text-text-muted mb-4 block font-bold">SELECT SIZE</span>
                  <div className="grid grid-cols-5 gap-px bg-border p-px">
                    {["XS", "S", "M", "L", "XL"].map((s) => (
                      <button
                        key={s}
                        onClick={() => setSize(s as ProductSize)}
                        className={`py-5 text-[10px] font-semibold tracking-[2px] transition-colors ${size === s ? "bg-black text-white" : "bg-white text-black hover:bg-surface"}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-10 border-t border-border flex items-end justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[3px] text-text-muted mb-2 block font-bold">TOTAL PRICE</span>
                    <span className="font-display text-[32px] italic">{formatPrice(blank.basePrice + (graphic || text ? 500 : 0))}</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setStep(2)} className="flex-1 py-5 border border-black text-[10px] font-semibold uppercase tracking-widest">BACK</button>
                  <button 
                    onClick={handleAddToCart}
                    disabled={!size || isAdding}
                    className={`flex-[2] py-5 text-[10px] font-semibold uppercase tracking-[3px] transition-all ${size ? "bg-black text-white hover:bg-opacity-90" : "bg-text-muted/10 text-text-muted cursor-not-allowed"}`}
                  >
                    {isAdding ? "ADDING..." : "ADD TO BAG"}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
