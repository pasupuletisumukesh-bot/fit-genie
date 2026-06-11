import React from 'react';

export default function AIInsightsPanel() {
    return (
        <div className="glass-card rounded-2xl p-lg flex flex-col h-full">
            <div className="flex items-center gap-2 mb-md text-primary-fixed">
                <span className="material-symbols-outlined">smart_toy</span>
                <h3 className="font-bold text-label-sm tracking-widest uppercase">AI Nutrition Insights</h3>
            </div>
            
            <div className="space-y-3 flex-1">
                <InsightItem 
                    title="Increase protein intake by 20g" 
                    desc="To maximize recovery based on yesterday's high-intensity leg session." 
                    color="border-primary-fixed text-primary-fixed" 
                />
                <InsightItem 
                    title="Hydration is below target" 
                    desc="You are 1.1L behind your daily goal. Drink water soon." 
                    color="border-secondary-fixed text-secondary-fixed" 
                />
                <InsightItem 
                    title="Potassium intake appears low" 
                    desc="Consider adding bananas or spinach to your next meal." 
                    color="border-error text-error" 
                />
                <InsightItem 
                    title="Post-workout nutrition window" 
                    desc="Detected training 45 mins ago. Perfect time for protein." 
                    color="border-white/40 text-white/80" 
                />
            </div>
            
            <button className="w-full mt-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold uppercase tracking-widest text-on-surface transition-all">
                View Full Analysis
            </button>
        </div>
    );
}

function InsightItem({ title, desc, color }: { title: string, desc: string, color: string }) {
    return (
        <div className={`bg-white/5 border-l-2 ${color} p-3 rounded-r-lg cursor-pointer hover:bg-white/10 transition-colors group flex justify-between items-center`}>
            <div>
                <p className="text-sm font-medium text-white">{title}</p>
                <p className="text-xs text-on-surface-variant mt-1">{desc}</p>
            </div>
            <span className={`material-symbols-outlined text-xs opacity-0 group-hover:opacity-100 transition-opacity ${color.split(' ')[1]}`}>
                arrow_forward
            </span>
        </div>
    );
}
