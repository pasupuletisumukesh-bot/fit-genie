import React from 'react';

export default function MacroRings() {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-md w-full">
            <RingCard title="Protein" current="142g" target="180g" percentage={79} color="#CCFF00" icon="egg" />
            <RingCard title="Carbs" current="210g" target="250g" percentage={84} color="#CCFF00" icon="bakery_dining" />
            <RingCard title="Fat" current="52g" target="70g" percentage={74} color="#CCFF00" icon="opacity" />
            <RingCard title="Water" current="2.4L" target="3.5L" percentage={68} color="#99CCFF" icon="water_drop" />
        </div>
    );
}

function RingCard({ title, current, target, percentage, color, icon }: { title: string, current: string, target: string, percentage: number, color: string, icon: string }) {
    const radius = 38;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="glass-card rounded-2xl p-4 flex flex-col items-center justify-center relative group hover:bg-white/5 transition-all">
            <div className="absolute top-3 left-3 flex items-center gap-1.5 opacity-60">
                <span className="material-symbols-outlined text-[14px]" style={{ color }}>{icon}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{title}</span>
            </div>
            
            <div className="relative w-28 h-28 mt-4 flex items-center justify-center">
                {/* Background Ring */}
                <svg className="w-full h-full -rotate-90">
                    <circle 
                        cx="56" cy="56" r={radius} 
                        fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" 
                    />
                    {/* Foreground Animated Ring */}
                    <circle 
                        cx="56" cy="56" r={radius} 
                        fill="none" stroke={color} strokeWidth="6" 
                        strokeLinecap="round"
                        style={{
                            strokeDasharray: circumference,
                            strokeDashoffset: strokeDashoffset,
                            transition: 'stroke-dashoffset 1.5s ease-out'
                        }}
                    />
                </svg>
                
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-bold text-white">{percentage}%</span>
                </div>
            </div>
            
            <div className="mt-3 text-center">
                <span className="text-sm font-bold text-on-surface">{current}</span>
                <span className="text-xs text-on-surface-variant"> / {target}</span>
            </div>
        </div>
    );
}
