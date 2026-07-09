import React, { useEffect, useRef, useState } from 'react';
import { Lightbulb, Star, Crown, TrendingUp, CheckCircle, ChevronRight, Share2, Download, FileText, Target, Handshake } from 'lucide-react';
import { InfographicData } from '../types';
import kotakLogo from '../assets/kotak-latest-logo.jpeg';

export default function InfographicCanvas({ data }: { data: InfographicData }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const t = data.themeConfig;

  const dynamicBgUrl = t?.imageKeyword
    ? `https://image.pollinations.ai/prompt/${encodeURIComponent(t.imageKeyword + " cinematic, high quality, professional")}?width=600&height=550&nologo=true`
    : `https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop`;

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      if (entries[0]) {
        const { width, height } = entries[0].contentRect;
        // The canvas is 1080 x 1350
        const scaleX = width / 1080;
        const scaleY = height / 1350;
        setScale(Math.min(scaleX, scaleY));
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center bg-gray-200 rounded-lg overflow-hidden relative p-4">
      <div style={{ width: 1080 * scale, height: 1350 * scale }} className="relative flex-shrink-0">
        <div 
          id="infographic-poster"
          className="shadow-2xl absolute top-0 left-0 overflow-hidden"
          style={{ 
            backgroundColor: '#faf9f6',
            width: 1080, 
            height: 1350, 
            transform: `scale(${scale})`,
            transformOrigin: 'top left'
          }}
        >
          <svg width="0" height="0" className="absolute">
          <filter id="roughpaper">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        {/* Graph Paper Background Texture */}
        <div className="absolute inset-0 z-0" style={{ backgroundColor: t?.paperColor || '#faf9f6' }} />
        <div 
          className="absolute inset-0 pointer-events-none z-0 opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(to right, ${t?.primaryColor || '#003882'}33 1px, transparent 1px),
              linear-gradient(to bottom, ${t?.primaryColor || '#003882'}33 1px, transparent 1px)
            `,
            backgroundSize: '24px 24px'
          }}
        />

        {/* Top Header Area */}
        <div className="absolute top-12 left-16 flex flex-col items-start z-10">
          <div className="relative rotate-[-3deg]">
            
            {/* The Lightbulb Graphic */}
            <svg width="60" height="60" viewBox="0 0 100 100" className="absolute -top-12 -right-10 rotate-[20deg] z-0 drop-shadow-md">
              {/* Radiating lines (yellow) */}
              <line x1="50" y1="2" x2="50" y2="15" stroke={t?.accentColor || "#FDB813"} strokeWidth="4" strokeLinecap="round" />
              <line x1="20" y1="20" x2="30" y2="30" stroke={t?.accentColor || "#FDB813"} strokeWidth="4" strokeLinecap="round" />
              <line x1="80" y1="20" x2="70" y2="30" stroke={t?.accentColor || "#FDB813"} strokeWidth="4" strokeLinecap="round" />
              <line x1="8" y1="45" x2="20" y2="45" stroke={t?.accentColor || "#FDB813"} strokeWidth="4" strokeLinecap="round" />
              <line x1="92" y1="45" x2="80" y2="45" stroke={t?.accentColor || "#FDB813"} strokeWidth="4" strokeLinecap="round" />
              
              {/* Bulb shape (red outline, white fill) */}
              <path d="M 35 45 C 35 20, 65 20, 65 45 C 65 60, 58 65, 58 75 L 42 75 C 42 65, 35 60, 35 45 Z" fill="#ffffff" stroke={t?.accentColor || "#E63946"} strokeWidth="5" />
              
              {/* Question mark inside (yellow) */}
              <text x="50" y="60" fontFamily="sans-serif" fontWeight="900" fontSize="32" fill={t?.accentColor || "#FDB813"} textAnchor="middle">?</text>
              
              {/* Bulb base lines (red) */}
              <line x1="44" y1="82" x2="56" y2="82" stroke={t?.accentColor || "#E63946"} strokeWidth="5" strokeLinecap="round" />
              <line x1="46" y1="89" x2="54" y2="89" stroke={t?.accentColor || "#E63946"} strokeWidth="5" strokeLinecap="round" />
            </svg>

            <div 
              className="relative z-10 text-white font-sans font-black text-[30px] leading-none px-4 py-2 rounded-md shadow-sm"
              style={{ backgroundColor: t?.accentColor || '#E63946' }}
            >
              DID YOU
            </div>
          </div>
          <div 
            className="relative z-0 text-white font-sans font-bold text-[36px] leading-none px-6 py-2 rounded-md shadow-sm ml-6 -mt-1.5 rotate-[-1deg]"
            style={{ backgroundColor: t?.primaryColor || '#003882' }}
          >
            neo?
          </div>
        </div>

        {/* Top Right Logo */}
        <div className="absolute top-12 right-12 flex items-center z-10">
          <img src={kotakLogo} alt="Kotak Neo" className="h-[64px] w-auto object-contain mix-blend-multiply" />
        </div>

        {/* Main Headline & Supporting Text */}
        <div className="absolute top-44 left-16 w-[480px] z-30">
          <h1 className="flex flex-col gap-1 tracking-tight leading-none relative items-start">
            <span 
              className="font-sans font-extrabold text-[68px] whitespace-pre-line break-words max-w-full leading-[0.9]"
              style={{ color: t?.primaryColor || '#003882' }}
            >
              {data.headlineLine1}
            </span>
            <span 
              className="font-serif italic font-semibold text-[68px] -mt-1 whitespace-pre-line break-words max-w-full leading-[0.9]"
              style={{ color: t?.primaryColor || '#003882' }}
            >
              {data.headlineLine2}
            </span>
            <span className="font-sans font-black text-[76px] text-gray-900 -mt-1 relative inline-block whitespace-pre-line break-words max-w-full leading-[0.9]">
              {data.headlineLine3}
              <svg className="absolute -bottom-4 left-0 w-full h-[14px] drop-shadow-sm" viewBox="0 0 480 14" preserveAspectRatio="none">
                <path 
                  d="M 5,7 Q 50,3 100,8 T 200,5 T 300,10 T 400,4 T 480,7" 
                  fill="none" 
                  stroke={t?.accentColor || "currentColor"} 
                  strokeWidth="6" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="opacity-90"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-10 text-[24px] text-gray-800 font-medium leading-[1.4] max-w-[420px] whitespace-pre-line break-words">
            {data.headlineParagraph}
          </p>
        </div>

        {/* Right Side Torn Notebook Card */}
        <div 
          className="absolute top-40 right-10 w-[460px] z-20" 
          style={{ 
            transform: 'rotate(2deg)',
            filter: 'drop-shadow(4px 10px 15px rgba(0,0,0,0.15))'
          }}
        >
          {/* Ripped effect background */}
          <div 
            className="relative min-h-[550px]"
            style={{
              backgroundColor: t?.paperColor || '#fcfaf5',
              clipPath: `polygon(
                0% 0%, 100% 0%,
                99% 5%, 100% 10%, 98.5% 15%, 100% 20%, 99% 25%, 100% 30%, 98% 35%, 100% 40%, 99% 45%, 100% 50%, 98.5% 55%, 100% 60%, 99% 65%, 100% 70%, 98% 75%, 100% 80%, 99% 85%, 100% 90%, 98.5% 95%, 100% 100%,
                95% 98.5%, 90% 100%, 85% 99%, 80% 100%, 75% 98.5%, 70% 100%, 65% 99%, 60% 100%, 55% 98.5%, 50% 100%, 45% 99%, 40% 100%, 35% 98.5%, 30% 100%, 25% 99%, 20% 100%, 15% 98.5%, 10% 100%, 5% 99%, 0% 100%,
                1.5% 95%, 0% 90%, 1% 85%, 0% 80%, 1.5% 75%, 0% 70%, 1% 65%, 0% 60%, 1.5% 55%, 0% 50%, 1% 45%, 0% 40%, 1.5% 35%, 0% 30%, 1% 25%, 0% 20%, 1.5% 15%, 0% 10%, 1% 5%
              )`
            }}
          >
            {/* Horizontal Ruled Lines */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-20" 
              style={{ 
                backgroundImage: `linear-gradient(transparent 96%, ${t?.primaryColor || '#003882'} 100%)`, 
                backgroundSize: '100% 32px' 
              }} 
            />

            {/* Punched holes on the left edge */}
            <div className="absolute left-3 top-0 bottom-0 flex flex-col justify-evenly py-6 z-10">
              {[...Array(14)].map((_, i) => (
                <div key={i} className="w-5 h-5 rounded-full bg-[#faf9f6] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.3)]" />
              ))}
            </div>
            
            <div className="pl-16 pr-10 py-14 relative z-10">
              <h2 
                className="font-sans font-bold text-[48px] mb-4 leading-[1.1] break-words tracking-tight"
                style={{ color: t?.primaryColor || '#003882' }}
              >
                {data.storyTitle}
              </h2>
              <div 
                className="w-full h-[2px] mb-8 opacity-80" 
                style={{ backgroundColor: t?.accentColor || '#E63946' }}
              />

              <div className="space-y-6">
                {/* Row 1 */}
                <div className="flex items-start gap-4 pb-6 border-b border-gray-300">
                  <div className="mt-1 shrink-0">
                    <FileText className="w-8 h-8" style={{ color: t?.primaryColor || '#003882' }} strokeWidth={1.5} />
                  </div>
                  <p className="text-[20px] text-gray-800 font-medium leading-snug break-words">
                    {data.point1}{" "}
                    <span className="font-bold" style={{ color: t?.primaryColor || '#003882' }}>{data.point1Highlight}</span>
                  </p>
                </div>

                {/* Row 2 */}
                <div className="flex items-start gap-4 pb-6 border-b border-gray-300">
                  <div className="mt-1 shrink-0">
                    <Target className="w-8 h-8" style={{ color: t?.primaryColor || '#003882' }} strokeWidth={1.5} />
                  </div>
                  <p className="text-[20px] text-gray-800 font-medium leading-snug break-words">
                    {data.point2}{" "}
                    <span className="font-bold" style={{ color: t?.primaryColor || '#003882' }}>{data.point2Highlight}</span>
                  </p>
                </div>

                {/* Row 3 */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 shrink-0">
                    <Handshake className="w-8 h-8" style={{ color: t?.primaryColor || '#003882' }} strokeWidth={1.5} />
                  </div>
                  <p className="text-[20px] text-gray-800 font-medium leading-snug break-words">
                    {data.point3}{" "}
                    <span className="font-bold" style={{ color: t?.primaryColor || '#003882' }}>{data.point3Highlight}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Torn tape at the top right */}
          <div 
            className="absolute -top-4 right-6 w-28 h-8 shadow-sm rotate-[12deg] z-30" 
            style={{
               backgroundColor: t?.tapeColor || '#e8decd',
               clipPath: 'polygon(0% 10%, 10% 0%, 20% 15%, 30% 5%, 40% 15%, 50% 0%, 60% 10%, 70% 0%, 80% 15%, 90% 5%, 100% 10%, 95% 50%, 100% 90%, 90% 95%, 80% 85%, 70% 100%, 60% 90%, 50% 100%, 40% 85%, 30% 95%, 20% 85%, 10% 100%, 0% 90%, 5% 50%)'
            }}
          />

          {/* Stamp Label */}
          <div 
            className="absolute -top-6 -left-4 border-4 font-sans font-bold text-3xl px-4 py-2 rotate-[-12deg] bg-transparent z-30 opacity-90" 
            style={{ 
              borderColor: t?.accentColor || '#E63946',
              color: t?.accentColor || '#E63946',
              filter: 'url(#roughpaper)' 
            }}
          >
            <span>{data.eventLabel}</span>
          </div>
        </div>

        {/* Lower Left Photo */}
        <div 
          className="absolute bottom-28 left-0 w-[600px] h-[550px] z-10"
          style={{
            clipPath: 'polygon(0% 6%, 5% 3%, 10% 5%, 15% 2%, 20% 6%, 25% 1%, 30% 5%, 35% 2%, 40% 6%, 45% 1%, 50% 5%, 55% 2%, 60% 6%, 65% 1%, 70% 5%, 75% 2%, 80% 6%, 85% 1%, 90% 5%, 95% 2%, 100% 6%, 100% 100%, 0% 100%)'
          }}
        >
          <img 
            src={dynamicBgUrl}
            alt="Corporate building" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Navy Overlapping Block */}
        <div 
          className="absolute bottom-[200px] left-16 w-[400px] z-30" 
          style={{ 
            transform: 'rotate(-4deg)',
            filter: 'drop-shadow(5px 15px 20px rgba(0,0,0,0.4))'
          }}
        >
          <div 
            className="p-8 relative min-h-[200px]"
            style={{
              backgroundColor: t?.blockColor || '#0F1C3F',
              clipPath: `polygon(
                0% 5%, 5% 2%, 10% 5%, 15% 1%, 20% 5%, 25% 2%, 30% 6%, 35% 0%, 40% 4%, 45% 1%, 50% 5%, 55% 2%, 60% 6%, 65% 1%, 70% 5%, 75% 2%, 80% 5%, 85% 1%, 90% 5%, 95% 1%, 100% 5%,
                99% 10%, 100% 15%, 98.5% 20%, 100% 25%, 99% 30%, 100% 35%, 98% 40%, 100% 45%, 99% 50%, 100% 55%, 98.5% 60%, 100% 65%, 99% 70%, 100% 75%, 98% 80%, 100% 85%, 99% 90%, 100% 95%, 99% 100%,
                0% 100%, 0% 0%
              )`
            }}
          >
            {/* Hand-drawn crown outline */}
            <svg width="50" height="30" viewBox="0 0 60 40" className="mb-4 text-white opacity-90 drop-shadow-sm">
              <path d="M 5,35 L 5,10 L 20,25 L 30,5 L 40,25 L 55,10 L 55,35 Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            <div className="w-full h-[2px] bg-white opacity-40 mb-5" />
            <div className="relative inline-block pb-2 border-b-[4px] border-white border-double">
              <p className="text-white font-sans text-[24px] font-bold leading-[1.3] break-words relative z-10">
                {data.outcomeText}{" "}
                <span 
                  className="font-black block mt-2"
                  style={{ color: t?.highlightColor || '#8bb5f0' }}
                >
                  {data.outcomeHighlight}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Right Area (Grid, Chart, Beige Block, Tape) */}
        <div className="absolute bottom-36 right-12 w-[560px] h-[400px] z-20">
          
          {/* Beige block */}
          <div 
            className="absolute top-4 left-0 w-[280px] z-20" 
            style={{ 
              transform: 'rotate(2deg)',
              filter: 'drop-shadow(3px 8px 10px rgba(0,0,0,0.15))'
            }}
          >
            <div 
              className="px-6 py-5"
              style={{
                backgroundColor: t?.paperColor || '#f5ebd8',
                clipPath: 'polygon(0% 2%, 10% 0%, 20% 3%, 30% 0%, 40% 2%, 50% 0%, 60% 3%, 70% 0%, 80% 2%, 90% 0%, 100% 2%, 98% 50%, 100% 98%, 90% 100%, 80% 98%, 70% 100%, 60% 98%, 50% 100%, 40% 98%, 30% 100%, 20% 98%, 10% 100%, 0% 98%, 2% 50%)'
              }}
            >
              <p className="font-sans text-[22px] text-gray-800 font-medium leading-tight break-words relative inline-block">
                {data.beigeBlockText}<br/>
                <span 
                  className="font-bold"
                  style={{ color: t?.primaryColor || '#003882' }}
                >
                  {data.beigeBlockHighlight}
                </span>
                <svg className="absolute -bottom-2 left-0 w-full h-[8px]" viewBox="0 0 100 8" preserveAspectRatio="none">
                  <path 
                    d="M 2,4 Q 25,1 50,6 T 98,4" 
                    fill="none" 
                    stroke={t?.accentColor || "#E63946"} 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </p>
            </div>
          </div>
          
          {/* Line Chart */}
          <div className="absolute top-16 right-0 w-[420px] h-[300px] z-10">
            <svg viewBox="0 0 420 300" className="w-full h-full overflow-visible drop-shadow-md">
              {/* Stroke 1 */}
              <path 
                d="M 10 220 L 40 190 L 70 210 L 100 160 L 130 180 L 180 100 L 210 130 L 260 50 L 290 80 L 330 10" 
                fill="none" 
                stroke={t?.chartColor || "#003882"} 
                strokeWidth="2.5" 
                strokeLinejoin="round"
                className="opacity-80"
              />
              {/* Stroke 2 (offset) */}
              <path 
                d="M 10 222 L 40 192 L 70 212 L 100 162 L 130 182 L 180 102 L 210 132 L 260 52 L 290 82 L 330 12" 
                fill="none" 
                stroke={t?.chartColor || "#003882"} 
                strokeWidth="2.5" 
                strokeLinejoin="round"
              />
              {/* Arrowhead */}
              <path d="M 315 25 L 330 10 L 320 -5" fill="none" stroke={t?.chartColor || "#003882"} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 315 27 L 332 12 L 322 -3" fill="none" stroke={t?.chartColor || "#003882"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Peak points */}
              <circle cx="100" cy="161" r="5" fill={t?.chartColor || "#003882"} />
              <circle cx="180" cy="101" r="5" fill={t?.chartColor || "#003882"} />
              <circle cx="260" cy="51" r="5" fill={t?.chartColor || "#003882"} />
            </svg>
          </div>
          
          {/* Blue Tape Block */}
          <div 
            className="absolute bottom-2 left-32 max-w-[320px] z-30" 
            style={{ 
              transform: 'rotate(-2deg)',
              filter: 'drop-shadow(2px 6px 8px rgba(0,0,0,0.2))'
            }}
          >
            <div 
              className="px-8 py-5"
              style={{
                backgroundColor: t?.tapeColor || '#1e5eb0',
                clipPath: 'polygon(0% 5%, 5% 0%, 95% 5%, 100% 0%, 98% 50%, 100% 100%, 95% 95%, 5% 100%, 0% 95%, 2% 50%)'
              }}
            >
              <p className="text-white font-sans text-xl font-bold leading-snug whitespace-pre-line break-words text-center">
                {data.blueTapeText}
              </p>
            </div>
          </div>

          {/* Red Stamp Badge */}
          <div 
            className="absolute bottom-8 right-6 w-[200px] h-[200px] flex items-center justify-center opacity-85 z-20" 
            style={{ transform: 'rotate(15deg)', filter: 'url(#roughpaper)' }}
          >
            <svg 
              viewBox="0 0 100 100" 
              className="w-full h-full"
              style={{ color: t?.badgeColor || '#E63946' }}
            >
              {/* Outer thin circle */}
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1.5" />
              
              {/* Inner thin circle */}
              <circle cx="50" cy="50" r="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
              
              {/* Star outline in center */}
              <polygon 
                points="50,25 56,38 71,39 60,49 63,64 50,56 37,64 40,49 29,39 44,38" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinejoin="round" 
              />
              
              {/* Text Top */}
              <path id="curve-top" d="M 12 50 A 38 38 0 0 1 88 50" fill="none" />
              <text className="text-[12px] font-bold tracking-[0.15em] uppercase font-sans" fill="currentColor">
                <textPath href="#curve-top" startOffset="50%" textAnchor="middle">{data.badgeText}</textPath>
              </text>
              
              {/* Text Bottom (Mirrored) */}
              <path id="curve-bottom" d="M 12 50 A 38 38 0 0 0 88 50" fill="none" />
              <text className="text-[12px] font-bold tracking-[0.15em] uppercase font-sans" fill="currentColor">
                <textPath href="#curve-bottom" startOffset="50%" textAnchor="middle">{data.badgeText}</textPath>
              </text>

              {/* Decorative dots between circles */}
              <circle cx="12" cy="50" r="2" fill="currentColor" />
              <circle cx="88" cy="50" r="2" fill="currentColor" />
            </svg>
          </div>
        </div>

        {/* Footer Area */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-[100px] border-t border-gray-200 px-12 py-6 z-40 flex flex-col justify-center"
          style={{ backgroundColor: `${t?.primaryColor || '#003882'}10` }}
        >
          <p className="text-gray-900 font-bold text-[18px] tracking-wide mb-1 truncate">
            Source: {data.sourceName}
          </p>
          <p className="text-gray-500 text-[14px] leading-[1.3] font-medium w-full text-left line-clamp-2">
            {data.disclaimerText}
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}
