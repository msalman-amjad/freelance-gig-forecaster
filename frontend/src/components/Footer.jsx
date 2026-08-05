import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="about" className="border-t border-slate-800/50 py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        <div className="flex items-center space-x-2 mb-6">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <span className="text-lg font-bold tracking-tight text-slate-100">
            GigForecast <span className="text-indigo-400">AI</span>
          </span>
        </div>

        <p className="text-slate-400 text-sm mb-4">
          Built by <span className="text-emerald-400 font-medium">Muhammad Salman</span> for the Freelance Community.
        </p>

        <p className="text-slate-500 text-xs">
          &copy; {new Date().getFullYear()} Freelance Gig Forecaster. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
