import React from 'react';

export default function GroceryGenerator() {
    return (
        <div className="glass-card rounded-2xl p-lg flex flex-col h-full bg-gradient-to-br from-surface-container to-primary-fixed/5 border border-white/10 custom-scrollbar overflow-y-auto">
            
            {/* Header */}
            <div className="flex justify-between items-center mb-5 sticky top-0 bg-background/80 backdrop-blur-md pb-2 z-10 border-b border-white/5">
                <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined">shopping_cart</span>
                    <h3 className="font-bold text-label-sm tracking-widest uppercase">AI Grocery Generator</h3>
                </div>
                <div className="text-right">
                    <span className="text-[10px] text-on-surface-variant uppercase tracking-widest block">Est. Cost</span>
                    <span className="text-lg font-mono font-bold text-white leading-none">₹2,450</span>
                </div>
            </div>
            
            {/* AI Grocery Insight Banner */}
            <div className="bg-primary-fixed/10 border border-primary-fixed/20 rounded-xl p-3 mb-5">
                <p className="text-xs text-primary-fixed leading-relaxed flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">psychology</span>
                    <span>Optimized to improve <b>Omega-3</b> levels, increase <b>potassium</b> intake, and support lower-body recovery.</span>
                </p>
            </div>

            {/* Shopping Summary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
                <StatCard label="Total Items" value="18" icon="list_alt" />
                <StatCard label="Days Covered" value="7" icon="calendar_today" />
                <StatCard label="Recovery Impact" value="+12%" icon="trending_up" highlight />
                <StatCard label="Protein Support" value="92%" icon="fitness_center" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg mb-6">
                {/* NUTRITION COVERAGE VISUALIZATION */}
                <div className="bg-black/20 border border-white/5 rounded-xl p-4">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant mb-4">Nutrition Coverage</h4>
                    <div className="space-y-3">
                        <ProgressBar label="Protein Coverage" percent={92} color="bg-primary-fixed" />
                        <ProgressBar label="Micronutrient Coverage" percent={88} color="bg-primary-fixed" />
                        <ProgressBar label="Recovery Score" percent={94} color="bg-secondary-fixed" />
                        <ProgressBar label="Hydration Support" percent={90} color="bg-secondary-fixed" />
                    </div>
                </div>

                {/* AI NUTRITION INSIGHTS */}
                <div className="bg-black/20 border border-white/5 rounded-xl p-4">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant mb-4">Projected Outcomes</h4>
                    <ul className="space-y-3 text-xs text-on-surface">
                        <li className="flex gap-2"><span className="text-primary-fixed font-bold">↑</span> Omega-3 intake projected to improve by 34%.</li>
                        <li className="flex gap-2"><span className="text-primary-fixed font-bold">↓</span> Potassium deficiency risk reduced by 22%.</li>
                        <li className="flex gap-2"><span className="text-primary-fixed font-bold">↑</span> Recovery nutrition score expected to increase by 12%.</li>
                        <li className="flex gap-2"><span className="text-secondary-fixed font-bold">↑</span> Estimated sleep quality improvement: +8%.</li>
                    </ul>
                </div>
            </div>

            {/* COST BREAKDOWN */}
            <div className="mb-6">
                <h4 className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant mb-3">Weekly Budget Breakdown</h4>
                <div className="flex w-full h-3 rounded-full overflow-hidden mb-2 border border-white/10">
                    <div className="bg-primary-fixed" style={{ width: '51%' }}></div>
                    <div className="bg-secondary-fixed" style={{ width: '22%' }}></div>
                    <div className="bg-white/60" style={{ width: '12%' }}></div>
                    <div className="bg-error" style={{ width: '15%' }}></div>
                </div>
                <div className="grid grid-cols-4 gap-1 text-center">
                    <div className="flex flex-col"><span className="text-[9px] text-on-surface-variant uppercase font-bold">Proteins</span><span className="text-xs font-mono font-bold text-primary-fixed">₹1,250</span></div>
                    <div className="flex flex-col"><span className="text-[9px] text-on-surface-variant uppercase font-bold">Veg</span><span className="text-xs font-mono font-bold text-secondary-fixed">₹550</span></div>
                    <div className="flex flex-col"><span className="text-[9px] text-on-surface-variant uppercase font-bold">Fruits</span><span className="text-xs font-mono font-bold text-white/60">₹300</span></div>
                    <div className="flex flex-col"><span className="text-[9px] text-on-surface-variant uppercase font-bold">Fats</span><span className="text-xs font-mono font-bold text-error">₹350</span></div>
                </div>
            </div>

            {/* GROCERY CATEGORY CARDS */}
            <div className="grid grid-cols-2 gap-3 mb-6">
                <CategoryCard title="Proteins" items={["Chicken Breast", "Eggs", "Greek Yogurt", "Salmon"]} icon="egg" />
                <CategoryCard title="Vegetables" items={["Spinach", "Broccoli", "Sweet Potato"]} icon="eco" />
                <CategoryCard title="Fruits" items={["Bananas", "Blueberries"]} icon="nutrition" />
                <CategoryCard title="Healthy Fats" items={["Avocado", "Chia Seeds"]} icon="opacity" />
            </div>
            
            <button className="w-full mt-auto py-3 bg-primary-fixed text-on-primary-fixed rounded-xl text-xs font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(204,255,0,0.2)]">
                <span className="material-symbols-outlined text-[18px]">receipt_long</span>
                Generate Weekly List
            </button>
        </div>
    );
}

