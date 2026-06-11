import React from 'react';

export default function MealTiming() {
    return (
        <div className="glass-card rounded-2xl p-lg flex flex-col h-full border border-white/5">
            <div className="flex items-center gap-2 mb-6 text-white">
                <span className="material-symbols-outlined">schedule</span>
                <h3 className="font-bold text-label-sm tracking-widest uppercase text-on-surface">Meal Timing Assistant</h3>
            </div>
            
            <div className="space-y-4 flex-1">
                <TimingCard 
                    title="Pre Workout Meal" 
                    time="90 Minutes Before Training" 
                    macros={{ c: "60g", p: "30g" }} 
                    icon="timer" 
                />
                
                <div className="w-px h-6 bg-white/10 mx-auto"></div>
                
                <TimingCard 
                    title="Post Workout Meal" 
                    time="Within 60 Minutes" 
                    macros={{ p: "40g", c: "70g" }} 
                    icon="timer" 
                    highlight 
                />
            </div>
        </div>
    );
}

function TimingCard({ title, time, macros, icon, highlight = false }: { title: string, time: string, macros: Record<string, string>, icon: string, highlight?: boolean }) {
    return (
        <div className={`p-4 rounded-xl border ${highlight ? 'border-primary-fixed/50 bg-primary-fixed/5' : 'border-white/10 bg-white/5'}`}>
            <div className="flex items-center justify-between mb-2">
                <h4 className={`font-bold text-sm ${highlight ? 'text-primary-fixed' : 'text-white'}`}>{title}</h4>
                <span className={`material-symbols-outlined text-[16px] ${highlight ? 'text-primary-fixed animate-pulse' : 'text-on-surface-variant'}`}>{icon}</span>
            </div>
            <p className="text-xs text-on-surface-variant mb-3">{time}</p>
            
            <div className="flex gap-2">
                {Object.entries(macros).map(([key, val]) => (
                    <div key={key} className="px-2 py-1 bg-black/40 rounded flex items-center gap-1">
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase">{key}</span>
                        <span className="text-xs font-mono font-bold text-white">{val}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
