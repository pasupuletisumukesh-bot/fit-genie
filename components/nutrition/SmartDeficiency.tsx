import React from 'react';

export default function SmartDeficiency() {
    return (
        <div className="glass-card rounded-2xl p-lg flex flex-col h-full border border-error/20 bg-error/5 relative overflow-hidden custom-scrollbar overflow-y-auto">
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-error/20 rounded-full blur-[40px] pointer-events-none"></div>
            
            <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="flex items-center gap-2 text-error">
                    <span className="material-symbols-outlined">warning</span>
                    <h3 className="font-bold text-label-sm tracking-widest uppercase">Potential Deficiencies</h3>
                </div>
                <span className="text-[10px] text-error font-bold uppercase px-2 py-0.5 bg-error/20 rounded">Analysis Active</span>
            </div>
            
            {/* Detailed Nutrient Breakdown */}
            <div className="space-y-4 mb-5 relative z-10">
                <NutrientRow 
                    name="Potassium" 
                    current="68%" 
                    risk="Moderate Risk" 
                    trend="↑ +4% this week" 
                    trendUp={true} 
                    progress={68} 
                    color="text-secondary-fixed" 
                    bg="bg-secondary-fixed" 
                    impact="Muscle Cramps"
                />
                <NutrientRow 
                    name="Magnesium" 
                    current="72%" 
                    risk="Low Risk" 
                    trend="↑ +8% this week" 
                    trendUp={true} 
                    progress={72} 
                    color="text-primary-fixed" 
                    bg="bg-primary-fixed" 
                    impact="Sleep Quality"
                />
                <NutrientRow 
                    name="Omega-3" 
                    current="41%" 
                    risk="High Risk" 
                    trend="↓ -12% this week" 
                    trendUp={false} 
                    progress={41} 
                    color="text-error" 
                    bg="bg-error" 
                    impact="Joint Recovery"
                />
            </div>
            
            {/* AI Insight */}
            <div className="bg-black/40 border border-white/5 rounded-xl p-3 mb-5 relative z-10">
                <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="material-symbols-outlined text-[14px] text-primary-fixed">psychology</span>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-primary-fixed">AI Insight</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                    Your <span className="text-white font-medium">Omega-3</span> intake has been below target for <span className="text-white">6 consecutive days</span>. Increasing fatty fish intake could dramatically improve your recovery quality.
                </p>
            </div>
            
            <div className="mt-auto relative z-10">
                <h4 className="text-[10px] text-on-surface-variant uppercase tracking-widest mb-3 font-bold">Recommended Correction Protocols</h4>
                <div className="flex flex-wrap gap-2">
                    <FoodTag name="Salmon" icon="🐟" targets={["Omega-3", "Protein"]} />
                    <FoodTag name="Spinach" icon="🥬" targets={["Potassium", "Magnesium"]} />
                    <FoodTag name="Sardines" icon="🐟" targets={["Omega-3"]} />
                    <FoodTag name="Bananas" icon="🍌" targets={["Potassium"]} />
                    <FoodTag name="Avocado" icon="🥑" targets={["Potassium", "Fats"]} />
                    <FoodTag name="Chia Seeds" icon="🌱" targets={["Omega-3", "Magnesium"]} />
                    <FoodTag name="Greek Yogurt" icon="🥛" targets={["Magnesium", "Protein"]} />
                    <FoodTag name="Sweet Potato" icon="🍠" targets={["Potassium"]} />
                </div>
            </div>
        </div>
    );
}

function NutrientRow({ name, current, risk, trend, trendUp, progress, color, bg, impact }: { name: string, current: string, risk: string, trend: string, trendUp: boolean, progress: number, color: string, bg: string, impact: string }) {
    return (
        <div className="bg-white/5 rounded-xl p-3 border border-white/5">
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h4 className={`text-sm font-bold ${color}`}>{name}</h4>
                    <div className="flex gap-2 mt-0.5">
                        <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">{current} of target</span>
                        <span className="text-[10px] text-white/40">•</span>
                        <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">Impact: {impact}</span>
                    </div>
                </div>
                <div className="text-right">
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${color}`}>{risk}</span>
                    <p className={`text-[10px] mt-0.5 ${trendUp ? 'text-primary-fixed' : 'text-error'}`}>{trend}</p>
                </div>
            </div>
            <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                <div className={`h-full ${bg} rounded-full`} style={{ width: `${progress}%` }}></div>
            </div>
        </div>
    );
}

function FoodTag({ name, icon, targets }: { name: string, icon: string, targets: string[] }) {
    return (
        <div className="flex flex-col gap-1 px-3 py-2 bg-black/20 border border-white/10 rounded-lg hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer w-[calc(50%-0.25rem)]">
            <div className="flex items-center gap-1.5">
                <span>{icon}</span>
                <span className="text-xs text-white font-bold">{name}</span>
            </div>
            <div className="flex flex-wrap gap-1">
                {targets.map(t => (
                    <span key={t} className="text-[8px] uppercase tracking-widest text-on-surface-variant bg-white/5 px-1 rounded">{t}</span>
                ))}
            </div>
        </div>
    );
}
