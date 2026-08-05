import React, { useState } from 'react';
import { Loader2, Zap, AlertCircle, CheckCircle2, Activity } from 'lucide-react';

export default function ForecasterTool() {
  const [formData, setFormData] = useState({
    hourly_rate: '',
    delivery_days: '',
    portfolio_items: '',
    tech_stack: 'React',
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const techStackOptions = ['MERN', 'Next.js', 'React', 'Python', 'Full-Stack', 'UI/UX'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'tech_stack' ? value : (value === '' ? '' : Number(value))
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Use Vite's environment variable or fallback to the live Render backend URL
      const API_URL = import.meta.env.VITE_API_URL || "https://freelance-gig-forecaster.onrender.com";
      
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch prediction from the server.');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'An error occurred while connecting to the AI.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="forecaster" className="py-24 relative scroll-mt-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The <span className="text-indigo-400">Forecaster</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Enter your gig parameters below and let our machine learning model predict your hiring probability.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Panel */}
          <div className="glass-panel p-8 rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Hourly Rate ($/hr)</label>
                <input 
                  type="number" 
                  name="hourly_rate"
                  min="5"
                  max="500"
                  value={formData.hourly_rate} 
                  onChange={handleInputChange}
                  placeholder="e.g. 50"
                  className="glass-input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Delivery Time (Days)</label>
                <input 
                  type="number" 
                  name="delivery_days"
                  min="1"
                  max="365"
                  value={formData.delivery_days} 
                  onChange={handleInputChange}
                  placeholder="e.g. 7"
                  className="glass-input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Portfolio Items</label>
                <input 
                  type="number" 
                  name="portfolio_items"
                  min="0"
                  max="100"
                  value={formData.portfolio_items} 
                  onChange={handleInputChange}
                  placeholder="e.g. 10"
                  className="glass-input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Primary Tech Stack</label>
                <select 
                  name="tech_stack"
                  value={formData.tech_stack}
                  onChange={handleInputChange}
                  className="glass-input w-full appearance-none"
                  required
                >
                  {techStackOptions.map(tech => (
                    <option key={tech} value={tech} className="bg-slate-900 text-white">{tech}</option>
                  ))}
                </select>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full relative flex items-center justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                    Analyzing Data...
                  </>
                ) : (
                  <>
                    <Zap className="-ml-1 mr-2 h-5 w-5 text-yellow-400" />
                    Predict Success
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results Panel */}
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-center items-center relative overflow-hidden min-h-[400px]">
            {/* Background glowing effect for results */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]" />

            {!result && !error && !loading && (
              <div className="text-center z-10 opacity-60">
                <div className="w-20 h-20 mx-auto border-2 border-dashed border-slate-600 rounded-full flex items-center justify-center mb-4">
                  <Activity className="w-8 h-8 text-slate-500" />
                </div>
                <p className="text-slate-400">Submit the parameters to see your forecast</p>
              </div>
            )}

            {error && (
              <div className="z-10 text-center flex flex-col items-center">
                <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
                <h3 className="text-xl font-bold text-slate-200 mb-2">Connection Error</h3>
                <p className="text-sm text-slate-400 max-w-sm">{error}</p>
              </div>
            )}

            {result && !loading && (
              <div className="z-10 w-full animate-in fade-in zoom-in duration-500">
                <div className="text-center mb-8">
                  {result.hired === 1 ? (
                    <div className="inline-flex items-center justify-center space-x-2 bg-emerald-500/20 text-emerald-400 px-6 py-2 rounded-full border border-emerald-500/30 mb-6">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="font-bold">High Probability of Getting Hired</span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center justify-center space-x-2 bg-red-500/20 text-red-400 px-6 py-2 rounded-full border border-red-500/30 mb-6">
                      <AlertCircle className="w-5 h-5" />
                      <span className="font-bold">Low Probability of Getting Hired</span>
                    </div>
                  )}
                  
                  <div className="text-6xl font-extrabold tracking-tight text-white mb-2">
                    {result.confidence ? (result.confidence * 100).toFixed(2) : (result.hired === 1 ? '85.00' : '15.00')}%
                  </div>
                  <div className="text-sm text-slate-400 uppercase tracking-widest font-semibold">Confidence Score</div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-300">Model Certainty</span>
                      <span className="text-indigo-400 font-medium">
                        {result.confidence ? (result.confidence * 100).toFixed(2) : (result.hired === 1 ? '85.00' : '15.00')}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-2.5 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${result.confidence ? (result.confidence * 100) : (result.hired === 1 ? 85 : 15)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
