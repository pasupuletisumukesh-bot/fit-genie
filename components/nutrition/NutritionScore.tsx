import React from 'react';

export default function NutritionScore() {
    return (
        <div className="glass-card rounded-2xl p-lg flex flex-col justify-between h-full relative overflow-hidden group">
            {/* Background glow effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed/10 rounded-full blur-3xl group-hover:bg-primary-fixed/20 transition-all duration-700"></div>
            
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 text-primary-fixed">
                    <span className="material-symbols-outlined text-sm">health_metrics</span>
                    <h3 className="font-bold text-label-sm tracking-widest uppercase">Nutrition Score</h3>
                </div>
                
                <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-[56px] font-display-lg leading-none text-primary">94</span>
                    <span className="text-xl font-body-lg text-on-surface-variant font-medium">/ 100</span>
                </div>
                
                <div className="space-y-3">
                    <ScoreRow label="Protein Adherence" value="Optimal" color="bg-primary-fixed" />
                    <ScoreRow label="Calorie Adherence" value="On Track" color="bg-primary-fixed" />
                    <ScoreRow label="Hydration" value="Action Needed" color="bg-secondary-fixed" warning />
                    <ScoreRow label="Micronutrient Balance" value="Good" color="bg-white/60" />
                </div>
            </div>
        </div>
    );
}

function ScoreRow({ label, value, color, warning = false }: { label: string, value: string, color: string, warning?: boolean }) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${color} ${warning ? 'animate-pulse' : ''}`}></span>
                <span className="text-sm font-medium text-on-surface-variant">{label}</span>
            </div>
            <span className={`text-sm font-bold ${warning ? 'text-secondary-fixed' : 'text-on-surface'}`}>{value}</span>
        </div>
    );
}
