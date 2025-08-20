"use client";
import { useRef, useEffect, useState } from "react";

export default function StickyWord({ word }:{ word:string }){
  const ref = useRef<HTMLDivElement|null>(null);
  const [show, setShow] = useState(false);
  useEffect(()=>{
    const el = ref.current; if(!el) return;
    const io = new IntersectionObserver(([e])=>setShow(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return ()=>io.disconnect();
  },[]);
  return (
    <div ref={ref} className="h-[120vh] grid place-items-center">
      <h2 className={`text-[16vw] leading-none font-display font-semibold ${show ? "animate-handwrite" : "opacity-0"}`}>{word}</h2>
    </div>
  );
}
