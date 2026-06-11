"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import ScoreRing from '@/components/recovery/ScoreRing';
import InteractiveBody, { MuscleData } from '@/components/recovery/InteractiveBody';
import MuscleTooltip from '@/components/recovery/MuscleTooltip';
import AnalyticsDrawer from '@/components/recovery/AnalyticsDrawer';

const MOCK_MUSCLES: MuscleData[] = [
    { id: 'chest', name: 'Chest', recoveryScore: 92, lastTrained: 'Yesterday', fatigueLevel: 'recovered', recommendation: 'Ready for high intensity hypertrophy.', weeklyVolume: '12 sets', lastWorkout: 'Push Day Alpha', suggestedExercises: ['Incline Dumbbell Press', 'Cable Crossovers'] },
    { id: 'back', name: 'Lats & Rhomboids', recoveryScore: 68, lastTrained: '2 days ago', fatigueLevel: 'moderate', recommendation: 'Moderate volume recommended.', weeklyVolume: '14 sets', lastWorkout: 'Pull Day Beta', suggestedExercises: ['Pull-ups', 'Barbell Rows'] },
    { id: 'shoulders', name: 'Shoulders', recoveryScore: 85, lastTrained: '2 days ago', fatigueLevel: 'recovered', recommendation: 'Optimal for heavy pressing.', weeklyVolume: '10 sets', lastWorkout: 'Push Day Alpha', suggestedExercises: ['Overhead Press', 'Lateral Raises'] },
    { id: 'biceps', name: 'Biceps', recoveryScore: 95, lastTrained: '3 days ago', fatigueLevel: 'recovered', recommendation: 'Fully recovered.', weeklyVolume: '8 sets', lastWorkout: 'Pull Day Beta', suggestedExercises: ['Preacher Curls', 'Hammer Curls'] },
    { id: 'triceps', name: 'Triceps', recoveryScore: 78, lastTrained: 'Yesterday', fatigueLevel: 'moderate', recommendation: 'Light isolation work only.', weeklyVolume: '10 sets', lastWorkout: 'Push Day Alpha', suggestedExercises: ['Tricep Pushdowns'] },
    { id: 'forearms', name: 'Forearms', recoveryScore: 90, lastTrained: '2 days ago', fatigueLevel: 'recovered', recommendation: 'Ready.', weeklyVolume: '4 sets', lastWorkout: 'Pull Day Beta', suggestedExercises: ['Farmer Walks'] },
    { id: 'abs', name: 'Abdominals', recoveryScore: 100, lastTrained: '4 days ago', fatigueLevel: 'recovered', recommendation: 'Ready for direct core work.', weeklyVolume: '6 sets', lastWorkout: 'Full Body Core', suggestedExercises: ['Cable Crunches', 'Leg Raises'] },
    { id: 'obliques', name: 'Obliques', recoveryScore: 98, lastTrained: '4 days ago', fatigueLevel: 'recovered', recommendation: 'Ready.', weeklyVolume: '4 sets', lastWorkout: 'Full Body Core', suggestedExercises: ['Russian Twists'] },
    { id: 'quads', name: 'Quadriceps', recoveryScore: 82, lastTrained: '3 days ago', fatigueLevel: 'recovered', recommendation: 'Ready for heavy squats.', weeklyVolume: '16 sets', lastWorkout: 'Leg Hypertrophy Session', suggestedExercises: ['Leg Press', 'Hack Squat', 'Bulgarian Split Squat'] },
    { id: 'hamstrings', name: 'Hamstrings', recoveryScore: 55, lastTrained: 'Yesterday', fatigueLevel: 'high', recommendation: 'Avoid heavy deadlifts for 24 hours.', weeklyVolume: '12 sets', lastWorkout: 'Posterior Chain Max', suggestedExercises: ['Light Leg Curls'] },
    { id: 'glutes', name: 'Glutes', recoveryScore: 65, lastTrained: 'Yesterday', fatigueLevel: 'moderate', recommendation: 'Active recovery recommended.', weeklyVolume: '14 sets', lastWorkout: 'Posterior Chain Max', suggestedExercises: ['Glute Bridges (Bodyweight)'] },
    { id: 'calves', name: 'Calves', recoveryScore: 40, lastTrained: 'Today', fatigueLevel: 'critical', recommendation: 'Critical fatigue. Complete rest required.', weeklyVolume: '18 sets', lastWorkout: 'Lower Body Endurance', suggestedExercises: ['Rest', 'Foam Rolling'] },
    { id: 'neck-traps', name: 'Neck & Traps', recoveryScore: 88, lastTrained: '2 days ago', fatigueLevel: 'recovered', recommendation: 'Ready for heavy shrugs.', weeklyVolume: '6 sets', lastWorkout: 'Pull Day Beta', suggestedExercises: ['Dumbbell Shrugs'] },
];

