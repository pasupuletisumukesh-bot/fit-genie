import Link from 'next/link';

export default function AdvancedAnalyticsPage() {
    return (
        <>
<header className="sticky top-0 w-full h-20 z-30 bg-surface/30 backdrop-blur-xl border-b border-white/10 flex justify-between items-center px-margin-mobile md:px-margin-desktop">
<div className="flex items-center gap-md flex-grow">
<div className="relative w-full max-w-md hidden sm:block">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">search</span>
<input className="w-full bg-surface-container-low border-none rounded-xl pl-12 pr-4 py-2 text-sm text-on-surface focus:ring-1 focus:ring-accent transition-all" placeholder="Search analytics, logs, or metrics..." type="text" />
</div>
<div className="md:hidden flex items-center gap-sm">
<div className="w-8 h-8 bg-accent rounded flex items-center justify-center">
<span className="material-symbols-outlined text-on-primary text-sm font-bold">bolt</span>
</div>
<span className="font-headline-md text-primary font-bold">FG</span>
</div>
</div>
<div className="flex items-center gap-lg">
<div className="flex items-center gap-sm">
<button className="w-10 h-10 rounded-full glass-card flex items-center justify-center relative hover:text-accent transition-colors">
<span className="material-symbols-outlined">notifications</span>
<span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-surface"></span>
</button>
<button className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:text-accent transition-colors">
<span className="material-symbols-outlined">settings</span>
</button>
</div>
<div className="h-8 w-[1px] bg-white/10"></div>
<div className="flex items-center gap-md">
<div className="text-right hidden sm:block">
<p className="text-sm font-bold text-primary leading-none">Alex Rivera</p>
<p className="text-[10px] text-accent font-bold uppercase tracking-tighter">Pro Elite Member</p>
</div>
<img alt="User profile avatar" className="w-10 h-10 rounded-full border-2 border-accent/20 object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLtAIMMHsFnPE2Fn7nkMZ_8ECcayMqbTX2bf1ptPZheGBKIFiQVRBSKULNGMiNaiHQRdA2GIf25WlLOLEolUf5sc--DPeaWIp0-s0cJmYTw8Wy8z5TWCPI4-vOu5b_UxNF1gTdmOsViAzVSuq5W--ly3VtBl0eYt5VZy0M2K85aXoVE0c5_rmphJ1wJsjNAyh5HQcb9ZSeJqu0LW38LeJx7VIvJgg3edtelATKpLnmAYbxI4plG9hMLzp-o" />
</div>
</div>
</header>

<main className="pb-12 min-h-screen">
<div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-lg">

<div className="flex flex-col md:flex-row md:items-end justify-between mb-xl gap-lg">
<div>
<p className="text-accent font-bold text-sm tracking-widest uppercase mb-1">Intelligence Hub</p>
<h2 className="font-display-lg text-display-lg text-primary leading-tight">Advanced Analytics</h2>
</div>
<div className="flex gap-2">
<button className="px-4 py-2 rounded-lg glass-card text-xs font-bold text-on-surface-variant hover:text-primary border-white/5 transition-all active:scale-95 hover:bg-accent/10">7D</button>
<button className="px-4 py-2 rounded-lg glass-card text-xs font-bold text-on-surface border-accent/40 bg-accent/5 transition-all active:scale-95 hover:bg-accent/10">30D</button>
<button className="px-4 py-2 rounded-lg glass-card text-xs font-bold text-on-surface-variant hover:text-primary border-white/5 transition-all active:scale-95 hover:bg-accent/10">90D</button>
<button className="px-4 py-2 rounded-lg glass-card text-xs font-bold text-on-surface-variant hover:text-primary border-white/5 flex items-center gap-1 transition-all active:scale-95 hover:bg-accent/10">
<span className="material-symbols-outlined text-sm">calendar_month</span>
                        Custom
                    </button>
</div>
</div>

<section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg mb-2xl">
<div className="glass-card p-lg relative overflow-hidden group hover:translate-y-[-4px] animate-slide-up hover-tactile" style={{"animationDelay":"0.1s"} as React.CSSProperties}>
<div className="absolute -right-4 -bottom-4 opacity-10 group-hover:opacity-20 transition-opacity">
<span className="material-symbols-outlined text-[80px] text-accent">fitness_center</span>
</div>
<p className="text-on-surface-variant text-sm mb-1">Total Workouts</p>
<h3 className="font-display-lg text-display-lg-mobile text-primary font-black mb-1">42</h3>
<div className="flex items-center gap-1 text-accent text-xs font-bold">
<span className="material-symbols-outlined text-sm">trending_up</span>
                        +12% vs last month
                    </div>
</div>
<div className="glass-card p-lg relative overflow-hidden group hover:translate-y-[-4px] animate-slide-up hover-tactile" style={{"animationDelay":"0.2s"} as React.CSSProperties}>
<div className="absolute -right-4 -bottom-4 opacity-10 group-hover:opacity-20 transition-opacity">
<span className="material-symbols-outlined text-[80px] text-accent">timer</span>
</div>
<p className="text-on-surface-variant text-sm mb-1">Active Hours</p>
<h3 className="font-display-lg text-display-lg-mobile text-primary font-black mb-1">58.4</h3>
<div className="flex items-center gap-1 text-accent text-xs font-bold">
<span className="material-symbols-outlined text-sm">trending_up</span>
                        +5h increase
                    </div>
</div>
<div className="glass-card p-lg relative overflow-hidden group hover:translate-y-[-4px] animate-slide-up hover-tactile" style={{"animationDelay":"0.3s"} as React.CSSProperties}>
<div className="absolute -right-4 -bottom-4 opacity-10 group-hover:opacity-20 transition-opacity">
<span className="material-symbols-outlined text-[80px] text-accent">local_fire_department</span>
</div>
<p className="text-on-surface-variant text-sm mb-1">Calories Burned</p>
<h3 className="font-display-lg text-display-lg-mobile text-primary font-black mb-1">24.2k</h3>
<div className="flex items-center gap-1 text-error text-xs font-bold">
<span className="material-symbols-outlined text-sm">trending_down</span>
                        -2% vs last month
                    </div>
</div>
<div className="glass-card p-lg border-accent/20 primary-glow relative overflow-hidden group hover:translate-y-[-4px] animate-slide-up hover-tactile cursor-pointer"  style={{"animationDelay":"0.4s"} as React.CSSProperties}>
<div className="absolute -right-4 -bottom-4 opacity-10 group-hover:opacity-20 transition-opacity">
<span className="material-symbols-outlined text-[80px] text-accent">ecg_heart</span>
</div>
<p className="text-on-surface-variant text-sm mb-1">Recovery Score</p>
<h3 className="font-display-lg text-display-lg-mobile text-accent font-black mb-1">88%</h3>
<div className="flex items-center gap-1 text-accent text-xs font-bold">
<span className="material-symbols-outlined text-sm">check_circle</span>
                        Optimal State
                    </div>
</div>
</section>

<section className="grid grid-cols-12 gap-lg mb-2xl">

<div className="col-span-12 lg:col-span-8 glass-card p-lg flex flex-col animate-slide-up hover-tactile" >
<div className="flex justify-between items-center mb-lg">
<div>
<h4 className="font-headline-md text-headline-md text-primary font-bold">Strength Gains</h4>
<p className="text-sm text-on-surface-variant">Max Lift Trends for Squat, Deadlift, &amp; Bench</p>
</div>
<div className="flex items-center gap-4">
<div className="flex items-center gap-2">
<span className="w-3 h-3 rounded-full bg-accent"></span>
<span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Composite Max</span>
</div>
</div>
</div>
<div className="flex-grow h-[300px] relative mt-4">

<div className="absolute inset-0 flex items-end justify-between px-2">
<div className="w-[12%] bg-accent/5 h-[40%] rounded-t-lg border-t border-accent/30 relative animate-grow"></div>
<div className="w-[12%] bg-accent/10 h-[55%] rounded-t-lg border-t border-accent/40 relative animate-grow"></div>
<div className="w-[12%] bg-accent/15 h-[50%] rounded-t-lg border-t border-accent/50 relative animate-grow"></div>
<div className="w-[12%] bg-accent/20 h-[65%] rounded-t-lg border-t border-accent/60 relative animate-grow"></div>
<div className="w-[12%] bg-accent/25 h-[80%] rounded-t-lg border-t border-accent/80 relative animate-grow"></div>
<div className="w-[12%] bg-accent/30 h-[75%] rounded-t-lg border-t border-accent relative animate-grow"></div>
<div className="w-[12%] bg-accent/40 h-[90%] rounded-t-lg border-t-2 border-accent relative animate-grow">
<div className="absolute -top-10 left-1/2 -translate-x-1/2 glass-card px-2 py-1 text-[10px] font-bold text-accent whitespace-nowrap">+14% peak</div>
</div>
</div>
<svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
<path className="chart-line-shadow animate-shimmer" d="M0 250 Q 150 200, 300 180 T 600 100 T 900 50" fill="none" stroke="#ccff00" strokeWidth="3" />
</svg>
</div>
<div className="mt-lg pt-lg border-t border-white/5 grid grid-cols-3 gap-md">
<div className="text-center">
<p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Squat</p>
<p className="text-lg font-bold text-primary">315 lbs</p>
</div>
<div className="text-center border-x border-white/5">
<p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Deadlift</p>
<p className="text-lg font-bold text-primary">405 lbs</p>
</div>
<div className="text-center">
<p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Bench</p>
<p className="text-lg font-bold text-primary">225 lbs</p>
</div>
</div>
</div>

<div className="col-span-12 lg:col-span-4 flex flex-col gap-lg">

<div className="glass-card p-lg bg-gradient-to-br from-surface-container-low to-surface-container-lowest flex items-center gap-lg animate-slide-up hover-tactile">
<div className="w-16 h-16 rounded-full border-4 border-accent/20 border-t-accent flex items-center justify-center relative">
<span className="material-symbols-outlined text-accent text-3xl">local_fire_department</span>
</div>
<div>
<h4 className="text-headline-md font-bold text-primary">14 Days</h4>
<p className="text-sm text-on-surface-variant">Current Workout Streak</p>
</div>
</div>

<div className="glass-card p-lg flex-grow relative overflow-hidden">
<div className="absolute inset-0 opacity-5 pointer-events-none">
<img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLv55K4VV8NtmP1WDwUsGuyKYmMXp-MCmGIlmk6aQKFn1L_7vSSoD2ibkyy-1ilRnlUEg9Bo19HZUU9THIG9cEgSSQgVAr-izpnlZviy5fuWsh63XT8IUc0lNuiH-oEdrkF_uZgV7N3aab0cAMyZ_Gwa3pbCZCrzjiXseOgUXAMgCgc-WftX_0wX1Sa4VtqvUocVqrc46-U_LEzOjLEHWk4Kj9PcK6Dx5f8XQErEwNYqNGtwIrpmxYsgNA" />
</div>
<h4 className="font-bold text-primary mb-md">August Performance</h4>
<ul className="space-y-md relative z-10">
<li className="flex justify-between items-center text-sm">
<span className="text-on-surface-variant">Consistency</span>
<span className="text-accent font-bold">Elite (96%)</span>
</li>
<li className="flex justify-between items-center text-sm">
<span className="text-on-surface-variant">Volume Load</span>
<span className="text-primary font-bold">142,500 kg</span>
</li>
<li className="flex justify-between items-center text-sm">
<span className="text-on-surface-variant">New PRs</span>
<span className="text-accent font-bold">7</span>
</li>
</ul>
<button className="w-full mt-lg border border-white/10 py-2 rounded-lg text-xs font-bold hover:bg-white/5 transition-all">Download PDF Report</button>
</div>
</div>
</section>

<div className="grid grid-cols-1 lg:grid-cols-3 gap-lg mb-2xl">

<div className="lg:col-span-1 glass-card p-lg border-accent/30 bg-accent/[0.03] primary-glow animate-slide-up animate-breathe hover-tactile" >
<div className="flex items-center gap-sm mb-lg">
<div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
<span className="material-symbols-outlined text-on-primary text-sm font-bold">psychology</span>
</div>
<h4 className="font-headline-md text-headline-md text-primary font-bold">AI Insights</h4>
</div>
<div className="space-y-lg">
<div className="p-md bg-white/5 rounded-xl border-l-2 border-accent">
<p className="text-sm leading-relaxed text-on-surface italic">
                                "Your squat volume is up 12%, but recovery trends in the last 48h suggest significant CNS fatigue. Recommend a 25% volume deload for your next session."
                            </p>
</div>
<div className="p-md bg-white/5 rounded-xl border-l-2 border-tertiary-container">
<p className="text-sm leading-relaxed text-on-surface">
                                "Hypertrophy signaling is strongest in your posterior chain. Focus on bilateral balance to prevent left-side dominance."
                            </p>
</div>
<div className="flex items-center gap-2 p-1 bg-surface-container-low rounded-full px-4 text-[10px] font-bold text-accent">
<span className="w-2 h-2 rounded-full bg-accent pulse-critical"></span>
                            SYSTEM ANALYZING LATEST BIOMETRICS...
                        </div>
</div>
</div>

<div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-lg">
<div className="glass-card p-lg">
<h4 className="font-bold text-primary mb-md flex justify-between">
                            Weight Evolution
                            <span className="text-xs font-normal text-on-surface-variant">Last 90 Days</span>
</h4>
<div className="h-48 relative flex items-end gap-1">

<div className="flex-grow flex items-end justify-between px-1 h-full">
<div className="w-2 bg-white/10 h-[80%] rounded-full animate-grow"></div>
<div className="w-2 bg-white/10 h-[78%] rounded-full animate-grow"></div>
<div className="w-2 bg-white/10 h-[75%] rounded-full animate-grow"></div>
<div className="w-2 bg-white/20 h-[73%] rounded-full animate-grow"></div>
<div className="w-2 bg-accent h-[70%] rounded-full animate-grow"></div>
<div className="w-2 bg-accent/80 h-[68%] rounded-full animate-grow"></div>
<div className="w-2 bg-accent/60 h-[67%] rounded-full animate-grow"></div>
<div className="w-2 bg-accent/40 h-[66%] rounded-full animate-grow"></div>
</div>
<div className="absolute top-4 right-4 text-right">
<p className="text-2xl font-black text-primary leading-none">184.2</p>
<p className="text-[10px] font-bold text-accent uppercase">-5.8 lbs delta</p>
</div>
</div>
</div>
<div className="glass-card p-lg">
<h4 className="font-bold text-primary mb-md">Body Measurements</h4>
<table className="w-full text-sm">
<tbody className="divide-y divide-white/5">
<tr className="hover:bg-white/5 transition-colors">
<td className="py-3 text-on-surface-variant">Body Fat %</td>
<td className="py-3 text-right font-mono-data text-accent">14.2%</td>
</tr>
<tr className="hover:bg-white/5 transition-colors">
<td className="py-3 text-on-surface-variant">Muscle Mass</td>
<td className="py-3 text-right font-mono-data text-primary">158 lbs</td>
</tr>
<tr className="hover:bg-white/5 transition-colors">
<td className="py-3 text-on-surface-variant">Visceral Fat</td>
<td className="py-3 text-right font-mono-data text-primary">4.0</td>
</tr>
<tr className="hover:bg-white/5 transition-colors">
<td className="py-3 text-on-surface-variant">Chest</td>
<td className="py-3 text-right font-mono-data text-primary">44.5 in</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>

<section className="grid grid-cols-12 gap-lg">

<div className="col-span-12 lg:col-span-5 glass-card p-lg cursor-pointer" >
<h4 className="font-headline-md text-headline-md text-primary font-bold mb-1">Muscle Distribution</h4>
<p className="text-sm text-on-surface-variant mb-lg">Training volume by muscle group</p>
<div className="relative w-full aspect-square max-w-[280px] mx-auto flex items-center justify-center">

<div className="absolute inset-0 border border-white/5 rounded-full scale-[0.2]"></div>
<div className="absolute inset-0 border border-white/5 rounded-full scale-[0.4]"></div>
<div className="absolute inset-0 border border-white/5 rounded-full scale-[0.6]"></div>
<div className="absolute inset-0 border border-white/5 rounded-full scale-[0.8]"></div>
<div className="absolute inset-0 border border-white/5 rounded-full"></div>
<svg className="w-full h-full transform -rotate-90 filter drop-shadow(0 0 10px rgba(204, 255, 0, 0.4))" viewBox="0 0 100 100">
<polygon className="animate-radar" fill="rgba(204, 255, 0, 0.2)" points="50,10 85,30 85,70 50,90 15,70 15,30" stroke="#ccff00" strokeWidth="1"></polygon>
<circle cx="50" cy="10" fill="#ccff00" r="1.5" />
<circle cx="85" cy="30" fill="#ccff00" r="1.5" />
<circle cx="85" cy="70" fill="#ccff00" r="1.5" />
<circle cx="50" cy="90" fill="#ccff00" r="1.5" />
<circle cx="15" cy="70" fill="#ccff00" r="1.5" />
<circle cx="15" cy="30" fill="#ccff00" r="1.5" />
</svg>

<span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-on-surface-variant">BACK</span>
<span className="absolute top-1/4 -right-12 text-[10px] font-bold text-on-surface-variant">CHEST</span>
<span className="absolute bottom-1/4 -right-12 text-[10px] font-bold text-on-surface-variant">LEGS</span>
<span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-on-surface-variant">CORE</span>
<span className="absolute bottom-1/4 -left-12 text-[10px] font-bold text-on-surface-variant">ARMS</span>
<span className="absolute top-1/4 -left-12 text-[10px] font-bold text-on-surface-variant">SHOULDERS</span>
</div>
<div className="mt-lg grid grid-cols-2 gap-md">
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-accent"></span>
<span className="text-xs text-on-surface-variant">Dominant: Posterior</span>
</div>
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-white/20"></span>
<span className="text-xs text-on-surface-variant">Lagging: Core Stability</span>
</div>
</div>
</div>

<div className="col-span-12 lg:col-span-7 glass-card p-lg cursor-pointer" >
<h4 className="font-headline-md text-headline-md text-primary font-bold mb-1">Physiological Load</h4>
<p className="text-sm text-on-surface-variant mb-lg">Recovery Score vs Workout Frequency</p>
<div className="h-64 mt-lg flex items-end justify-between gap-2 px-2">

<div className="flex flex-col items-center flex-grow group">
<div className="w-full bg-white/5 h-48 rounded-lg relative overflow-hidden">
<div className="absolute bottom-0 w-full bg-accent/40 h-[90%] transition-all group-hover:bg-accent/60 animate-grow"></div>
<div className="absolute bottom-0 w-full bg-white/10 h-[40%] animate-grow"></div>
</div>
<span className="text-[10px] mt-2 font-bold text-on-surface-variant">MON</span>
</div>
<div className="flex flex-col items-center flex-grow group">
<div className="w-full bg-white/5 h-48 rounded-lg relative overflow-hidden">
<div className="absolute bottom-0 w-full bg-accent/40 h-[70%] transition-all group-hover:bg-accent/60 animate-grow"></div>
</div>
<span className="text-[10px] mt-2 font-bold text-on-surface-variant">TUE</span>
</div>
<div className="flex flex-col items-center flex-grow group">
<div className="w-full bg-white/5 h-48 rounded-lg relative overflow-hidden">
<div className="absolute bottom-0 w-full bg-accent/40 h-[85%] transition-all group-hover:bg-accent/60 animate-grow"></div>
<div className="absolute bottom-0 w-full bg-white/10 h-[60%] animate-grow"></div>
</div>
<span className="text-[10px] mt-2 font-bold text-on-surface-variant">WED</span>
</div>
<div className="flex flex-col items-center flex-grow group">
<div className="w-full bg-white/5 h-48 rounded-lg relative overflow-hidden">
<div className="absolute bottom-0 w-full bg-accent/40 h-[40%] transition-all group-hover:bg-accent/60 animate-grow"></div>
</div>
<span className="text-[10px] mt-2 font-bold text-on-surface-variant">THU</span>
</div>
<div className="flex flex-col items-center flex-grow group">
<div className="w-full bg-white/5 h-48 rounded-lg relative overflow-hidden">
<div className="absolute bottom-0 w-full bg-accent/40 h-[95%] transition-all group-hover:bg-accent/60 animate-grow"></div>
<div className="absolute bottom-0 w-full bg-white/10 h-[85%] animate-grow"></div>
</div>
<span className="text-[10px] mt-2 font-bold text-on-surface-variant">FRI</span>
</div>
<div className="flex flex-col items-center flex-grow group">
<div className="w-full bg-white/5 h-48 rounded-lg relative overflow-hidden">
<div className="absolute bottom-0 w-full bg-accent/40 h-[50%] transition-all group-hover:bg-accent/60 animate-grow"></div>
</div>
<span className="text-[10px] mt-2 font-bold text-on-surface-variant">SAT</span>
</div>
<div className="flex flex-col items-center flex-grow group">
<div className="w-full bg-white/5 h-48 rounded-lg relative overflow-hidden">
<div className="absolute bottom-0 w-full bg-accent/40 h-[30%] transition-all group-hover:bg-accent/60 animate-grow"></div>
</div>
<span className="text-[10px] mt-2 font-bold text-on-surface-variant">SUN</span>
</div>
</div>
<div className="mt-lg flex gap-md justify-center">
<div className="flex items-center gap-2">
<div className="w-3 h-1 bg-accent/40 rounded-full"></div>
<span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Recovery Trend</span>
</div>
<div className="flex items-center gap-2">
<div className="w-3 h-1 bg-white/20 rounded-full"></div>
<span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Workout Duration</span>
</div>
</div>
</div>
</section>
</div>
</main>










        </>
    );
}