function StatCard({ label, value, icon, highlight = false }: { label: string, value: string, icon: string, highlight?: boolean }) {
    return (
        <div className={`p-2 rounded-lg border flex flex-col items-center text-center justify-center gap-1 ${highlight ? 'bg-primary-fixed/10 border-primary-fixed/30' : 'bg-white/5 border-white/5'}`}>
            <span className={`material-symbols-outlined text-[14px] ${highlight ? 'text-primary-fixed' : 'text-on-surface-variant'}`}>{icon}</span>
            <span className={`text-sm font-bold ${highlight ? 'text-primary-fixed' : 'text-white'}`}>{value}</span>
            <span className="text-[9px] uppercase tracking-widest text-on-surface-variant">{label}</span>
        </div>
    );
}

function ProgressBar({ label, percent, color }: { label: string, percent: number, color: string }) {
    return (
        <div>
            <div className="flex justify-between text-[10px] mb-1">
                <span className="text-on-surface-variant uppercase font-bold">{label}</span>
                <span className="text-white font-bold">{percent}%</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full ${color} rounded-full`} style={{ width: `${percent}%` }}></div>
            </div>
        </div>
    );
}

function CategoryCard({ title, items, icon }: { title: string, items: string[], icon: string }) {
    return (
        <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col">
            <div className="flex items-center gap-1.5 mb-2 pb-2 border-b border-white/10">
                <span className="material-symbols-outlined text-[14px] text-on-surface-variant">{icon}</span>
                <h4 className="text-[10px] font-bold text-white uppercase tracking-widest">{title}</h4>
            </div>
            <ul className="space-y-1">
                {items.map(item => (
                    <li key={item} className="text-xs text-on-surface-variant flex items-center gap-1.5">
                        <span className="w-1 h-1 bg-primary-fixed rounded-full"></span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}

function CoverageStat({ label, value }: { label: string, value: string }) {
    return (
        <div className="bg-white/5 border border-white/5 rounded-lg p-2 flex justify-between items-center">
            <span className="text-[10px] uppercase font-bold tracking-wider text-on-surface-variant">{label}</span>
            <span className="text-xs font-bold text-primary-fixed">{value}</span>
        </div>
    );
}

function GroceryCategory({ title, items }: { title: string, items: string[] }) {
    return (
        <div className="mb-4 last:mb-0">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-2 border-b border-white/10 pb-1">{title}</h4>
            <ul className="space-y-1">
                {items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-on-surface-variant before:content-[''] before:w-1 before:h-1 before:bg-primary-fixed before:rounded-full">
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}
