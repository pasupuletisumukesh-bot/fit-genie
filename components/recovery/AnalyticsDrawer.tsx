"use client";

import React, { useEffect, useState } from 'react';
import { MuscleData } from './InteractiveBody';

interface AnalyticsDrawerProps {
    muscle: MuscleData | null;
    onClose: () => void;
}

export default function AnalyticsDrawer({ muscle, onClose }: AnalyticsDrawerProps) {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (muscle) {
            setIsOpen(true);
        } else {
            setIsOpen(false);
        }
    }, [muscle]);

    if (!muscle && !isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div 
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300 ${isOpen && muscle ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div 
                className={`fixed top-0 right-0 h-full w-full max-w-md bg-surface-container-lowest border-l border-white/10 shadow-2xl z-[60] transform transition-transform duration-500 ease-out flex flex-col ${isOpen && muscle ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {muscle && (
                    <>
                        <div className="flex justify-between items-center p-6 border-b border-white/5">
                            <div>
                                <h2 className="font-display-lg text-headline-md font-bold text-primary uppercase tracking-wider">{muscle.name}</h2>
                                <p className="text-label-sm text-on-surface-variant">Deep Analytics & Insights</p>
                            </div>
                            <button 
                                onClick={onClose}
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                            
                            {/* Score Row */}
                            <div className="flex items-center gap-6">
                                <div className="relative w-24 h-24 flex items-center justify-center">
                                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                        <circle cx="50" cy="50" r="42" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-white/10" />
                                        <circle 
                                            cx="50" cy="50" r="42" fill="transparent" stroke="currentColor" strokeWidth="8" strokeDasharray="264" 
                                            strokeDashoffset={264 - (muscle.recoveryScore / 100) * 264} strokeLinecap="round"
                                            className={`${muscle.recoveryScore >= 80 ? 'text-primary-fixed' : muscle.recoveryScore >= 60 ? 'text-[yellow]' : 'text-error'}`}
                                            style={{ filter: muscle.recoveryScore >= 80 ? "drop-shadow(0 0 8px rgba(204,255,0,0.5))" : "none" }}
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="font-display-lg text-2xl font-black text-primary">{muscle.recoveryScore}</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="font-label-sm text-on-surface-variant uppercase tracking-widest mb-1">Recovery Score</p>
                                    <p className="text-body-md text-on-surface">{muscle.recommendation}</p>
                                </div>
                            </div>

                            {/* Data Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="glass-card p-4 rounded-xl border border-white/5">
                                    <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">Weekly Volume</p>
                                    <p className="font-mono-data text-xl text-primary">{muscle.weeklyVolume}</p>
                                </div>
                                <div className="glass-card p-4 rounded-xl border border-white/5">
                                    <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">Last Workout</p>
                                    <p className="font-mono-data text-sm text-primary leading-tight">{muscle.lastWorkout}</p>
                                </div>
                            </div>

                            {/* Trend Chart Placeholder */}
                            <div className="glass-card p-4 rounded-xl border border-white/5">
                                <div className="flex justify-between items-center mb-4">
                                    <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Recovery Trend</p>
                                    <span className="text-xs text-primary-fixed font-bold">+14% vs last week</span>
                                </div>
                                <div className="h-24 w-full relative">
                                    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                                        <path d="M0,30 Q25,10 50,20 T100,5" fill="none" stroke="#c3f400" strokeWidth="2" strokeLinecap="round" />
                                        <circle cx="100" cy="5" r="3" fill="#c3f400" className="animate-pulse" />
                                    </svg>
                                </div>
                            </div>

                            {/* Suggested Exercises */}
                            <div>
                                <h3 className="font-label-sm text-on-surface-variant uppercase tracking-widest mb-4">Suggested Exercises</h3>
                                <div className="space-y-3">
                                    {muscle.suggestedExercises.map((ex, i) => (
                                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors cursor-pointer border border-white/5 group">
                                            <span className="font-body-md text-on-surface font-semibold">{ex}</span>
                                            <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary-fixed transition-colors">add_circle</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </>
                )}
            </div>
        </>
    );
}
