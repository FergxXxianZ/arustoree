import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Tag, Type, Download, Copy, Check } from 'lucide-react';

export const YouTubeTools = () => {
  const [activeTool, setActiveTool] = useState('title-gen');
  const [input, setInput] = useState('');
  const [results, setResults] = useState<string[]>([]);
  const [copied, setCopied] = useState<number | null>(null);

  const handleGenerate = () => {
    if (!input) return;
    
    // Dummy logic for generators
    if (activeTool === 'title-gen') {
      setResults([
        `Cara Ampuh ${input} Terbaru 2026`,
        `Tips & Trik ${input} Agar Viral`,
        `Jangan Lakukan Ini Saat ${input}!`,
        `Rahasia Sukses ${input} Terbongkar`,
        `Tutorial Lengkap ${input} Untuk Pemula`
      ]);
    } else if (activeTool === 'keyword-gen' || activeTool === 'tag-gen') {
      setResults([
        input,
        `${input} viral`,
        `${input} youtube`,
        `${input} tutorial`,
        `${input} 2026`,
        `cara ${input}`,
        `tips ${input}`
      ]);
    } else if (activeTool === 'thumb-down') {
      // Extract video ID if it's a URL
      const videoId = input.includes('v=') ? input.split('v=')[1].split('&')[0] : input;
      setResults([`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`]);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="bg-dark-card rounded-3xl shadow-2xl overflow-hidden border border-white/5">
      <div className="flex flex-wrap border-b border-white/5">
        {[
          { id: 'title-gen', name: 'Title Gen', icon: Type },
          { id: 'keyword-gen', name: 'Keyword Gen', icon: Search },
          { id: 'tag-gen', name: 'Tag Gen', icon: Tag },
          { id: 'thumb-down', name: 'Thumb Down', icon: Download },
        ].map((tool) => (
          <button
            key={tool.id}
            onClick={() => {
              setActiveTool(tool.id);
              setResults([]);
              setInput('');
            }}
            className={`flex-1 py-4 px-6 flex items-center justify-center gap-2 text-sm font-bold transition-all relative ${
              activeTool === tool.id ? 'text-brand' : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              <tool.icon size={18} />
              <span className="hidden sm:inline">{tool.name}</span>
            </span>
            {activeTool === tool.id && (
              <motion.div
                layoutId="activeTool"
                className="absolute inset-0 bg-brand/10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="p-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              activeTool === 'thumb-down' 
                ? 'Masukkan URL Video YouTube...' 
                : 'Masukkan Topik Video Anda...'
            }
            className="flex-1 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all"
          />
          <button
            onClick={handleGenerate}
            className="bg-brand text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-dark transition-colors shadow-lg shadow-brand/20"
          >
            Generate
          </button>
        </div>

        <div className="mt-8 space-y-3">
          {results.length > 0 ? (
            results.map((res, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 group"
              >
                {activeTool === 'thumb-down' ? (
                  <div className="w-full">
                    <img src={res} alt="Thumbnail" className="w-full rounded-lg mb-4" referrerPolicy="no-referrer" />
                    <a 
                      href={res} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-center bg-brand text-white py-3 rounded-lg font-bold shadow-lg shadow-brand/20"
                    >
                      Buka Gambar Kualitas HD
                    </a>
                  </div>
                ) : (
                  <>
                    <span className="text-slate-200 font-medium">{res}</span>
                    <button
                      onClick={() => copyToClipboard(res, i)}
                      className="text-slate-500 hover:text-brand transition-colors p-2"
                    >
                      {copied === i ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                    </button>
                  </>
                )}
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12 text-slate-500 italic">
              Hasil akan muncul di sini...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
