import React from 'react';
import { Brain, Zap, Target, TrendingUp } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Brain className="w-6 h-6 text-indigo-400" />,
      title: "Data-Driven Insights",
      description: "Make informed decisions on pricing and delivery timelines to maximize your hiring potential."
    },
    {
      icon: <Zap className="w-6 h-6 text-emerald-400" />,
      title: "Instant AI Predictions",
      description: "Get real-time feedback on your gig proposals before you hit send and lock in your rates."
    },
    {
      icon: <Target className="w-6 h-6 text-violet-400" />,
      title: "Competitive Edge",
      description: "Understand exactly how your tech stack and portfolio size stack up against industry standards."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-sky-400" />,
      title: "Maximize Earnings",
      description: "Find the perfect sweet spot for your hourly rate without scaring away potential clients."
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-900/30 border-y border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Powered by Modern Tech</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">The Freelance Gig Forecaster is built using a robust, scalable stack designed for AI applications.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-6 border border-slate-700">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-200 mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
