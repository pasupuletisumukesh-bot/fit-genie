"use client";

import React, { useEffect, useState } from 'react';
import { MuscleData, FatigueLevel } from './InteractiveBody';

interface MuscleTooltipProps {
    muscle: MuscleData | null;
    mouseX: number;
    mouseY: number;
}

const FATIGUE_COLORS = {
    'recovered': 'text-primary-fixed',
    'moderate': 'text-[yellow]',
    'high': 'text-[orange]',
    'critical': 'text-error'
};

export default function MuscleTooltip({ muscle, mouseX, mouseY }: MuscleTooltipProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || !muscle) return null;

    return (
        <div 
            className="fixed z-[100] pointer-events-none"
            style={{ 
                left: mouseX + 20, 
                top: mouseY + 20,
                // Adjust if too close to right/bottom edges
                transform: mouseX > window.innerWidth - 300 ? 'translateX(-100%)' : 'none'
            }}
        >
            <div className="glass-card bg-surface-container-highest/90 p-md rounded-xl border border-white/10 shadow-2xl w-64 backdrop-blur-2xl">
                <div className="flex justify-between items-center mb-2">
                    <h4 className="font-headline-md text-primary font-bold">{muscle.name}</h4>
                    <span className={`font-mono-data font-bold ${FATIGUE_COLORS[muscle.fatigueLevel]}`}>
                        {muscle.recoveryScore}%
                    </span>
                </div>
                
                <div className="space-y-2 mt-4">
                    <div className="flex justify-between">
                        <span className="text-label-sm text-on-surface-variant">Fatigue</span>
                        <span className={`text-label-sm font-bold uppercase ${FATIGUE_COLORS[muscle.fatigueLevel]}`}>
                            {muscle.fatigueLevel}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-label-sm text-on-surface-variant">Last Session</span>
                        <span className="text-label-sm text-on-surface font-semibold">{muscle.lastTrained}</span>
                    </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10">
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Recommendation</p>
                    <p className="text-sm text-primary font-medium leading-tight">
                        {muscle.recommendation}
                    </p>
                </div>
            </div>
        </div>
    );
}
