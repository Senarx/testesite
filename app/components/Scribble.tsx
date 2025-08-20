"use client";
export default function Scribble({ d, delay=0, x=0, y=0, w=180, h=60 }:{ d:string, delay?:number, x?:number, y?:number, w?:number, h?:number }){
  return (
    <svg className="absolute text-ink/70" width={w} height={h} viewBox="0 0 180 60" style={{ left:x, top:y }}>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2"
        strokeDasharray="400" strokeDashoffset="400" className="animate-drawline"
        style={{ animationDelay: `${delay}s` }}/>
    </svg>
  );
}
