import React from 'react';

export default function MealRecommendation() {
    return (
        <div className="glass-card rounded-2xl overflow-hidden flex flex-col h-full group cursor-pointer border border-transparent hover:border-primary-fixed/30 transition-all">
            <div className="h-40 w-full relative overflow-hidden">
                <img 
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80" 
                    alt="Chicken Rice Bowl" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute top-3 left-3 bg-primary-fixed text-on-primary-fixed px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                    Recommended Meal
                </div>
            </div>
            
            <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-white">Chicken Rice Bowl</h3>
                    <div className="text-right">
                        <span className="block text-primary-fixed font-mono-data text-mono-data leading-none">620 kcal</span>
                        <span className="text-[10px] text-on-surface-variant uppercase">48g Protein</span>
                    </div>
                </div>
                
                <p className="text-xs text-on-surface-variant mt-2 mb-4 leading-relaxed flex-1">
                    <span className="text-white font-medium">Reason: </span>
                    Helps reach daily protein target while maintaining your current calorie deficit.
                </p>
                
                <button className="w-full py-2 border border-white/10 hover:border-primary-fixed rounded-lg text-xs font-bold uppercase tracking-widest text-on-surface hover:text-primary-fixed transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm">restaurant</span>
                    Log Meal
                </button>
            </div>
        </div>
    );
}
