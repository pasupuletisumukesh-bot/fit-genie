import Link from 'next/link';

export default function WorkoutLibraryPage() {
    const categories = [
        "Strength Training", "Hypertrophy", "Fat Loss", "Muscle Gain",
        "Athletic Performance", "Mobility", "Recovery", "Beginner",
        "Intermediate", "Advanced", "Home Workouts", "Gym Workouts", "Bodyweight Workouts"
    ];

    const muscleGroups = [
        "Chest", "Back", "Shoulders", "Biceps", "Triceps", "Forearms",
        "Abs", "Obliques", "Quads", "Hamstrings", "Glutes", "Calves",
        "Neck & Traps", "Full Body", "Mobility"
    ];

    const renderWorkoutCard = (title: string, duration: string, level: string, imageSrc: string) => (
        <div className="glass-card rounded-xl overflow-hidden flex flex-col group transition-all duration-300 min-w-[280px] w-[280px] flex-shrink-0 cursor-pointer">
            <div className="aspect-video relative overflow-hidden bg-surface-container-highest">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={imageSrc} alt={title} />
                <div className="absolute top-3 left-3 bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded text-[10px] font-bold tracking-widest">{level.toUpperCase()}</div>
                <button className="absolute bottom-3 right-3 w-10 h-10 bg-surface-container-low/80 backdrop-blur-md rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary-fixed transition-colors">
                    <span className="material-symbols-outlined">favorite</span>
                </button>
            </div>
            <div className="p-stack-md flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <h4 className="font-title-md text-title-md text-on-surface group-hover:text-primary-fixed transition-colors truncate">{title}</h4>
                </div>
                <div className="flex items-center gap-2 mb-stack-md text-on-surface-variant text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">schedule</span>
                    <span>{duration}</span>
                </div>
                <div className="mt-auto flex gap-2">
                    <button className="flex-1 py-3 bg-primary-fixed text-on-primary-fixed rounded-lg font-bold text-label-caps active:scale-95 transition-all text-center">
                        START WORKOUT
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <main className="h-screen flex flex-col overflow-hidden">
                <header className="sticky top-0 w-full h-20 z-40 bg-surface/30 backdrop-blur-xl border-b border-white/10 flex justify-between items-center px-margin-mobile md:px-margin-desktop">
                    <div className="flex items-center gap-md">
                        <h1 className="font-display-lg text-headline-md font-bold text-primary tracking-tighter">Workout Library</h1>
                    </div>
                    <div className="flex items-center gap-lg">
                        <div className="flex items-center gap-sm">
                            <button className="w-10 h-10 rounded-full glass-card flex items-center justify-center relative hover:text-accent transition-colors">
                                <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
                                <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-surface"></span>
                            </button>
                            <button className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:text-accent transition-colors">
                                <span className="material-symbols-outlined text-on-surface-variant">settings</span>
                            </button>
                        </div>
                        <div className="h-8 w-[1px] bg-white/10 hidden sm:block"></div>
                        <div className="flex items-center gap-md cursor-pointer group">
                            <div className="text-right hidden sm:block group-hover:opacity-80 transition-opacity">
                                <p className="text-sm font-bold text-primary leading-none">Alex Rivera</p>
                                <p className="text-[10px] text-accent font-bold uppercase tracking-tighter">Pro Elite Member</p>
                            </div>
                            <img alt="User profile avatar" className="w-10 h-10 rounded-full border-2 border-accent/20 object-cover group-hover:border-accent transition-colors" src="https://lh3.googleusercontent.com/aida/AP1WRLtAIMMHsFnPE2Fn7nkMZ_8ECcayMqbTX2bf1ptPZheGBKIFiQVRBSKULNGMiNaiHQRdA2GIf25WlLOLEolUf5sc--DPeaWIp0-s0cJmYTw8Wy8z5TWCPI4-vOu5b_UxNF1gTdmOsViAzVSuq5W--ly3VtBl0eYt5VZy0M2K85aXoVE0c5_rmphJ1wJsjNAyh5HQcb9ZSeJqu0LW38LeJx7VIvJgg3edtelATKpLnmAYbxI4plG9hMLzp-o" />
                        </div>
                    </div>
                </header>

                <div className="px-margin-mobile md:px-margin-desktop py-lg z-30 border-b border-white/10 space-y-lg relative">
                    <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-lg">
                        <div className="relative w-full xl:w-96">
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                            <input className="w-full bg-surface-container-low border-none rounded-2xl pl-12 pr-4 py-3 text-sm text-on-surface focus:ring-1 focus:ring-accent transition-all" placeholder="Search workouts, programs..." type="text" />
                        </div>
                        <div className="flex items-center gap-md w-full xl:w-auto overflow-x-auto no-scrollbar pb-2 xl:pb-0">
                            <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-accent/10 border border-accent/20 text-accent font-bold text-label-sm whitespace-nowrap hover:bg-accent/20 transition-all ai-pulse">
                                <span className="material-symbols-outlined text-lg">auto_awesome</span>
                                GENERATE AI PROGRAM
                            </button>
                            <button className="px-6 py-3 rounded-2xl bg-accent text-on-primary font-bold text-label-sm uppercase tracking-wider whitespace-nowrap hover:bg-accent/90 transition-all shadow-[0_0_15px_rgba(204,255,0,0.3)]">
                                CREATE CUSTOM WORKOUT
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-sm overflow-x-auto no-scrollbar">
                        <button className="px-6 py-2 rounded-full bg-accent text-on-primary font-bold text-label-sm whitespace-nowrap shadow-[0_0_10px_rgba(204,255,0,0.2)]">ALL WORKOUTS</button>
                        {categories.map((cat, idx) => (
                            <button key={idx} className="px-6 py-2 rounded-full glass-card text-on-surface-variant font-bold text-label-sm whitespace-nowrap hover:text-accent hover:border-accent/30 transition-all">
                                {cat.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex-1 flex overflow-hidden">
                    <aside className="w-72 border-r border-outline-variant/10 p-margin-desktop overflow-y-auto hidden lg:block bg-surface-container-lowest/50 backdrop-blur-md">
                        <div className="space-y-stack-lg">
                            <div>
                                <h3 className="font-label-sm text-label-sm text-primary-fixed mb-4 tracking-widest uppercase">Target Muscle</h3>
                                <div className="space-y-2">
                                    {muscleGroups.map(muscle => (
                                        <label key={muscle} className="flex items-center gap-3 cursor-pointer group">
                                            <input className="w-4 h-4 rounded border-outline-variant bg-transparent text-primary-fixed focus:ring-primary-fixed" type="checkbox" />
                                            <span className="text-body-sm text-on-surface-variant group-hover:text-on-surface transition-colors">{muscle}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    <div className="flex-1 overflow-y-auto p-margin-desktop custom-scrollbar relative z-10">
                        <div className="space-y-12 pb-24 md:pb-8">
                            
                            <section>
                                <div className="flex justify-between items-end mb-6">
                                    <h2 className="text-headline-md font-bold text-primary">Recommended Workouts</h2>
                                    <Link href="#" className="text-primary-fixed text-label-sm hover:underline">VIEW ALL</Link>
                                </div>
                                <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
                                    {renderWorkoutCard("Upper Body Power", "45 min", "Intermediate", "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2000&auto=format&fit=crop")}
                                    {renderWorkoutCard("HIIT Burner", "30 min", "Advanced", "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop")}
                                    {renderWorkoutCard("Core Stability", "20 min", "Beginner", "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2000&auto=format&fit=crop")}
                                </div>
                            </section>

                            <section>
                                <div className="flex justify-between items-end mb-6">
                                    <h2 className="text-headline-md font-bold text-primary">Saved Workouts</h2>
                                    <Link href="#" className="text-primary-fixed text-label-sm hover:underline">VIEW ALL</Link>
                                </div>
                                <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
                                    {renderWorkoutCard("Leg Day Crusher", "60 min", "Advanced", "https://images.unsplash.com/photo-1434596922112-19c563067271?q=80&w=2000&auto=format&fit=crop")}
                                    {renderWorkoutCard("Morning Mobility", "15 min", "Beginner", "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000&auto=format&fit=crop")}
                                </div>
                            </section>

                            <section>
                                <div className="flex justify-between items-end mb-6">
                                    <h2 className="text-headline-md font-bold text-primary">Workout Programs</h2>
                                    <Link href="#" className="text-primary-fixed text-label-sm hover:underline">VIEW ALL</Link>
                                </div>
                                <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
                                    <div className="glass-card rounded-xl overflow-hidden flex flex-col group transition-all duration-300 min-w-[400px] w-[400px] flex-shrink-0 cursor-pointer">
                                        <div className="h-48 relative overflow-hidden bg-surface-container-highest">
                                            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 mix-blend-overlay" src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop" alt="Program" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                                            <div className="absolute bottom-4 left-4 right-4">
                                                <h4 className="font-display-sm text-display-sm text-white font-bold mb-1">8-Week Hypertrophy</h4>
                                                <p className="text-on-surface-variant text-sm">4 days/week • Advanced</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="glass-card rounded-xl overflow-hidden flex flex-col group transition-all duration-300 min-w-[400px] w-[400px] flex-shrink-0 cursor-pointer">
                                        <div className="h-48 relative overflow-hidden bg-surface-container-highest">
                                            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 mix-blend-overlay" src="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2000&auto=format&fit=crop" alt="Program" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                                            <div className="absolute bottom-4 left-4 right-4">
                                                <h4 className="font-display-sm text-display-sm text-white font-bold mb-1">Zero to 5K</h4>
                                                <p className="text-on-surface-variant text-sm">3 days/week • Beginner</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
