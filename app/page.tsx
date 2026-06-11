import Link from 'next/link';

export default function DashboardPage() {
    return (
        <>
            <header className="sticky top-0 w-full flex justify-between items-center px-lg py-md z-40 bg-background/80 backdrop-blur-xl border-b border-white/10">
<div className="flex items-center gap-6">
<h1 className="font-display-lg text-headline-md font-extrabold text-primary-fixed tracking-tight uppercase">FIT GENIE</h1>
<div className="hidden md:flex items-center bg-surface-container-highest/40 rounded-full px-4 py-2 border border-white/5 focus-within:border-primary-fixed/50 transition-colors">
<span className="material-symbols-outlined text-on-surface-variant text-sm" data-icon="search">search</span>
<input className="bg-transparent border-none focus:ring-0 text-label-sm text-on-surface placeholder:text-on-surface-variant/50 w-64" placeholder="Search metrics, workouts..." type="text" />
</div>
</div>
<div className="flex items-center gap-4">
<button className="w-10 h-10 flex items-center justify-center rounded-full glass-card hover:text-primary-fixed transition-all active:scale-90">
<span className="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<div className="flex items-center gap-3 pl-4 border-l border-white/10 group cursor-pointer" >
<div className="text-right hidden sm:block">
<p className="font-label-sm text-label-sm text-on-surface group-hover:text-primary-fixed transition-colors">Alex Rivers</p>
<p className="text-[10px] text-primary-fixed uppercase tracking-widest font-bold">Elite Tier</p>
</div>
<img alt="Profile" className="w-10 h-10 rounded-full border border-primary-fixed/30 object-cover group-hover:border-primary-fixed transition-all" src="https://lh3.googleusercontent.com/aida/AP1WRLuk4bDJuswRksESY9fp_jwpuCBUtX8hSOvbiiq1WqvTR9mKHzj28pHKS5gpdBMfVrFm0rlxMQ9K0pBxuObDVJVzwdchBxQVO_UfqYiVJZAIv0y0Tw6Bb9kWeeRd5pJsh-qRwxw7UGweYbiE7WLJzKBMlk0gnD0n__xWLrTSKCVX5cnu5N1NQvpiZ4hO3XWa0y8zKSLcI_Tx2x1TO_tO7hkFD8B1tbF2wqfDOcFYzCUrfkHB4oQBZGm0se0" />
</div>
</div>
</header>

<main className="p-gutter lg:p-margin-desktop w-full">
<div className="max-w-[1600px] mx-auto space-y-gutter">

<section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
<div className="glass-card p-lg relative overflow-hidden group animate-entrance" style={{"animationDelay":"0.1s","opacity":"1","--mouse-x":"179px","--mouse-y":"35px"} as React.CSSProperties}>
<div className="flex justify-between items-start mb-4">
<div>
<p className="text-on-surface-variant/70 font-label-sm text-label-sm">CALORIES</p>
<h3 className="font-display-lg text-headline-md font-bold text-on-surface">1,840 <span className="text-xs font-normal text-on-surface-variant">kcal</span></h3>
</div>
<div className="w-12 h-12 rounded-full flex items-center justify-center bg-primary-fixed/10 group-hover:bg-primary-fixed/20 transition-colors">
<span className="material-symbols-outlined text-primary-fixed" data-icon="local_fire_department" style={{"fontVariationSettings":"&quot"} as React.CSSProperties}>local_fire_department</span>
</div>
</div>
<div className="h-1 bg-white/5 rounded-full overflow-hidden">
<div className="h-full bg-primary-fixed w-[65%] shadow-[0_0_8px_#ccff00] origin-left animate-bar-grow"></div>
</div>
</div>
<div className="glass-card p-lg animate-entrance" style={{"animationDelay":"0.2s","opacity":"1","--mouse-x":"204px","--mouse-y":"89px"} as React.CSSProperties}>
<div className="flex justify-between items-start mb-4">
<div>
<p className="text-on-surface-variant/70 font-label-sm text-label-sm">STEPS</p>
<h3 className="font-display-lg text-headline-md font-bold text-on-surface">8,432</h3>
</div>
<div className="w-12 h-12 rounded-full flex items-center justify-center bg-secondary-container/10">
<span className="material-symbols-outlined text-secondary-fixed-dim" data-icon="steps">steps</span>
</div>
</div>
<div className="h-1 bg-white/5 rounded-full overflow-hidden">
<div className="h-full bg-secondary-fixed-dim w-[84%] shadow-[0_0_8px_#00dbe9] origin-left animate-bar-grow" style={{"animationDelay":"0.1s"} as React.CSSProperties}></div>
</div>
</div>
<div className="glass-card p-lg animate-entrance" style={{"animationDelay":"0.3s","opacity":"1","--mouse-x":"14px","--mouse-y":"19px"} as React.CSSProperties}>
<div className="flex justify-between items-start mb-4">
<div>
<p className="text-on-surface-variant/70 font-label-sm text-label-sm">ACTIVE MINS</p>
<h3 className="font-display-lg text-headline-md font-bold text-on-surface">45 <span className="text-xs font-normal text-on-surface-variant">min</span></h3>
</div>
<div className="w-12 h-12 rounded-full flex items-center justify-center bg-tertiary-container/10">
<span className="material-symbols-outlined text-tertiary" data-icon="timer">timer</span>
</div>
</div>
<div className="h-1 bg-white/5 rounded-full overflow-hidden">
<div className="h-full bg-tertiary w-[75%] shadow-[0_0_8px_#ffffff] origin-left animate-bar-grow" style={{"animationDelay":"0.2s"} as React.CSSProperties}></div>
</div>
</div>
<div className="glass-card p-lg animate-entrance" style={{"animationDelay":"0.4s","opacity":"1"} as React.CSSProperties}>
<div className="flex justify-between items-start mb-4">
<div>
<p className="text-on-surface-variant/70 font-label-sm text-label-sm">WORKOUT %</p>
<h3 className="font-display-lg text-headline-md font-bold text-on-surface">75%</h3>
</div>
<div className="w-12 h-12 rounded-full flex items-center justify-center bg-error-container/10">
<span className="material-symbols-outlined text-error" data-icon="task_alt">task_alt</span>
</div>
</div>
<div className="h-1 bg-white/5 rounded-full overflow-hidden">
<div className="h-full bg-error w-[75%] shadow-[0_0_8px_#ffb4ab] origin-left animate-bar-grow" style={{"animationDelay":"0.3s"} as React.CSSProperties}></div>
</div>
</div>
</section>

<div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter">

<div className="xl:col-span-2 glass-card overflow-hidden relative group animate-entrance shadow-[0_0_40px_rgba(204,255,0,0.15)] transition-all duration-500 hover:shadow-[0_0_50px_rgba(204,255,0,0.25)]" style={{"animationDelay":"0.5s","opacity":"1","--mouse-x":"507px","--mouse-y":"768.3999938964844px"} as React.CSSProperties}>
<div className="absolute inset-0 z-0">
<img className="w-full h-full object-cover opacity-90 brightness-150 contrast-125 saturate-110 group-hover:scale-105 transition-all duration-1000 ease-out" data-alt="A moody, high-contrast photograph of a premium gym interior at night." src="https://lh3.googleusercontent.com/aida/AP1WRLuMe52-IaTAk9mTQLkJj5T3LujerY-EroGOH2ONoVI2xUMFMBwqcZGocJegQcEmEZsqkEw0mXDv8zmsM4wcHoCCdyeBx8_l87wdZKMpTWfJIcm3i1B6eJaRy1IqJvYN6nEmxpFBhBAjIY-i4Nip31PnbcIZpxXk6zRMFt2H81CnL0jIwaGXgksyOFoysn-TDEPn5OoaKPd6NeTf9ELmlEoopoqM_kktke_c01lxrYoVmXWuNyDW9K_ZXWQ" />
<div className="absolute inset-x-0 bottom-0 h-[85%] bg-gradient-to-t from-background via-background/90 to-transparent"></div>
</div>
<div className="relative z-10 p-xl flex flex-col h-full justify-end min-h-[400px]">
<div className="flex items-center gap-3 mb-4">
<span className="px-3 py-1 rounded-full bg-primary-fixed/20 text-primary-fixed font-label-sm text-[10px] uppercase tracking-widest border border-primary-fixed/30 animate-pulse-subtle">High Intensity</span>
<span className="text-on-surface-variant font-label-sm text-label-sm flex items-center gap-1">
<span className="material-symbols-outlined text-sm" data-icon="schedule">schedule</span> 60 min
                            </span>
</div>
<h2 className="font-display-lg text-display-lg font-bold mb-2 group-hover:text-primary-fixed transition-colors duration-500">Leg Hypertrophy</h2>
<p className="text-on-surface-variant text-body-lg mb-8 max-w-lg">Focused session targeting Quads, Glutes, and Hamstrings. High volume for metabolic stress and growth.</p>
<div className="flex flex-wrap items-center gap-6">
<Link href="/workout-library" className="primary-btn px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 group/btn" >
<span className="material-symbols-outlined group-hover/btn:rotate-12 transition-transform" data-icon="play_arrow" style={{"fontVariationSettings":"&quot"} as React.CSSProperties}>play_arrow</span>
                                Start Workout
                            </Link>
<div className="flex -space-x-3">
<div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center border-2 border-background hover:z-10 hover:-translate-y-1 transition-transform cursor-pointer">
<span className="material-symbols-outlined text-sm" data-icon="fitness_center">fitness_center</span>
</div>
<div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center border-2 border-background hover:z-10 hover:-translate-y-1 transition-transform cursor-pointer">
<span className="material-symbols-outlined text-sm" data-icon="monitoring">monitoring</span>
</div>
<div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center border-2 border-background hover:z-10 hover:-translate-y-1 transition-transform cursor-pointer">
<span className="material-symbols-outlined text-sm" data-icon="timer">timer</span>
</div>
</div>
</div>
</div>
</div>

<div className="space-y-gutter">
<Link href="/ai-coach" className="glass-card p-lg border-l-4 border-l-primary-fixed coach-breathe-panel animate-entrance cursor-pointer group block"  style={{"animationDelay":"0.6s","opacity":"1"} as React.CSSProperties}>
<div className="flex items-center gap-4 mb-6">
<div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 animate-pulse-subtle group-hover:bg-primary-fixed/20 transition-colors">
<span className="material-symbols-outlined text-primary-fixed" data-icon="smart_toy">smart_toy</span>
</div>
<div>
<h4 className="font-headline-md text-body-md font-bold">AI Coach Analysis</h4>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Real-time Insight</p>
</div>
</div>
<p className="text-body-md text-on-surface leading-relaxed mb-6 italic">
                            "Your chest and triceps are fully recovered. Consider a push workout today to maximize your training frequency while staying within your fatigue limits."
                        </p>
<div className="p-4 rounded-xl bg-surface-container-low border border-white/5 space-y-3">
<div className="flex justify-between items-center group">
<span className="text-label-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Recommended Intake</span>
<span className="text-label-sm text-on-surface font-bold">2,450 kcal</span>
</div>
<div className="flex justify-between items-center group">
<span className="text-label-sm text-on-surface-variant group-hover:text-on-surface transition-colors">Sleep Quality</span>
<span className="text-label-sm text-primary-fixed font-bold">92%</span>
</div>
</div>
</Link>

<Link href="/recovery-hub" className="glass-card p-lg overflow-hidden relative animate-entrance cursor-pointer group block"  style={{"animationDelay":"0.7s","opacity":"1","--mouse-x":"137.33746337890625px","--mouse-y":"325.20001220703125px"} as React.CSSProperties}>
<h4 className="font-label-sm text-label-sm text-on-surface-variant mb-4 uppercase">Muscle Recovery Map</h4>
<div className="flex items-center justify-center py-4">
<svg className="h-48 w-auto filter drop-shadow-lg" viewBox="0 0 100 200">
<path d="M50 20 C60 20 65 30 65 40 C65 55 50 60 50 60 C50 60 35 55 35 40 C35 30 40 20 50 20" fill="white" fillOpacity="0.1" /> 
<path className="transition-all duration-1000" d="M30 65 L70 65 L75 100 L25 100 Z" fill="#4ade80" fillOpacity="0.8" /> 
<path className="transition-all duration-1000" d="M25 105 L35 155 L45 155 L45 105 Z" fill="#fb923c" fillOpacity="0.8" /> 
<path className="transition-all duration-1000" d="M55 105 L55 155 L65 155 L75 105 Z" fill="#fb923c" fillOpacity="0.8" /> 
<path d="M35 160 L45 195 L30 195 Z" fill="white" fillOpacity="0.2" /> 
<path d="M55 160 L70 195 L55 195 Z" fill="white" fillOpacity="0.2" /> 
<rect className="transition-all duration-1000" fill="#f87171" fillOpacity="0.9" height="5" width="30" x="35" y="100" /> 
</svg>
</div>
<div className="grid grid-cols-3 gap-2 mt-2">
<div className="flex flex-col items-center p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
<span className="w-2 h-2 rounded-full bg-green-400 mb-1 blink-status"></span>
<span className="text-[9px] text-on-surface-variant uppercase">Ready</span>
</div>
<div className="flex flex-col items-center p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
<span className="w-2 h-2 rounded-full bg-orange-400 mb-1 blink-status" style={{"animationDelay":"0.5s"} as React.CSSProperties}></span>
<span className="text-[9px] text-on-surface-variant uppercase">Fatigue</span>
</div>
<div className="flex flex-col items-center p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
<span className="w-2 h-2 rounded-full bg-red-400 mb-1 blink-status" style={{"animationDelay":"1s"} as React.CSSProperties}></span>
<span className="text-[9px] text-on-surface-variant uppercase">Critical</span>
</div>
</div>
</Link>
</div>
</div>

<div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">

<Link href="/advanced-analytics" className="glass-card p-lg animate-entrance cursor-pointer group block"  style={{"animationDelay":"0.8s","opacity":"1","--mouse-x":"57px","--mouse-y":"355.0999755859375px"} as React.CSSProperties}>
<div className="flex items-center justify-between mb-8">
<div>
<h4 className="font-headline-md text-headline-md font-bold">Weekly Volume</h4>
<p className="text-on-surface-variant text-label-sm">Training load distribution (Lbs)</p>
</div>
<select className="bg-surface-container-highest/40 border-none rounded-lg text-label-sm py-1 pl-3 pr-8 focus:ring-1 focus:ring-primary-fixed transition-all" >
<option>Last 7 Days</option>
<option>Monthly</option>
</select>
</div>
<div className="h-64 flex items-end gap-4 px-2">
<div className="flex-1 space-y-2 group/bar">
<div className="w-full bg-white/10 rounded-t-lg transition-all group-hover/bar:bg-primary-fixed/20 h-[60%] animate-bar-grow"></div>
<p className="text-center text-[10px] text-on-surface-variant transition-colors group-hover/bar:text-on-surface">Mon</p>
</div>
<div className="flex-1 space-y-2 group/bar">
<div className="w-full bg-white/10 rounded-t-lg transition-all group-hover/bar:bg-primary-fixed/20 h-[45%] animate-bar-grow" style={{"animationDelay":"0.1s"} as React.CSSProperties}></div>
<p className="text-center text-[10px] text-on-surface-variant transition-colors group-hover/bar:text-on-surface">Tue</p>
</div>
<div className="flex-1 space-y-2 group/bar">
<div className="w-full bg-primary-fixed/80 rounded-t-lg transition-all h-[90%] shadow-[0_0_15px_rgba(204,255,0,0.3)] animate-bar-grow" style={{"animationDelay":"0.2s"} as React.CSSProperties}></div>
<p className="text-center text-[10px] text-primary-fixed font-bold">Wed</p>
</div>
<div className="flex-1 space-y-2 group/bar">
<div className="w-full bg-white/10 rounded-t-lg transition-all group-hover/bar:bg-primary-fixed/20 h-[30%] animate-bar-grow" style={{"animationDelay":"0.3s"} as React.CSSProperties}></div>
<p className="text-center text-[10px] text-on-surface-variant transition-colors group-hover/bar:text-on-surface">Thu</p>
</div>
<div className="flex-1 space-y-2 group/bar">
<div className="w-full bg-white/10 rounded-t-lg transition-all group-hover/bar:bg-primary-fixed/20 h-[75%] animate-bar-grow" style={{"animationDelay":"0.4s"} as React.CSSProperties}></div>
<p className="text-center text-[10px] text-on-surface-variant transition-colors group-hover/bar:text-on-surface">Fri</p>
</div>
<div className="flex-1 space-y-2 group/bar">
<div className="w-full bg-white/10 rounded-t-lg transition-all group-hover/bar:bg-primary-fixed/20 h-[50%] animate-bar-grow" style={{"animationDelay":"0.5s"} as React.CSSProperties}></div>
<p className="text-center text-[10px] text-on-surface-variant transition-colors group-hover/bar:text-on-surface">Sat</p>
</div>
<div className="flex-1 space-y-2 group/bar">
<div className="w-full bg-white/10 rounded-t-lg transition-all group-hover/bar:bg-primary-fixed/20 h-[20%] animate-bar-grow" style={{"animationDelay":"0.6s"} as React.CSSProperties}></div>
<p className="text-center text-[10px] text-on-surface-variant transition-colors group-hover/bar:text-on-surface">Sun</p>
</div>
</div>
</Link>

<div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">

<div className="glass-card p-lg flex flex-col items-center text-center justify-center animate-entrance" style={{"animationDelay":"0.9s","opacity":"1","--mouse-x":"88px","--mouse-y":"214.0999755859375px"} as React.CSSProperties}>
<div className="relative mb-6">
<div className="w-24 h-24 rounded-full border-4 border-primary-fixed/30 flex items-center justify-center relative">
<svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
<path className="text-white/5" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="2" />
<path className="text-primary-fixed animate-fill-circle" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="75, 100" strokeLinecap="round" strokeWidth="2.5" />
</svg>
<span className="font-display-lg text-headline-md font-extrabold text-primary-fixed drop-shadow-[0_0_10px_rgba(204,255,0,0.4)]">24</span>
</div>
<div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full font-bold text-[10px] uppercase shadow-lg shadow-primary-fixed/20">Level</div>
</div>
<p className="font-bold text-on-surface mb-1">12 Day Streak</p>
<div className="flex gap-2 mt-4">
<div className="w-10 h-10 rounded-full bg-yellow-400/20 flex items-center justify-center text-yellow-400 border border-yellow-400/30 hover:scale-110 transition-transform cursor-pointer" title="Early Bird">
<span className="material-symbols-outlined text-sm" data-icon="wb_sunny">wb_sunny</span>
</div>
<div className="w-10 h-10 rounded-full bg-blue-400/20 flex items-center justify-center text-blue-400 border border-blue-400/30 hover:scale-110 transition-transform cursor-pointer" title="Marathoner">
<span className="material-symbols-outlined text-sm" data-icon="directions_run">directions_run</span>
</div>
<div className="w-10 h-10 rounded-full bg-purple-400/20 flex items-center justify-center text-purple-400 border border-purple-400/30 hover:scale-110 transition-transform cursor-pointer" title="King of Iron">
<span className="material-symbols-outlined text-sm" data-icon="fitness_center">fitness_center</span>
</div>
</div>
</div>

<div className="glass-card p-lg animate-entrance" style={{"animationDelay":"1s","opacity":"1","--mouse-x":"53px","--mouse-y":"30.0999755859375px"} as React.CSSProperties}>
<h4 className="font-label-sm text-label-sm text-on-surface-variant mb-6 uppercase tracking-wider">Recent Activity</h4>
<div className="space-y-6">
<div className="flex gap-4 group cursor-pointer" >
<div className="w-1 bg-primary-fixed rounded-full h-12 group-hover:w-2 transition-all duration-300 shadow-[0_0_8px_#ccff00]"></div>
<div>
<p className="text-on-surface font-bold text-label-sm group-hover:text-primary-fixed transition-colors">Strength Session</p>
<p className="text-on-surface-variant text-[10px]">Yesterday • 520 kcal</p>
</div>
</div>
<div className="flex gap-4 group cursor-pointer">
<div className="w-1 bg-secondary-fixed-dim rounded-full h-12 group-hover:w-2 transition-all duration-300 shadow-[0_0_8px_#00dbe9]"></div>
<div>
<p className="text-on-surface font-bold text-label-sm group-hover:text-secondary-fixed-dim transition-colors">Morning Run</p>
<p className="text-on-surface-variant text-[10px]">2 days ago • 5.2 km</p>
</div>
</div>
<div className="flex gap-4 group cursor-pointer" >
<div className="w-1 bg-tertiary rounded-full h-12 opacity-30 group-hover:opacity-100 group-hover:w-2 transition-all duration-300 shadow-[0_0_8px_#ffffff]"></div>
<div>
<p className="text-on-surface font-bold text-label-sm group-hover:text-primary transition-colors">Yoga Recovery</p>
<p className="text-on-surface-variant text-[10px]">3 days ago • 20 min</p>
</div>
</div>
</div>
</div>
</div>
</div>

<section className="animate-entrance" style={{"animationDelay":"1.1s","opacity":"1"} as React.CSSProperties}>
<h4 className="font-label-sm text-label-sm text-on-surface-variant mb-6 uppercase tracking-widest">Elite Tools</h4>
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-md">
<Link href="/workout-library" className="glass-card p-6 flex flex-col items-center justify-center gap-3 group hover:border-primary-fixed/50 hover:shadow-[0_0_20px_rgba(204,255,0,0.1)] transition-all" >
<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary-fixed/10 transition-all duration-300">
<span className="material-symbols-outlined text-primary-fixed" data-icon="add_circle">add_circle</span>
</div>
<span className="text-label-sm font-bold group-hover:text-primary-fixed transition-colors">Start Workout</span>
</Link>
<Link href="/ai-coach" className="glass-card p-6 flex flex-col items-center justify-center gap-3 group hover:border-primary-fixed/50 hover:shadow-[0_0_20px_rgba(204,255,0,0.1)] transition-all" >
<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary-fixed/10 transition-all duration-300">
<span className="material-symbols-outlined text-primary-fixed" data-icon="auto_awesome">auto_awesome</span>
</div>
<span className="text-label-sm font-bold group-hover:text-primary-fixed transition-colors">Generate Plan</span>
</Link>
<Link href="/nutrition-hub" className="glass-card p-6 flex flex-col items-center justify-center gap-3 group hover:border-primary-fixed/50 hover:shadow-[0_0_20px_rgba(204,255,0,0.1)] transition-all" >
<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary-fixed/10 transition-all duration-300">
<span className="material-symbols-outlined text-primary-fixed" data-icon="restaurant">restaurant</span>
</div>
<span className="text-label-sm font-bold group-hover:text-primary-fixed transition-colors">Meal Prep</span>
</Link>
<Link href="/settings" className="glass-card p-6 flex flex-col items-center justify-center gap-3 group hover:border-primary-fixed/50 hover:shadow-[0_0_20px_rgba(204,255,0,0.1)] transition-all"  style={{"--mouse-x":"119px","--mouse-y":"65.5px"} as React.CSSProperties}>
<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary-fixed/10 transition-all duration-300">
<span className="material-symbols-outlined text-primary-fixed" data-icon="hub">hub</span>
</div>
<span className="text-label-sm font-bold group-hover:text-primary-fixed transition-colors">Sync Wearable</span>
</Link>
<Link href="/recovery-hub" className="glass-card p-6 flex flex-col items-center justify-center gap-3 group hover:border-primary-fixed/50 hover:shadow-[0_0_20px_rgba(204,255,0,0.1)] transition-all" >
<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary-fixed/10 transition-all duration-300">
<span className="material-symbols-outlined text-primary-fixed" data-icon="psychology">psychology</span>
</div>
<span className="text-label-sm font-bold group-hover:text-primary-fixed transition-colors">Sleep Review</span>
</Link>
<Link href="/advanced-analytics" className="glass-card p-6 flex flex-col items-center justify-center gap-3 group hover:border-primary-fixed/50 hover:shadow-[0_0_20px_rgba(204,255,0,0.1)] transition-all" >
<div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary-fixed/10 transition-all duration-300">
<span className="material-symbols-outlined text-primary-fixed" data-icon="insights">insights</span>
</div>
<span className="text-label-sm font-bold group-hover:text-primary-fixed transition-colors">Vitals Check</span>
</Link>
</div>
</section>
</div>
</main>















        </>
    );
}
