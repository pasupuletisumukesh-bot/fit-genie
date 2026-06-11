import Link from 'next/link';

export default function AICoachPage() {
    return (
        <>
            <div className="flex-1 flex flex-col relative overflow-hidden">

                <header className="sticky top-0 z-40 w-full flex justify-between items-center h-20 px-lg bg-surface/30 backdrop-blur-2xl border-b border-white/5">
                    <div className="flex items-center gap-md">
                        <span className="font-headline-md text-headline-md text-primary-fixed">AI Coach Command Center</span>
                    </div>
                    <div className="flex items-center gap-xl">
                        <div className="relative hidden lg:block focus-within:ring-2 focus-within:ring-primary-fixed/50 rounded-full transition-all">
                            <input className="bg-surface-container-low border-none rounded-full py-sm pl-xl pr-md w-64 text-sm focus:ring-0" placeholder="Search insights..." type="text" />
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-body-md">search</span>
                        </div>
                        <div className="flex items-center gap-md">
                            <button className="p-base hover:text-primary-fixed transition-all hover:scale-110">
                                <span className="material-symbols-outlined">notifications</span>
                            </button>
                            <button className="p-base hover:text-primary-fixed transition-all hover:scale-110">
                                <span className="material-symbols-outlined">settings</span>
                            </button>
                            <div className="w-10 h-10 rounded-full border-2 border-primary-fixed/30 overflow-hidden hover:border-primary-fixed transition-colors cursor-pointer">
                                <img alt="User Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLu9jtRSXyqEskjax8VZCo7Pfr9St8QEuhsTj4avsvl91pMNl_dmsIqJCdY3OQGARsjc-mjcCRsXT9PN_Tb1KaR2ZXxqvY6idqhvRRUDwx27mVCujue3BAsBzNYBQWF3kqwSX-VsT8jfOHGOr3u3ydEP5gGEaVXgUOg_hrV0IwK39pIpcQTDwOsVGrD3U3x5yLabDR_NsIN6nRqO21belTBytuAlVamE71yeqF5FQ88G9e43Gj48aE0ehWI" />
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-lg grid grid-cols-12 gap-lg relative overflow-hidden">

                    <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-fixed/10 blur-[120px] rounded-full pointer-events-none"></div>
                    <div className="absolute -bottom-32 left-1/4 w-64 h-64 bg-secondary-container/5 blur-[100px] rounded-full pointer-events-none"></div>

                    <section className="col-span-4 flex flex-col gap-lg h-full overflow-y-auto custom-scrollbar pr-sm">

                        <div className="glass-panel rounded-2xl p-lg animate-fade-up stagger-1 cursor-pointer hover:border-primary-fixed/30 transition-all" >
                            <div className="flex items-center gap-sm mb-md">
                                <span className="material-symbols-outlined text-primary-fixed">auto_awesome</span>
                                <h2 className="text-body-lg font-bold">Daily AI Summary</h2>
                            </div>
                            <p className="text-on-surface-variant font-body-md leading-relaxed">
                                "Your neural output is at <Link href="/advanced-analytics" className="text-primary-fixed font-bold hover:underline cursor-pointer" >92%</Link>. Optimal window for heavy hypertrophy work opens in <Link href="/workout-library" className="text-primary-fixed font-bold hover:underline cursor-pointer" >45 minutes</Link>. Recovery cycles indicate 7.2h quality sleep needed tonight."
                            </p>
                        </div>

                        <div className="glass-panel rounded-2xl p-lg animate-fade-up stagger-2 cursor-pointer hover:border-primary-fixed/30 transition-all" >
                            <div className="flex justify-between items-center mb-md">
                                <h3 className="text-body-md font-semibold text-on-surface-variant">Recovery Analysis</h3>
                                <span className="flex items-center gap-xs px-sm py-xs bg-primary-fixed/20 text-primary-fixed rounded-full text-[10px] font-bold uppercase">
                                    <span className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse"></span>
                                    Ready
                                </span>
                            </div>
                            <div className="flex items-center gap-xl">
                                <div className="relative w-24 h-24">
                                    <svg className="w-full h-full transform -rotate-90">
                                        <circle className="text-white/5" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8" />
                                        <circle className="text-primary-fixed primary-glow animate-ring" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="40" strokeWidth="8" />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="font-mono-data text-xl">84</span>
                                        <span className="text-[10px] text-on-surface-variant uppercase">Index</span>
                                    </div>
                                </div>
                                <div className="flex-1 space-y-sm">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-on-surface-variant">Fatigue</span>
                                        <span className="font-mono-data text-error">Low</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-error w-1/4 rounded-full transition-all duration-1000 ease-out" style={{ "width": "25%" } as React.CSSProperties}></div>
                                    </div>
                                    <div className="flex justify-between text-sm mt-xs">
                                        <span className="text-on-surface-variant">HRV</span>
                                        <span className="font-mono-data text-secondary-container">Optimal</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-secondary-container w-4/5 rounded-full transition-all duration-1000 ease-out" style={{ "width": "80%" } as React.CSSProperties}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-panel rounded-2xl p-lg animate-fade-up stagger-3">
                            <h3 className="text-body-md font-semibold text-on-surface-variant mb-md">Recommended Focus</h3>
                            <div className="space-y-md">
                                <Link href="/workout-library" className="w-full glass-panel border-white/5 p-md rounded-xl flex items-center justify-between group hover:bg-primary-fixed/5 hover:border-primary-fixed/40 transition-all hover:translate-x-1 block" >
                                    <div className="flex items-center gap-md">
                                        <div className="p-sm bg-primary-fixed/10 rounded-lg group-hover:bg-primary-fixed transition-colors">
                                            <span className="material-symbols-outlined text-primary-fixed group-hover:text-background">fitness_center</span>
                                        </div>
                                        <div className="text-left">
                                            <p className="font-bold text-sm">Hypertrophy Split B</p>
                                            <p className="text-xs text-on-surface-variant">Focus: Upper Push • 55m</p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-primary-fixed opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">chevron_right</span>
                                </Link>
                                <Link href="/recovery-hub" className="w-full glass-panel border-white/5 p-md rounded-xl flex items-center justify-between group hover:bg-secondary-container/5 hover:border-secondary-container/40 transition-all hover:translate-x-1 block" >
                                    <div className="flex items-center gap-md">
                                        <div className="p-sm bg-secondary-container/10 rounded-lg group-hover:bg-secondary-container transition-colors">
                                            <span className="material-symbols-outlined text-secondary-container group-hover:text-background">self_improvement</span>
                                        </div>
                                        <div className="text-left">
                                            <p className="font-bold text-sm">Active Mobility Flow</p>
                                            <p className="text-xs text-on-surface-variant">Post-session Recovery • 15m</p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-secondary-container opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">chevron_right</span>
                                </Link>
                            </div>
                        </div>

                        <div className="glass-panel rounded-2xl p-lg bg-gradient-to-br from-primary-fixed/5 to-transparent animate-fade-up stagger-4 cursor-pointer hover:border-primary-fixed/30 transition-all" >
                            <h3 className="text-body-md font-semibold text-on-surface-variant mb-md">Goal Tracking</h3>
                            <div className="flex justify-between mb-sm">
                                <span className="text-sm font-bold">Body Fat: 12%</span>
                                <span className="text-sm text-on-surface-variant">Current: 13.4%</span>
                            </div>
                            <div className="h-3 w-full bg-white/5 rounded-full p-0.5 border border-white/10">
                                <div className="h-full bg-gradient-to-r from-primary-fixed to-secondary-container rounded-full transition-all duration-[2s]" style={{ "width": "0%" } as React.CSSProperties}></div>
                            </div>
                            <p className="mt-md text-xs text-on-surface-variant italic">"At current rate, target reached in 18 days."</p>
                        </div>
                    </section>

                    <section className="col-span-8 h-full flex flex-col glass-panel rounded-3xl overflow-hidden relative border-none animate-fade-up stagger-2">

                        <div className="px-xl py-lg bg-white/5 border-b border-white/5 flex items-center gap-md">
                            <div className="w-12 h-12 bg-primary-fixed rounded-2xl flex items-center justify-center shadow-[0_0_15px_rgba(195,244,0,0.2)]">
                                <span className="material-symbols-outlined text-background text-3xl">psychology</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Elite AI Coach</h3>
                                <div className="flex items-center gap-sm">
                                    <span className="w-2 h-2 rounded-full bg-primary-fixed animate-breathing"></span>
                                    <span className="text-xs text-on-surface-variant">Neural Engine V4.2 Online</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 p-xl overflow-y-auto custom-scrollbar space-y-lg flex flex-col" id="chat-container">

                            <div className="flex gap-md max-w-[80%] animate-bounce-in">
                                <div className="w-8 h-8 rounded-full bg-primary-fixed/20 flex items-center justify-center shrink-0">
                                    <span className="material-symbols-outlined text-primary-fixed text-sm" style={{ "fontVariationSettings": "'FILL' 1" } as React.CSSProperties}>psychology</span>
                                </div>
                                <div className="glass-panel border-white/10 p-lg rounded-2xl rounded-tl-none animate-breathing">
                                    <p className="text-body-md text-on-surface">Hello Alex. I've analyzed your biometric stream from the last 24 hours. Your readiness index is exceptional today. Would you like to <Link href="/workout-library" className="text-primary-fixed font-bold hover:underline">try a Push Workout</Link> or should I <Link href="/workout-library" className="text-primary-fixed font-bold hover:underline">improve Chest strength</Link> today?</p>
                                    <div className="mt-sm text-[10px] text-on-surface-variant font-mono-data">ELITE_COACH • JUST NOW</div>
                                </div>
                            </div>

                            <div className="flex gap-md max-w-[80%] self-end flex-row-reverse animate-bounce-in stagger-1">
                                <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-primary-fixed/30">
                                    <img alt="User Avatar" src="https://lh3.googleusercontent.com/aida/AP1WRLveXAQPEXgzmc4M_zqel9VdSlFPTJk5e79Ecz9JBnGu8QB2NRYYnarELU1SG3sbAk1vX7SyWcZ8JpwOiC253l_tszIE6PhOjYI0hx-jeYpLmH6b4MIG1i4_a4rZvk5smwl9N24H7eXcxRajB-NdvdrWA-s7BKfNn75F2hBHxUQe23pwwSHKdmbvhhXtBd-FpDsm6JmCJI_gSF6utZvpTItPnw69OBsds1nstGm3N-QcgvTzzrtgybk7z24" />
                                </div>
                                <div className="bg-primary-fixed text-background p-lg rounded-2xl rounded-tr-none font-medium shadow-lg">
                                    <p className="text-body-md">Analyze my recovery data from this week. I've been feeling a bit sluggish on my morning runs.</p>
                                    <div className="mt-sm text-[10px] opacity-70 font-mono-data text-right">USER • 2M AGO</div>
                                </div>
                            </div>

                            <div className="flex gap-md max-w-[80%] animate-bounce-in stagger-2">
                                <div className="w-8 h-8 rounded-full bg-primary-fixed/20 flex items-center justify-center shrink-0">
                                    <span className="material-symbols-outlined text-primary-fixed text-sm" style={{ "fontVariationSettings": "'FILL' 1" } as React.CSSProperties}>psychology</span>
                                </div>
                                <div className="glass-panel border-white/10 p-lg rounded-2xl rounded-tl-none animate-breathing">
                                    <p className="text-body-md text-on-surface mb-md">I detected a slight downward trend in Deep Sleep (N3) cycles between Tuesday and Thursday. This coincides with your late-night caffeine intake noted in the logs.</p>
                                    <div className="p-md bg-white/5 rounded-xl border border-white/10 mb-md cursor-pointer hover:bg-white/10 transition-colors" >
                                        <div className="flex justify-between items-center mb-sm">
                                            <span className="text-xs font-bold uppercase text-on-surface-variant tracking-wider">Sleep Quality Trend</span>
                                            <span className="text-error text-xs">-14%</span>
                                        </div>
                                        <div className="flex items-end gap-1 h-12">
                                            <div className="flex-1 bg-primary-fixed/40 h-[90%] rounded-t-sm transition-all duration-1000 delay-300"></div>
                                            <div className="flex-1 bg-primary-fixed/40 h-[85%] rounded-t-sm transition-all duration-1000 delay-400"></div>
                                            <div className="flex-1 bg-error/40 h-[60%] rounded-t-sm transition-all duration-1000 delay-500"></div>
                                            <div className="flex-1 bg-error/40 h-[55%] rounded-t-sm transition-all duration-1000 delay-600"></div>
                                            <div className="flex-1 bg-primary-fixed h-[80%] rounded-t-sm transition-all duration-1000 delay-700"></div>
                                        </div>
                                    </div>
                                    <p className="text-body-md text-on-surface">Recommendation: <Link href="/workout-library" className="text-primary-fixed font-bold hover:underline">Shift cardio to Zone 2</Link> today and <Link href="/recovery-hub" className="text-primary-fixed font-bold hover:underline">maintain a 9pm digital blackout</Link> to reset cortisol levels.</p>
                                    <div className="mt-sm text-[10px] text-on-surface-variant font-mono-data">ELITE_COACH • 1M AGO</div>
                                </div>
                            </div>
                        </div>

                        <div className="p-xl bg-surface-container-lowest/50 border-t border-white/5 space-y-md">

                            <div className="flex gap-md overflow-x-auto pb-sm custom-scrollbar no-scrollbar">
                                <button className="shrink-0 px-md py-sm rounded-full glass-panel text-xs font-semibold text-on-surface-variant hover:border-primary-fixed hover:text-primary-fixed hover:scale-105 hover:shadow-[0_0_10px_rgba(195,244,0,0.2)] transition-all" >
                                    "Generate a 3-day split for hypertrophy"
                                </button>
                                <button className="shrink-0 px-md py-sm rounded-full glass-panel text-xs font-semibold text-on-surface-variant hover:border-primary-fixed hover:text-primary-fixed hover:scale-105 hover:shadow-[0_0_10px_rgba(195,244,0,0.2)] transition-all" >
                                    "Analyze my recovery data"
                                </button>
                                <button className="shrink-0 px-md py-sm rounded-full glass-panel text-xs font-semibold text-on-surface-variant hover:border-primary-fixed hover:text-primary-fixed hover:scale-105 hover:shadow-[0_0_10px_rgba(195,244,0,0.2)] transition-all" >
                                    "Optimize my macro intake"
                                </button>
                            </div>

                            <div className="relative flex items-center gap-md">
                                <div className="relative flex-1 group">
                                    <input className="w-full bg-black/40 border-b border-white/10 py-md pl-md pr-2xl focus:border-primary-fixed focus:ring-0 focus:shadow-[0_4px_15px_-3px_rgba(195,244,0,0.1)] transition-all outline-none text-body-md placeholder-on-surface-variant/50" placeholder="Command your evolution..." type="text" />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-md">
                                        <button className="text-on-surface-variant hover:text-primary-fixed transition-colors">
                                            <span className="material-symbols-outlined">attach_file</span>
                                        </button>
                                        <button className="p-2 rounded-full bg-primary-fixed/10 hover:bg-primary-fixed/20 transition-all group-focus-within:text-primary-fixed">
                                            <span className="material-symbols-outlined animate-pulse-slow">mic</span>
                                        </button>
                                    </div>
                                </div>
                                <button className="w-14 h-14 rounded-2xl bg-primary-fixed text-background flex items-center justify-center active:scale-90 hover:scale-110 transition-all shadow-[0_0_15px_rgba(195,244,0,0.4)] hover:shadow-[0_0_25px_rgba(195,244,0,0.6)]">
                                    <span className="material-symbols-outlined" style={{ "fontVariationSettings": "'FILL' 1" } as React.CSSProperties}>send</span>
                                </button>
                            </div>
                        </div>
                    </section>
                </main>
            </div>









        </>
    );
}
