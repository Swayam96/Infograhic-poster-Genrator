import React, { useState } from 'react';
import { InfographicData } from '../types';
import { Sparkles, Loader2, Palette } from 'lucide-react';

interface ControlsProps {
  data: InfographicData;
  onChange: (data: InfographicData) => void;
}

export default function Controls({ data, onChange }: ControlsProps) {
  const [topic, setTopic] = useState('');
  const [reveal, setReveal] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic || !reveal) {
      setError('Please enter both the topic and the reveal.');
      return;
    }
    
    setIsGenerating(true);
    setError(null);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, reveal })
      });
      
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate');
      }
      
      onChange(result);
      setHasGenerated(true);
      setError(null);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleChange = (field: keyof InfographicData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="bg-white border-r border-gray-200 h-full flex flex-col w-[400px] shrink-0 shadow-sm z-10 relative">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-brand-navy text-white">
        <div>
          <h2 className="font-display font-bold text-xl flex items-center gap-2">
            Kotak Neo <span className="text-brand-red">Creator</span>
          </h2>
          <p className="text-blue-100 text-sm mt-1">Infographic Poster Generator</p>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-brand-red" />
          <div className="w-2 h-2 rounded-full bg-blue-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
        {/* Generate Section */}
        <section className="mb-8 bg-gray-50 p-5 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-red" />
            AI Generator
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Topic</label>
              <input
                type="text"
                placeholder="e.g. Infosys, Morgan Stanley, Apple"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-navy focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Reveal</label>
              <input
                type="text"
                placeholder="e.g. Started small, Founded in a garage"
                value={reveal}
                onChange={(e) => setReveal(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-navy focus:border-transparent"
              />
            </div>
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-brand-navy hover:bg-blue-900 text-white font-bold py-2 px-4 rounded-md transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
            >
              {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {isGenerating ? 'Generating...' : 'Generate Infographic'}
            </button>
            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                {error}
              </div>
            )}
            {hasGenerated && data.themeConfig && (
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-semibold"
                style={{
                  borderColor: data.themeConfig.accentColor,
                  backgroundColor: `${data.themeConfig.accentColor}15`,
                  color: data.themeConfig.primaryColor,
                }}
              >
                <Palette className="w-4 h-4 flex-shrink-0" style={{ color: data.themeConfig.accentColor }} />
                <span>
                  Theme detected:{' '}
                  <span className="capitalize font-bold" style={{ color: data.themeConfig.accentColor }}>
                    {data.themeConfig.moodLabel}
                  </span>
                </span>
                <span
                  className="ml-auto w-4 h-4 rounded-full border border-white shadow-sm flex-shrink-0"
                  style={{ backgroundColor: data.themeConfig.accentColor }}
                />
              </div>
            )}
          </div>
        </section>

        {hasGenerated && (
          <>
            {/* Headline Section */}
            <section className="space-y-4">
              <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                Headline Area
              </h3>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Headline Line 1</label>
                <input
                  type="text"
                  value={data.headlineLine1}
                  onChange={(e) => handleChange('headlineLine1', e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Headline Line 2</label>
                <input
                  type="text"
                  value={data.headlineLine2}
                  onChange={(e) => handleChange('headlineLine2', e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Headline Line 3</label>
                <input
                  type="text"
                  value={data.headlineLine3}
                  onChange={(e) => handleChange('headlineLine3', e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Intro Paragraph</label>
                <textarea
                  value={data.headlineParagraph}
                  onChange={(e) => handleChange('headlineParagraph', e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy h-24 resize-none"
                />
              </div>
            </section>

            <div className="h-6" />

            {/* Notebook Section */}
            <section className="space-y-4">
              <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                Notebook Content
              </h3>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Event Label</label>
                <input
                  type="text"
                  value={data.eventLabel}
                  onChange={(e) => handleChange('eventLabel', e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Story Title</label>
                <input
                  type="text"
                  value={data.storyTitle}
                  onChange={(e) => handleChange('storyTitle', e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy font-bold text-[#003882]"
                />
              </div>
              
              <div className="bg-blue-50/50 p-3 rounded-md border border-blue-100 space-y-3">
                <p className="text-xs font-bold text-brand-navy uppercase mb-2">Point 1</p>
                <input
                  type="text"
                  value={data.point1}
                  onChange={(e) => handleChange('point1', e.target.value)}
                  placeholder="Normal text..."
                  className="w-full text-sm px-3 py-1.5 border border-gray-200 rounded focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
                />
                <input
                  type="text"
                  value={data.point1Highlight}
                  onChange={(e) => handleChange('point1Highlight', e.target.value)}
                  placeholder="Highlighted text..."
                  className="w-full text-sm px-3 py-1.5 border border-gray-200 rounded focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy font-semibold text-brand-navy"
                />
              </div>

              <div className="bg-blue-50/50 p-3 rounded-md border border-blue-100 space-y-3">
                <p className="text-xs font-bold text-brand-navy uppercase mb-2">Point 2</p>
                <input
                  type="text"
                  value={data.point2}
                  onChange={(e) => handleChange('point2', e.target.value)}
                  placeholder="Normal text..."
                  className="w-full text-sm px-3 py-1.5 border border-gray-200 rounded focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
                />
                <input
                  type="text"
                  value={data.point2Highlight}
                  onChange={(e) => handleChange('point2Highlight', e.target.value)}
                  placeholder="Highlighted text..."
                  className="w-full text-sm px-3 py-1.5 border border-gray-200 rounded focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy font-semibold text-brand-navy"
                />
              </div>

              <div className="bg-blue-50/50 p-3 rounded-md border border-blue-100 space-y-3">
                <p className="text-xs font-bold text-brand-navy uppercase mb-2">Point 3</p>
                <input
                  type="text"
                  value={data.point3}
                  onChange={(e) => handleChange('point3', e.target.value)}
                  placeholder="Normal text..."
                  className="w-full text-sm px-3 py-1.5 border border-gray-200 rounded focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
                />
                <input
                  type="text"
                  value={data.point3Highlight}
                  onChange={(e) => handleChange('point3Highlight', e.target.value)}
                  placeholder="Highlighted text..."
                  className="w-full text-sm px-3 py-1.5 border border-gray-200 rounded focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy font-semibold text-brand-navy"
                />
              </div>
            </section>

            <div className="h-6" />

            {/* Bottom Section */}
            <section className="space-y-4">
              <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                Additional Details
              </h3>
              
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide">Outcome Box (Navy)</label>
                <input
                  type="text"
                  value={data.outcomeText}
                  onChange={(e) => handleChange('outcomeText', e.target.value)}
                  placeholder="Text line 1"
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy"
                />
                <input
                  type="text"
                  value={data.outcomeHighlight}
                  onChange={(e) => handleChange('outcomeHighlight', e.target.value)}
                  placeholder="Highlighted text"
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy text-blue-600 font-bold"
                />
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide">Highlight Block (Beige)</label>
                <input
                  type="text"
                  value={data.beigeBlockText}
                  onChange={(e) => handleChange('beigeBlockText', e.target.value)}
                  placeholder="Text line 1"
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy"
                />
                <input
                  type="text"
                  value={data.beigeBlockHighlight}
                  onChange={(e) => handleChange('beigeBlockHighlight', e.target.value)}
                  placeholder="Highlighted text"
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy font-bold text-brand-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Blue Tape Text</label>
                <textarea
                  value={data.blueTapeText}
                  onChange={(e) => handleChange('blueTapeText', e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy h-16 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Stamp Badge Text</label>
                <input
                  type="text"
                  value={data.badgeText}
                  onChange={(e) => handleChange('badgeText', e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy font-bold text-brand-red uppercase"
                />
              </div>
            </section>

            <div className="h-6" />

            {/* Footer Details */}
            <section className="space-y-4 mb-8">
              <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                Footer Details
              </h3>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Source Name</label>
                <input
                  type="text"
                  value={data.sourceName}
                  onChange={(e) => handleChange('sourceName', e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Disclaimer</label>
                <textarea
                  value={data.disclaimerText}
                  onChange={(e) => handleChange('disclaimerText', e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-brand-navy h-24 resize-none text-xs text-gray-500"
                />
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
