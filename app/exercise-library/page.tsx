import Link from 'next/link';

export default function ExerciseLibraryPage() {
    return (
        <>
            

<main className="h-screen flex flex-col overflow-hidden">
<header className="sticky top-0 w-full h-20 z-40 bg-surface/30 backdrop-blur-xl border-b border-white/10 flex justify-between items-center px-margin-mobile md:px-margin-desktop">
    <div className="flex items-center gap-md">
        <h1 className="font-display-lg text-headline-md font-bold text-primary tracking-tighter">Exercise Library</h1>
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
            <input className="w-full bg-surface-container-low border-none rounded-2xl pl-12 pr-4 py-3 text-sm text-on-surface focus:ring-1 focus:ring-accent transition-all" placeholder="Search exercises, muscles, equipment..." type="text" />
        </div>
        <div className="flex items-center gap-md w-full xl:w-auto overflow-x-auto no-scrollbar pb-2 xl:pb-0">
            <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-accent/10 border border-accent/20 text-accent font-bold text-label-sm whitespace-nowrap hover:bg-accent/20 transition-all ai-pulse">
                <span className="material-symbols-outlined text-lg">psychology</span>
                AI FORM ANALYSIS
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-secondary-container/10 border border-secondary-container/20 text-secondary-fixed-dim font-bold text-label-sm whitespace-nowrap hover:bg-secondary-container/20 transition-all">
                <span className="material-symbols-outlined text-lg">favorite</span>
                MUSCLE FATIGUE CHECK
            </button>
            <button className="px-6 py-3 rounded-2xl bg-accent text-on-primary font-bold text-label-sm uppercase tracking-wider whitespace-nowrap hover:bg-accent/90 transition-all shadow-[0_0_15px_rgba(204,255,0,0.3)]">
                CREATE WORKOUT
            </button>
        </div>
    </div>

    <div className="flex items-center gap-sm overflow-x-auto no-scrollbar">
        <button className="px-6 py-2 rounded-full bg-accent text-on-primary font-bold text-label-sm whitespace-nowrap shadow-[0_0_10px_rgba(204,255,0,0.2)]">ALL EXERCISES</button>
        <button className="px-6 py-2 rounded-full glass-card text-on-surface-variant font-bold text-label-sm whitespace-nowrap hover:text-accent hover:border-accent/30 transition-all">STRENGTH</button>
        <button className="px-6 py-2 rounded-full glass-card text-on-surface-variant font-bold text-label-sm whitespace-nowrap hover:text-accent hover:border-accent/30 transition-all">CARDIO</button>
        <button className="px-6 py-2 rounded-full glass-card text-on-surface-variant font-bold text-label-sm whitespace-nowrap hover:text-accent hover:border-accent/30 transition-all">MOBILITY</button>
        <button className="px-6 py-2 rounded-full glass-card text-on-surface-variant font-bold text-label-sm whitespace-nowrap hover:text-accent hover:border-accent/30 transition-all">RECOVERY</button>
    </div>
</div>
<div className="flex-1 flex overflow-hidden">

<aside className="w-72 border-r border-outline-variant/10 p-margin-desktop overflow-y-auto hidden lg:block bg-surface-container-lowest/50 backdrop-blur-md">
<div className="space-y-stack-lg">

<div>
<h3 className="font-label-sm text-label-sm text-primary-fixed mb-4 tracking-widest uppercase">Muscle Group</h3>
<div className="space-y-2">
{["Chest", "Back", "Shoulders", "Biceps", "Triceps", "Forearms", "Abs", "Obliques", "Quads", "Hamstrings", "Glutes", "Calves", "Neck & Traps", "Full Body", "Mobility"].map(muscle => (
<Link href={`/exercise-library?muscle=${muscle.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} key={muscle} className="flex items-center gap-3 cursor-pointer group">
<input className="w-4 h-4 rounded border-outline-variant bg-transparent text-primary-fixed focus:ring-primary-fixed" type="checkbox" checked={muscle === 'Quads'} readOnly />
<span className={`text-body-sm group-hover:text-on-surface transition-colors ${muscle === 'Quads' ? 'text-primary-fixed font-semibold' : 'text-on-surface-variant'}`}>{muscle}</span>
</Link>
))}
</div>
</div>

<div>
<h3 className="font-label-sm text-label-sm text-primary-fixed mb-4 tracking-widest uppercase">Difficulty</h3>
<div className="grid grid-cols-1 gap-2">
<button className="text-left px-3 py-2 rounded text-body-sm border border-outline-variant/30 text-on-surface-variant hover:border-primary-fixed/40 transition-all">Beginner</button>
<button className="text-left px-3 py-2 rounded text-body-sm bg-primary-fixed/10 border border-primary-fixed/30 text-primary-fixed font-semibold">Intermediate</button>
<button className="text-left px-3 py-2 rounded text-body-sm border border-outline-variant/30 text-on-surface-variant hover:border-primary-fixed/40 transition-all">Advanced</button>
</div>
</div>

<div>
<h3 className="font-label-sm text-label-sm text-primary-fixed mb-4 tracking-widest uppercase">Equipment</h3>
<div className="flex flex-wrap gap-2">
<button className="px-3 py-1 bg-surface-container border border-outline-variant/20 rounded text-[10px] font-bold text-on-surface-variant hover:border-primary-fixed transition-all">DUMBBELL</button>
<button className="px-3 py-1 bg-surface-container border border-outline-variant/20 rounded text-[10px] font-bold text-on-surface-variant hover:border-primary-fixed transition-all">BARBELL</button>
<button className="px-3 py-1 bg-primary-fixed/20 border border-primary-fixed/50 rounded text-[10px] font-bold text-primary-fixed">BODYWEIGHT</button>
<button className="px-3 py-1 bg-surface-container border border-outline-variant/20 rounded text-[10px] font-bold text-on-surface-variant hover:border-primary-fixed transition-all">CABLE</button>
</div>
</div>
</div>
</aside>

<div className="flex-1 overflow-y-auto p-margin-desktop custom-scrollbar relative z-10">
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter pb-24 md:pb-8">

<div className="glass-card rounded-xl overflow-hidden flex flex-col group transition-all duration-300">
<div className="aspect-video relative overflow-hidden bg-surface-container-highest">
<img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/AP1WRLufovn8GhePhY6hhi9R8lf-DSVsMg4o0i9Ouh-ydnOFpcEvSiX4IuLfPvd7XkYe9sn98fkN4OlF8kyXrn3st467YFVxI2ex3XgpPws1rHV-jLoWTivf6V0f28qUxxAK_5NoqjOpNW1njJjV2uQjnJogQzjyMbqRsfWUHrTLiMWq7OuVx3tDlCjbZrduojmIT9dgqtsDqZXKZbbhV_0F7v2lEsWHdBBmP_horNjpbtzA5jq_x2tDiv-IEyk" />
<div className="absolute top-3 left-3 bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded text-[10px] font-bold tracking-widest">ADVANCED</div>
<button className="absolute bottom-3 right-3 w-10 h-10 bg-surface-container-low/80 backdrop-blur-md rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary-fixed transition-colors">
<span className="material-symbols-outlined">favorite</span>
</button>
</div>
<div className="p-stack-md flex-1 flex flex-col">
<div className="flex justify-between items-start mb-2">
<h4 className="font-title-md text-title-md text-on-surface group-hover:text-primary-fixed transition-colors">Barbell Back Squat</h4>
<span className="material-symbols-outlined text-on-surface-variant opacity-50 cursor-pointer hover:text-white">more_vert</span>
</div>
<div className="flex flex-wrap gap-2 mb-stack-md">
<span className="text-[10px] font-label-caps text-primary-fixed bg-primary-fixed/10 px-2 py-0.5 rounded">LEGS</span>
<span className="text-[10px] font-label-caps text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded">GLUTES</span>
<span className="text-[10px] font-label-caps text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded">BARBELL</span>
</div>
<div className="mt-auto flex gap-2">
<button className="flex-1 py-3 bg-surface-container-highest/50 border border-outline-variant/30 rounded-lg font-label-caps text-label-caps text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed transition-all active:scale-[0.98] text-center">
                                INSTRUCTIONS
                            </button>
<button className="w-12 h-12 flex items-center justify-center bg-primary-fixed text-on-primary-fixed rounded-lg active:scale-95 transition-transform hover:shadow-[0_0_15px_rgba(204,255,0,0.4)]">
<span className="material-symbols-outlined">add</span>
</button>
</div>
</div>
</div>

<div className="glass-card rounded-xl overflow-hidden flex flex-col group transition-all duration-300">
<div className="aspect-video relative overflow-hidden bg-surface-container-highest">
<img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/AP1WRLvoRNfk_KbfThqkG8ThnWOfPx5qePGw7fubW4Ycp0pdtWmwonF-WgqHK77EzRrET-LN8INmRvoytCw1fyjzntRJUBAmuuMPzbovpTwGU2E7ZYfz8dRpfmP9rb44omaYalOBCuXE6LXp_99II_po8g_huVD3Du74MCycvE2_fyK_jNuut0EulLgM4t9kKJMZshhrPRhQcT6oW_iQkSmqTSb-RCkUWsuP4NB-tfnd90AKmq5DXf5vdg3ULys" />
<div className="absolute top-3 left-3 bg-secondary-container text-on-secondary-container px-3 py-1 rounded text-[10px] font-bold tracking-widest">BEGINNER</div>
</div>
<div className="p-stack-md flex-1 flex flex-col">
<div className="flex justify-between items-start mb-2">
<h4 className="font-title-md text-title-md text-on-surface group-hover:text-primary-fixed transition-colors">Standard Push-Up</h4>
<span className="material-symbols-outlined text-on-surface-variant opacity-50 cursor-pointer hover:text-white">more_vert</span>
</div>
<div className="flex flex-wrap gap-2 mb-stack-md">
<span className="text-[10px] font-label-caps text-primary-fixed bg-primary-fixed/10 px-2 py-0.5 rounded">CHEST</span>
<span className="text-[10px] font-label-caps text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded">ARMS</span>
<span className="text-[10px] font-label-caps text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded">BODYWEIGHT</span>
</div>
<div className="mt-auto flex gap-2">
<button className="flex-1 py-3 bg-surface-container-highest/50 border border-outline-variant/30 rounded-lg font-label-caps text-label-caps text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed transition-all active:scale-[0.98] text-center">
                                INSTRUCTIONS
                            </button>
<button className="w-12 h-12 flex items-center justify-center bg-primary-fixed text-on-primary-fixed rounded-lg active:scale-95 transition-transform hover:shadow-[0_0_15px_rgba(204,255,0,0.4)]">
<span className="material-symbols-outlined">add</span>
</button>
</div>
</div>
</div>

<div className="glass-card rounded-xl overflow-hidden flex flex-col group transition-all duration-300">
<div className="aspect-video relative overflow-hidden bg-surface-container-highest">
<img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida/AP1WRLvkHVnLDQg8fDPLjMoWRyALjIeCPx3ypBhMoe1ChmImvBYwKI7e8OJT3kgJNaGzsCKj0hLyQre8OfVSDCcyg9FKOH3b034t1MRSfJBoZ9j_OutHE-2kLkYQ-cLfDZcQQHVsHnRdQ7FqUnEl0O03SeCtSHcJiWrieTnnsEd888R0fk7WMeZbLenmuA3GZHLJwsylLtTrvoj12Xal7rbMMz-_0CROdcy8rK0CrMpkZ17t-lQomRp2gDOKyn8" />
<div className="absolute top-3 left-3 bg-secondary-fixed-dim text-on-secondary-fixed px-3 py-1 rounded text-[10px] font-bold tracking-widest">INTERMEDIATE</div>
</div>
<div className="p-stack-md flex-1 flex flex-col">
<div className="flex justify-between items-start mb-2">
<h4 className="font-title-md text-title-md text-on-surface group-hover:text-primary-fixed transition-colors">Dumbbell Single Row</h4>
<span className="material-symbols-outlined text-on-surface-variant opacity-50 cursor-pointer hover:text-white">more_vert</span>
</div>
<div className="flex flex-wrap gap-2 mb-stack-md">
<span className="text-[10px] font-label-caps text-primary-fixed bg-primary-fixed/10 px-2 py-0.5 rounded">BACK</span>
<span className="text-[10px] font-label-caps text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded">BICEPS</span>
<span className="text-[10px] font-label-caps text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded">DUMBBELL</span>
</div>
<div className="mt-auto flex gap-2">
<button className="flex-1 py-3 bg-surface-container-highest/50 border border-outline-variant/30 rounded-lg font-label-caps text-label-caps text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed transition-all active:scale-[0.98] text-center">
                                INSTRUCTIONS
                            </button>
<button className="w-12 h-12 flex items-center justify-center bg-primary-fixed text-on-primary-fixed rounded-lg active:scale-95 transition-transform hover:shadow-[0_0_15px_rgba(204,255,0,0.4)]">
<span className="material-symbols-outlined">add</span>
</button>
</div>
</div>
</div>
</div>
</div>
</div>
</main>

<button className="fixed bottom-margin-mobile right-margin-mobile md:bottom-margin-desktop md:right-margin-desktop w-14 h-14 bg-primary-fixed text-on-primary-fixed rounded-full shadow-[0_8px_25px_rgba(204,255,0,0.4)] flex items-center justify-center active:scale-90 transition-all z-50 group" >
<span className="material-symbols-outlined text-[32px]">add</span>
<span className="absolute right-full mr-4 bg-surface-container-highest text-on-surface px-3 py-1 rounded text-label-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">NEW WORKOUT</span>
</button>

<nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface-container-lowest/90 backdrop-blur-lg border-t border-outline-variant/20 flex justify-around items-center py-stack-sm z-50">
<Link href="/" className="flex flex-col items-center gap-1 text-on-surface-variant" >
<span className="material-symbols-outlined">dashboard</span>
<span className="text-[10px] font-label-caps">HOME</span>
</Link>
<Link href="/exercise-library" className="flex flex-col items-center gap-1 text-primary-fixed">
<span className="material-symbols-outlined" style={{"fontVariationSettings":"'FILL' 1"} as React.CSSProperties}>library_books</span>
<span className="text-[10px] font-label-caps">LIBRARY</span>
</Link>
<Link href="/exercise-library" className="flex flex-col items-center gap-1 text-on-surface-variant" >
<span className="material-symbols-outlined">fitness_center</span>
<span className="text-[10px] font-label-caps">WORKOUTS</span>
</Link>
<Link href="/profile" className="flex flex-col items-center gap-1 text-on-surface-variant" >
<span className="material-symbols-outlined">person</span>
<span className="text-[10px] font-label-caps">PROFILE</span>
</Link>
</nav>








        </>
    );
}
