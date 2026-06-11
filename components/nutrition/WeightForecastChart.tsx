import React from 'react';

export default function WeightForecastChart() {
    return (
        <div className="glass-card rounded-2xl p-lg flex flex-col h-full hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all group">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="font-bold text-lg text-white">Weight Projection</h3>
                    <p className="text-xs text-on-surface-variant">AI-powered forecast based on current macro adherence</p>
                </div>
                <span className="material-symbols-outlined text-primary-fixed opacity-60">trending_down</span>
            </div>
            
            <div className="grid grid-cols-4 gap-2 mb-6">
                <ForecastStat label="Current" value="82.4kg" />
                <ForecastStat label="7 Days" value="82.0kg" />
                <ForecastStat label="30 Days" value="80.8kg" />
                <ForecastStat label="90 Days" value="78.5kg" highlight />
            </div>

            <div className="relative flex-1 min-h-[120px] w-full mt-auto flex items-end">
                {/* Abstract Line Chart */}
                <svg className="w-full h-full preserve-3d overflow-visible" viewBox="0 0 100 40">
                    <defs>
                        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#CCFF00" />
                        </linearGradient>
                        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="#CCFF00" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <path 
                        d="M0,5 Q25,5 50,15 T100,35" 
                        fill="none" 
                        stroke="url(#lineGrad)" 
                        strokeWidth="2" 
                        className="drop-shadow-[0_0_5px_rgba(204,255,0,0.5)]"
                    />
                    <path 
                        d="M0,5 Q25,5 50,15 T100,35 L100,40 L0,40 Z" 
                        fill="url(#areaGrad)" 
                    />
                    
                    {/* Points */}
                    <circle cx="0" cy="5" r="1.5" fill="#ffffff" />
                    <circle cx="25" cy="8" r="1.5" fill="#ffffff" />
                    <circle cx="50" cy="15" r="1.5" fill="#ffffff" />
                    <circle cx="100" cy="35" r="2" fill="#CCFF00" className="animate-pulse" />
                </svg>
            </div>
        </div>
    );
}

function ForecastStat({ label, value, highlight = false }: { label: string, value: string, highlight?: boolean }) {
    return (
        <div className={`flex flex-col items-center p-2 rounded-lg border ${highlight ? 'border-primary-fixed bg-primary-fixed/10' : 'border-white/5 bg-white/5'}`}>
            <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider mb-1">{label}</span>
            <span className={`text-sm font-bold ${highlight ? 'text-primary-fixed' : 'text-white'}`}>{value}</span>
        </div>
    );
}
