import React from 'react';
import { Code2, Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-indigo-400" />
            <span className="text-xl font-bold tracking-tight text-slate-100">
              GigForecast <span className="text-indigo-400">AI</span>
            </span>
          </div>
          
          <nav className="hidden md:flex space-x-8 absolute left-1/2 -translate-x-1/2">
            <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Features</a>
            <a href="#forecaster" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Forecaster</a>
            <a href="#about" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">About</a>
          </nav>

        </div>
      </div>
    </header>
  );
}