export default function RecoveryHubPage() {
    const [hoveredMuscle, setHoveredMuscle] = useState<MuscleData | null>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [selectedMuscle, setSelectedMuscle] = useState<MuscleData | null>(null);

    const handleHover = (muscle: MuscleData | null, e: React.MouseEvent | null) => {
        setHoveredMuscle(muscle);
        if (e) {
            setMousePos({ x: e.clientX, y: e.clientY });
        }
    };

    return (
        <>
            <MuscleTooltip muscle={hoveredMuscle} mouseX={mousePos.x} mouseY={mousePos.y} />
            <AnalyticsDrawer muscle={selectedMuscle} onClose={() => setSelectedMuscle(null)} />

            <main className="flex-1 min-h-screen w-full relative z-10">
                <header className="sticky top-0 z-40 flex justify-between items-center px-margin-mobile md:px-margin-desktop w-full h-20 bg-transparent backdrop-blur-xl border-b border-white/10">
                    <div className="flex items-center gap-md">
                        <span className="material-symbols-outlined text-primary-fixed md:hidden">menu</span>
                        <h2 className="font-display-lg text-headline-md md:text-display-lg font-bold text-primary">Recovery Hub</h2>
                    </div>
                    <div className="flex items-center gap-lg">
                        <div className="hidden md:flex bg-surface-container-high px-4 py-2 rounded-full items-center gap-sm">
                            <span className="material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
                            <input className="bg-transparent border-none focus:ring-0 text-on-surface text-body-md w-48" placeholder="Search biometrics..." type="text" />
                        </div>
                        <div className="flex gap-md">
                            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">notifications</span>
                            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">settings</span>
                            <div className="w-10 h-10 rounded-full overflow-hidden border border-primary-container/30">
                                <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLufx7aT3wjS2LSmT5PG9360Pl_-YQP5HKwDHidT_Kaj5U00-SleobZ6WOLKLls9Upn98d1-aQo8ulRqfAzmfIVVxgVKcrvp6vSWmUBNFvfXQqVu2l8EGNNh_y7-BpjbOIUS-PKaf7pKgP3ZOh83sJFYIOhVJJC2_127oslPIUJb8CeVhgAUG58Ku11dXpaIYMJb7wY5zg3xRzhO9uYsbfua9CbqXUNP0VOwIpB3sXRAldkiQnOyikqdKg" />
                            </div>
                        </div>
                    </div>
                </header>

                <section className="p-margin-mobile md:p-margin-desktop max-w-[1440px] mx-auto space-y-gutter pb-24">
                    
                    {/* Top Row: Global Readiness & Forecast */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
                        {/* Main Score Ring */}
                        <div className="lg:col-span-4 glass-card p-lg rounded-2xl flex flex-col items-center justify-center relative overflow-hidden">
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-container/10 rounded-full blur-3xl"></div>
                            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-4">Daily Recovery Score</h3>
                            <Link className="absolute top-4 right-4 text-primary-fixed hover:text-primary transition-colors flex items-center gap-1 group" href="/advanced-analytics">
                                <span className="text-[10px] font-bold uppercase tracking-tighter">Analyze Trends</span>
                                <span className="material-symbols-outlined text-[14px] group-hover:translate-x-0.5 transition-transform">trending_up</span>
                            </Link>
                            
                            <div className="my-4">
                                <ScoreRing score={85} size={220} strokeWidth={16} />
                            </div>
                        </div>

                        {/* Recovery Forecast Card */}
                        <div className="lg:col-span-8 glass-card p-lg rounded-2xl flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-lg">
                                <div>
                                    <h3 className="font-headline-md text-headline-md text-primary mb-2">Recovery Forecast</h3>
                                    <p className="text-on-surface-variant text-body-md max-w-md">Your nervous system is well-rested, but localized hamstring fatigue requires attention.</p>
                                </div>
                                <div className="bg-primary-container/20 px-4 py-2 rounded-full border border-primary-container/30 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-primary-fixed pulse-dot"></span>
                                    <span className="font-label-sm text-label-sm text-primary-fixed font-bold">READY FOR MAX EFFORT</span>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                                <div className="bg-surface-container-low p-md rounded-xl border border-white/5 flex flex-col">
                                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Tomorrow</p>
                                    <span className="font-display-lg text-3xl font-black text-primary mb-1">96%</span>
                                    <p className="text-[12px] text-on-surface-variant">Predicted Readiness</p>
                                </div>
                                <div className="bg-surface-container-low p-md rounded-xl border border-white/5 flex flex-col">
                                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">In 48 Hours</p>
                                    <span className="font-display-lg text-3xl font-black text-primary mb-1">100%</span>
                                    <p className="text-[12px] text-on-surface-variant">Predicted Readiness</p>
                                </div>
                                <div className="bg-surface-container-low p-md rounded-xl border border-white/5 flex flex-col">
                                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Expected Full Recovery</p>
                                    <span className="font-display-lg text-3xl font-black text-primary mb-1">16 Hrs</span>
                                    <p className="text-[12px] text-on-surface-variant">Based on HRV & Sleep</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Middle Core: Interactive Body & AI Engine */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
                        
                        {/* Interactive Body Column */}
                        <div className="lg:col-span-7 glass-card p-0 rounded-2xl overflow-hidden min-h-[650px] relative flex flex-col border border-white/10">
                            <div className="absolute top-6 left-6 z-30">
                                <h3 className="font-headline-md text-headline-md text-primary mb-1">Muscle Fatigue Map</h3>
                                <p className="text-xs text-on-surface-variant">Hover for quick stats. Click for deep analytics.</p>
                            </div>
                            <div className="absolute bottom-6 left-6 z-30 flex flex-col gap-2">
                                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full shadow-[0_0_8px_#CCFF00]" style={{ backgroundColor: '#CCFF00' }}></span><span className="text-xs font-bold text-white uppercase tracking-widest">Recovered</span></div>
                                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full shadow-[0_0_8px_#FFD700]" style={{ backgroundColor: '#FFD700' }}></span><span className="text-xs font-bold text-white uppercase tracking-widest">Moderate</span></div>
                                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full shadow-[0_0_8px_#FFA500]" style={{ backgroundColor: '#FFA500' }}></span><span className="text-xs font-bold text-white uppercase tracking-widest">High Fatigue</span></div>
                                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full shadow-[0_0_8px_#FF3333]" style={{ backgroundColor: '#FF3333' }}></span><span className="text-xs font-bold text-white uppercase tracking-widest">Critical</span></div>
                            </div>

                            <InteractiveBody 
                                muscles={MOCK_MUSCLES} 
                                onHover={handleHover} 
                                onClick={(muscle) => setSelectedMuscle(muscle)} 
                                activeMuscleId={selectedMuscle?.id || null}
                            />
                        </div>

                        {/* Right Column: AI Engine & Timeline */}
                        <div className="lg:col-span-5 flex flex-col gap-gutter">
                            
                            {/* AI Engine Insights */}
                            <div className="glass-card p-lg rounded-2xl flex-1 border border-primary-fixed/20 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed/5 rounded-bl-full pointer-events-none"></div>
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="material-symbols-outlined text-primary-fixed text-3xl ai-pulse">psychology</span>
                                    <h3 className="font-headline-md text-headline-md text-primary">AI Recovery Engine</h3>
                                </div>
                                
                                <div className="space-y-4">
                                    <div className="bg-white/5 p-4 rounded-xl border-l-2 border-primary-fixed hover:bg-white/10 transition-colors">
                                        <p className="text-sm text-on-surface">"Posterior chain recovery has improved by 14% compared to last week."</p>
                                    </div>
                                    <div className="bg-error/10 p-4 rounded-xl border-l-2 border-error hover:bg-error/20 transition-colors">
                                        <p className="text-sm text-on-surface">"Lower back and hamstring fatigue remains elevated. Avoid heavy deadlifts for 24 hours."</p>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-xl border-l-2 border-primary-fixed hover:bg-white/10 transition-colors">
                                        <p className="text-sm text-on-surface">"Optimal training recommendation: Upper Push Strength Session."</p>
                                        <Link href="/workout-library" className="mt-3 inline-block bg-primary-fixed text-on-primary-fixed px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform">Start Upper Push</Link>
                                    </div>
                                </div>
                            </div>

                            {/* Recovery Timeline */}
                            <div className="glass-card p-lg rounded-2xl border border-white/5">
                                <h3 className="font-headline-md text-headline-md text-primary mb-6">Recovery Timeline</h3>
                                
                                <div className="relative border-l border-white/10 ml-3 space-y-6">
                                    
                                    <div className="relative pl-6">
                                        <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-surface border-2 border-white/20"></span>
                                        <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Yesterday</p>
                                        <div className="flex items-center gap-2">
                                            <span className="font-mono-data font-bold text-primary">76%</span>
                                            <span className="text-sm text-on-surface-variant">Moderate Fatigue</span>
                                        </div>
                                    </div>

                                    <div className="relative pl-6">
                                        <span className="absolute -left-2 top-1 w-4 h-4 rounded-full bg-primary-fixed shadow-[0_0_10px_#CCFF00]"></span>
                                        <p className="text-[10px] text-primary-fixed font-bold uppercase tracking-widest mb-1">Today</p>
                                        <div className="flex items-center gap-2">
                                            <span className="font-mono-data font-bold text-primary text-xl text-glow">85%</span>
                                            <span className="text-sm text-primary-fixed font-bold">Optimal Readiness</span>
                                        </div>
                                    </div>

                                    <div className="relative pl-6">
                                        <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-surface border-2 border-white/20"></span>
                                        <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Tomorrow</p>
                                        <div className="flex items-center gap-2">
                                            <span className="font-mono-data font-bold text-primary">96%</span>
                                            <span className="text-sm text-on-surface-variant">Peak Condition Expected</span>
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </section>
            </main>

            <button className="fixed bottom-8 right-8 w-14 h-14 bg-primary-fixed text-on-primary-fixed rounded-full shadow-[0_0_30px_rgba(204,255,0,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50" title="Log Activity or AI Assessment">
                <span className="material-symbols-outlined">add</span>
            </button>
        </>
    );
}
