/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback } from 'react';
import Controls from './components/Controls';
import InfographicCanvas from './components/InfographicCanvas';
import { InfographicData } from './types';
import { Download, Loader2 } from 'lucide-react';
import { toPng } from 'html-to-image';

const INITIAL_DATA: InfographicData = {
  headlineLine1: "Great\nstories",
  headlineLine2: "don't always",
  headlineLine3: "start big.",
  headlineParagraph: "Infosys' 1993 IPO started quietly before growing into a tech giant.",
  eventLabel: "1993 IPO",
  storyTitle: "Infosys",
  point1: "Initial IPO was",
  point1Highlight: "undersubscribed.",
  point2: "Struggled to attract",
  point2Highlight: "sufficient demand.",
  point3: "Morgan Stanley reportedly acquired",
  point3Highlight: "~13% of the equity.",
  outcomeText: "It later became one of India's",
  outcomeHighlight: "best-known listed technology businesses.",
  beigeBlockText: "From a quiet beginning to",
  beigeBlockHighlight: "industry leadership.",
  blueTapeText: "Built on vision.\nBacked by belief.",
  badgeText: "LEADERSHIP",
  sourceName: "Economic Times",
  disclaimerText: "Investments in securities market are subject to market risks, read all the related documents carefully before investing. Brokerage will not exceed SEBI prescribed limit. The securities are quoted as an example and not as a recommendation. Registered Office: 27 BKC, C 27, G Block, Bandra Kurla Complex, Bandra (E), Mumbai 400051. Important disclosures: https://KotakSecurities.com/disclaimers/ | SEBI Registration No.: INZ000200137 (Member of NSE, BSE, MSE, MCX & NCDEX), Member Id: NSE-08081; BSE-673; MSEI-1024; MCX-56285; NCDEX-1262 | For compliance T&C and disclaimers, Visit: bit.ly/ksecdiscls.",
  themeConfig: {
    primaryColor: "#003882",
    accentColor: "#E63946",
    paperColor: "#fcfaf5",
    blockColor: "#0F1C3F",
    highlightColor: "#8bb5f0",
    tapeColor: "#1e5eb0",
    badgeColor: "#E63946",
    chartColor: "#003882",
    moodLabel: "tech",
    motif: "circuit",
    imageKeyword: "technology data center",
    layoutVariant: "classic",
  },

};


export default function App() {
  const [data, setData] = useState<InfographicData>(INITIAL_DATA);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = useCallback(async () => {
    try {
      setIsExporting(true);
      const element = document.getElementById('infographic-poster');
      if (!element) return;

      const dataUrl = await toPng(element, {
        cacheBust: true,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left',
        },
      });

      const link = document.createElement('a');
      link.download = `did-you-neo-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export image', err);
      alert('Failed to export image. Please try again.');
    } finally {
      setIsExporting(false);
    }
  }, []);

  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden font-sans">
      <Controls data={data} onChange={setData} />
      
      <div className="flex-1 h-full flex flex-col relative">
        {/* Top bar for actions */}
        <div className="h-16 border-b border-gray-200 bg-white flex items-center justify-end px-8 shrink-0 shadow-sm z-10">
          <button 
            className="flex items-center gap-2 bg-brand-navy hover:bg-blue-900 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm disabled:opacity-50"
            onClick={handleExport}
            disabled={isExporting}
          >
            {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            {isExporting ? 'Downloading...' : 'Download Poster'}
          </button>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 bg-gray-100 p-8 overflow-hidden flex items-center justify-center relative shadow-inner">
          {/* Subtle grid pattern for the workspace background */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, black 1px, transparent 0)', backgroundSize: '24px 24px' }} />
               
          <div className="h-full max-h-full w-full max-w-[800px] flex items-center justify-center">
            <InfographicCanvas data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}
