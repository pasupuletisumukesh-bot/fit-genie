import Link from 'next/link';

export default function ProfilePage() {
    return (
        <>
<main className="min-h-screen w-full">

<header className="sticky top-0 z-40 flex justify-between items-center px-margin-mobile md:px-margin-desktop w-full h-20 bg-transparent backdrop-blur-xl border-b border-white/10">
<div className="flex items-center gap-md">
<span className="md:hidden font-display-lg-mobile text-display-lg-mobile font-bold text-primary">Fit Genie</span>
<div className="hidden md:block relative">
<span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant">search</span>
<input className="bg-surface-container-lowest/50 border-none rounded-full py-2 pl-10 pr-4 w-64 text-sm focus:ring-1 focus:ring-primary-container" placeholder="Search insights..." type="text" />
</div>
</div>
<div className="flex items-center gap-lg">
<button className="material-symbols-outlined text-primary scale-95 active:scale-90 transition-transform">notifications</button>
<button className="material-symbols-outlined text-primary scale-95 active:scale-90 transition-transform">settings</button>
<div className="w-10 h-10 rounded-full overflow-hidden border border-primary-container/30">
<img alt="User avatar" data-alt="A professional close-up portrait of a high-performance athlete with determined eyes and short hair. The lighting is dramatic and moody, reminiscent of a premium dark fitness studio aesthetic, with subtle neon highlights reflecting on their skin. The background is a soft-focus minimalist training environment in deep charcoal tones." src="https://lh3.googleusercontent.com/aida/AP1WRLv9T42Lc54-BqL1L3jKTJsACNVzHslcs7aMrEgRzsmWKwobdUpFFXvJE20kqVCwrOANibYGXmYRneHs6UglHOETcT-GUaI4MFA_I7W5Vx1VLNT_F6Al5WN27b9_lwfZ-Fich9a-Cxr8BqUyApcbqHXowV9QWks6YYMiRcgasH_7Uc1QwNo560UiutF-dCisZWrdtKdVWQ1JD21S2zlVDlFZNsAlU75AGUV7kiYP9XOY-aXKjWsyyw-7FDI" />
</div>
</div>
</header>

<section className="p-margin-mobile md:p-margin-desktop max-w-7xl mx-auto space-y-xl">

<div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">

<div className="md:col-span-8 glass-card rounded-2xl p-lg flex flex-col md:flex-row items-center gap-xl relative overflow-hidden">
<div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0">
<img alt="User Profile" className="rounded-full border-4 border-primary-container/20 w-full h-full object-cover" data-alt="A clean, high-detail studio portrait of a fit man in premium black athletic wear. The image has a cinematic dark-room quality with vibrant lime-green light accents that match the Fit Genie brand colors. The mood is authoritative, elite, and futuristic, conveying precision and high performance." src="https://lh3.googleusercontent.com/aida/AP1WRLvMtDx49VXigpstZviDV6MjcoZdBQc3jyEecJTFOlE_QfKu1oUb_Kx3LZEpEHT7X77QK3M9G3tFvYymWR9b7YuZJs6da-5kjO0FuUyiq8EZYrniXQ0q1pRBaKB43MQG_FWCf2l-dihblWywmZhFaN6haA0RLNZdF93WOyjx9AqdGohIFEMA3xAsEZiuzYKbmRQurePBDzZsoQJhey0YAzX83i6Dxmm4RceREAWxQy-hT51HXjK55TwOV58" />
<div className="absolute bottom-2 right-2 bg-primary-container text-on-primary-container w-10 h-10 rounded-full flex items-center justify-center border-4 border-background">
<span className="material-symbols-outlined text-xl" style={{"fontVariationSettings":"'FILL' 1"} as React.CSSProperties}>verified</span>
</div>
</div>
<div className="flex-1 text-center md:text-left z-10">
<div className="flex flex-col md:flex-row md:items-end gap-sm md:gap-lg mb-2">
<h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg font-bold">Marcus Chen</h2>
<span className="bg-primary-container/10 text-primary-container px-3 py-1 rounded-full font-label-sm text-label-sm mb-2 border border-primary-container/20">ELITE TIER III</span>
</div>
<p className="text-on-surface-variant font-body-lg text-body-lg mb-6">Optimizing for metabolic flexibility and peak cognitive performance.</p>
<div className="flex flex-wrap justify-center md:justify-start gap-gutter">
<div className="flex flex-col">
<span className="text-on-surface-variant font-label-sm text-label-sm uppercase">Level</span>
<span className="font-headline-md text-headline-md font-bold text-primary">64</span>
</div>
<div className="w-[1px] h-10 bg-white/10 hidden md:block"></div>
<div className="flex flex-col">
<span className="text-on-surface-variant font-label-sm text-label-sm uppercase">Streak</span>
<span className="font-headline-md text-headline-md font-bold text-primary flex items-center gap-xs">124 <span className="material-symbols-outlined text-primary-container">local_fire_department</span></span>
</div>
<div className="w-[1px] h-10 bg-white/10 hidden md:block"></div>
<div className="flex flex-col">
<span className="text-on-surface-variant font-label-sm text-label-sm uppercase">Sessions</span>
<span className="font-headline-md text-headline-md font-bold text-primary">842</span>
</div>
</div>
</div>
</div>

<div className="md:col-span-4 glass-card rounded-2xl p-lg space-y-lg">
<h3 className="font-headline-md text-headline-md font-bold text-primary-fixed border-b border-white/5 pb-2">Biometrics</h3>
<div className="grid grid-cols-2 gap-md">
<div className="bg-black/20 p-md rounded-xl border border-white/5">
<p className="text-on-surface-variant font-label-sm text-label-sm mb-1">Weight</p>
<p className="font-mono-data text-mono-data text-primary text-xl">82.4 <span className="text-xs font-normal opacity-50">kg</span></p>
</div>
<div className="bg-black/20 p-md rounded-xl border border-white/5">
<p className="text-on-surface-variant font-label-sm text-label-sm mb-1">Height</p>
<p className="font-mono-data text-mono-data text-primary text-xl">188 <span className="text-xs font-normal opacity-50">cm</span></p>
</div>
<div className="bg-black/20 p-md rounded-xl border border-white/5">
<p className="text-on-surface-variant font-label-sm text-label-sm mb-1">Body Fat</p>
<p className="font-mono-data text-mono-data text-primary text-xl">11.2 <span className="text-xs font-normal opacity-50">%</span></p>
</div>
<div className="bg-black/20 p-md rounded-xl border border-white/5">
<p className="text-on-surface-variant font-label-sm text-label-sm mb-1">Muscle</p>
<p className="font-mono-data text-mono-data text-primary text-xl">44.8 <span className="text-xs font-normal opacity-50">kg</span></p>
</div>
</div>
<Link className="w-full py-2 text-primary border border-white/20 rounded-lg hover:bg-white/5 transition-all flex items-center justify-center gap-sm font-label-sm text-label-sm" href="/advanced-analytics"><span className="material-symbols-outlined text-lg">history</span> View Trends</Link>
</div>
</div>

<div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">

<div className="md:col-span-8 glass-card rounded-2xl p-lg">
<div className="flex justify-between items-center mb-xl"><h3 className="font-headline-md text-headline-md font-bold">Performance Goals</h3><div className="flex items-center gap-md"><Link className="flex items-center gap-xs text-primary-container font-label-sm text-label-sm hover:underline" href="/ai-coach"><span className="material-symbols-outlined text-lg">psychology</span> Optimization Advice</Link><Link className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors" href="/settings">edit</Link></div></div>
<div className="space-y-xl">

<div className="space-y-sm">
<div className="flex justify-between font-label-sm text-label-sm">
<span className="text-primary uppercase tracking-wider">Hypertrophy Block</span>
<span className="text-on-surface-variant">84% Complete</span>
</div>
<div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
<div className="h-full bg-primary-container primary-glow rounded-full" style={{"width":"84%"} as React.CSSProperties}></div>
</div>
<p className="text-on-surface-variant text-sm">Target: 4.5kg muscle gain by Oct 24. Currently at 3.8kg.</p>
</div>

<div className="space-y-sm">
<div className="flex justify-between font-label-sm text-label-sm">
<span className="text-primary uppercase tracking-wider">Metabolic Efficiency</span>
<span className="text-on-surface-variant">62% Complete</span>
</div>
<div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
<div className="h-full bg-secondary-fixed-dim rounded-full" style={{"width":"62%"} as React.CSSProperties}></div>
</div>
<p className="text-on-surface-variant text-sm">Target: Sub-60 bpm resting heart rate. Currently 64 bpm.</p>
</div>
</div>
</div>

<div className="md:col-span-4 glass-card rounded-2xl p-lg">
<h3 className="font-headline-md text-headline-md font-bold mb-xl">Ecosystem</h3>
<div className="space-y-md"><Link className="flex items-center justify-between p-md bg-black/30 border border-white/5 rounded-xl hover:bg-white/5 transition-all" href="/settings"><div className="flex items-center gap-md"><div className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg"><span className="material-symbols-outlined">watch</span></div><div><p className="font-label-sm text-label-sm text-primary">Apple Watch Ultra</p><p className="text-xs text-on-surface-variant">Syncing Live</p></div></div><div className="achievement-dot bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div></Link><Link className="flex items-center justify-between p-md bg-black/30 border border-white/5 rounded-xl hover:bg-white/5 transition-all" href="/settings"><div className="flex items-center gap-md"><div className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg"><span className="material-symbols-outlined">radio_button_checked</span></div><div><p className="font-label-sm text-label-sm text-primary">Oura Ring Gen 3</p><p className="text-xs text-on-surface-variant">Last sync: 2m ago</p></div></div><div className="achievement-dot bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div></Link><Link className="flex items-center justify-between p-md bg-black/30 border border-white/10 border-dashed rounded-xl opacity-60 hover:opacity-100 transition-all" href="/settings"><div className="flex items-center gap-md"><div className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg"><span className="material-symbols-outlined">kitchen</span></div><div><p className="font-label-sm text-label-sm text-primary">Smart Scale</p><p className="text-xs text-on-surface-variant">Disconnected</p></div></div><span className="material-symbols-outlined text-sm text-on-surface-variant">add_circle</span></Link></div>
</div>
</div>

<div className="glass-card rounded-2xl p-lg">
<div className="flex justify-between items-center mb-xl">
<h3 className="font-headline-md text-headline-md font-bold">Hall of Excellence</h3>
<Link className="text-primary-container font-label-sm text-label-sm flex items-center gap-sm hover:underline" href="/advanced-analytics">View All <span className="material-symbols-outlined text-lg">arrow_forward</span></Link>
</div>
<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-gutter">

<div className="flex flex-col items-center text-center space-y-md p-md hover:bg-white/5 rounded-xl transition-all group">
<div className="w-20 h-20 rounded-full bg-gradient-to-tr from-primary-container/40 to-transparent flex items-center justify-center border border-primary-container/20 relative">
<span className="material-symbols-outlined text-3xl text-primary-fixed" style={{"fontVariationSettings":"'FILL' 1"} as React.CSSProperties}>workspace_premium</span>
<div className="absolute -top-1 -right-1 pulse-orange achievement-dot border-2 border-background"></div>
</div>
<div>
<p className="font-label-sm text-label-sm text-primary">Zenith Pulse</p>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">100 Day Streak</p>
</div>
</div>

<Link className="flex flex-col items-center text-center space-y-md p-md hover:bg-white/5 rounded-xl transition-all group" href="/advanced-analytics"><div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary-container/30"><span className="material-symbols-outlined text-3xl text-primary opacity-80" style={{"fontVariationSettings":"'FILL' 1"} as React.CSSProperties}>fitness_center</span></div><div><p className="font-label-sm text-label-sm text-primary">Titan Load</p><p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">10k Total Lifted</p></div></Link>

<Link className="flex flex-col items-center text-center space-y-md p-md hover:bg-white/5 rounded-xl transition-all group" href="/exercise-library"><div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary-container/30"><span className="material-symbols-outlined text-3xl text-primary opacity-80" style={{"fontVariationSettings":"'FILL' 1"} as React.CSSProperties}>nutrition</span></div><div><p className="font-label-sm text-label-sm text-primary">Macro Master</p><p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">30 Day Logging</p></div></Link>

<div className="flex flex-col items-center text-center space-y-md p-md hover:bg-white/5 rounded-xl transition-all">
<div className="w-20 h-20 rounded-full bg-gradient-to-tr from-secondary-container/40 to-transparent flex items-center justify-center border border-secondary-container/20">
<span className="material-symbols-outlined text-3xl text-secondary-fixed-dim" style={{"fontVariationSettings":"'FILL' 1"} as React.CSSProperties}>speed</span>
</div>
<div>
<p className="font-label-sm text-label-sm text-primary">Rapid Recovery</p>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Sub-2m HRV Reset</p>
</div>
</div>

<div className="flex flex-col items-center text-center space-y-md p-md hover:bg-white/5 rounded-xl transition-all opacity-40 grayscale">
<div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-3xl text-primary">lock</span>
</div>
<div>
<p className="font-label-sm text-label-sm text-primary">Apex Predator</p>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Top 1% Global</p>
</div>
</div>

<div className="flex flex-col items-center text-center space-y-md p-md hover:bg-white/5 rounded-xl transition-all opacity-40 grayscale">
<div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-3xl text-primary">lock</span>
</div>
<div>
<p className="font-label-sm text-label-sm text-primary">Iron Lung</p>
<p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">VO2 Max 60+</p>
</div>
</div>
</div>
</div>
</section>
</main>










        </>
    );
}
