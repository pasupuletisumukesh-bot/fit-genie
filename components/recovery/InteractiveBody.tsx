"use client";

import React, { useState, useEffect } from 'react';

export type FatigueLevel = 'recovered' | 'moderate' | 'high' | 'critical';

export interface MuscleData {
    id: string;
    name: string;
    recoveryScore: number;
    lastTrained: string;
    fatigueLevel: FatigueLevel;
    recommendation: string;
    weeklyVolume: string;
    lastWorkout: string;
    suggestedExercises: string[];
}

interface InteractiveBodyProps {
    muscles: MuscleData[];
    onHover: (muscle: MuscleData | null, event: React.MouseEvent | null) => void;
    onClick: (muscle: MuscleData) => void;
    activeMuscleId: string | null;
}

const FATIGUE_COLORS = {
    'recovered': '#CCFF00', // Green/Lime
    'moderate': '#FFD700', // Yellow
    'high': '#FFA500', // Orange
    'critical': '#FF3333' // Red
};

// Iron Man / Cyberpunk HUD geometric paths mapping exactly to muscle groups
const FRONT_MUSCLES = [
    { id: 'neck-traps', path: "M85 55 L115 55 L125 70 L75 70 Z", name: "Neck & Traps" },
    { id: 'chest', path: "M99 75 L75 75 L70 90 L99 95 Z", name: "Upper Chest (L)" },
    { id: 'chest', path: "M101 75 L125 75 L130 90 L101 95 Z", name: "Upper Chest (R)" },
    { id: 'chest', path: "M99 98 L70 93 L75 110 L99 115 Z", name: "Lower Chest (L)" },
    { id: 'chest', path: "M101 98 L130 93 L125 110 L101 115 Z", name: "Lower Chest (R)" },
    { id: 'abs', path: "M95 120 L105 120 L110 160 L105 170 L95 170 L90 160 Z", name: "Abs" },
    { id: 'obliques', path: "M88 120 L75 115 L80 150 L88 160 Z", name: "Obliques (L)" },
    { id: 'obliques', path: "M112 120 L125 115 L120 150 L112 160 Z", name: "Obliques (R)" },
    { id: 'shoulders', path: "M72 70 L55 80 L50 100 L65 110 L68 90 Z", name: "Left Deltoid" },
    { id: 'shoulders', path: "M128 70 L145 80 L150 100 L135 110 L132 90 Z", name: "Right Deltoid" },
    { id: 'biceps', path: "M63 113 L48 103 L40 135 L55 140 Z", name: "Left Bicep" },
    { id: 'biceps', path: "M137 113 L152 103 L160 135 L145 140 Z", name: "Right Bicep" },
    { id: 'forearms', path: "M53 145 L38 140 L30 180 L45 185 Z", name: "Left Forearm" },
    { id: 'forearms', path: "M147 145 L162 140 L170 180 L155 185 Z", name: "Right Forearm" },
    { id: 'quads', path: "M82 195 L98 210 L90 280 L75 275 L65 220 Z", name: "Left Quad" },
    { id: 'quads', path: "M118 195 L102 210 L110 280 L125 275 L135 220 Z", name: "Right Quad" },
    { id: 'calves', path: "M78 305 L88 307 L85 370 L75 365 Z", name: "Left Calf" },
    { id: 'calves', path: "M122 305 L112 307 L115 370 L125 365 Z", name: "Right Calf" },
];

const BACK_MUSCLES = [
    { id: 'neck-traps', path: "M85 55 L115 55 L125 70 L75 70 Z", name: "Neck & Traps" },
    { id: 'shoulders', path: "M72 70 L55 80 L50 100 L65 110 L68 90 Z", name: "Left Deltoid" },
    { id: 'shoulders', path: "M128 70 L145 80 L150 100 L135 110 L132 90 Z", name: "Right Deltoid" },
    { id: 'back', path: "M99 75 L70 85 L75 125 L99 135 Z", name: "Lats (L)" },
    { id: 'back', path: "M101 75 L130 85 L125 125 L101 135 Z", name: "Lats (R)" },
    { id: 'back', path: "M95 140 L78 130 L85 170 L95 175 Z", name: "Lower Back (L)" },
    { id: 'back', path: "M105 140 L122 130 L115 170 L105 175 Z", name: "Lower Back (R)" },
    { id: 'triceps', path: "M63 113 L48 103 L40 135 L55 140 Z", name: "Left Tricep" },
    { id: 'triceps', path: "M137 113 L152 103 L160 135 L145 140 Z", name: "Right Tricep" },
    { id: 'forearms', path: "M53 145 L38 140 L30 180 L45 185 Z", name: "Left Forearm" },
    { id: 'forearms', path: "M147 145 L162 140 L170 180 L155 185 Z", name: "Right Forearm" },
    { id: 'glutes', path: "M98 180 L80 175 L75 210 L98 220 Z", name: "Left Glute" },
    { id: 'glutes', path: "M102 180 L120 175 L125 210 L102 220 Z", name: "Right Glute" },
    { id: 'hamstrings', path: "M96 225 L75 215 L80 275 L92 280 Z", name: "Left Hamstring" },
    { id: 'hamstrings', path: "M104 225 L125 215 L120 275 L108 280 Z", name: "Right Hamstring" },
    { id: 'calves', path: "M78 305 L88 307 L85 370 L75 365 Z", name: "Left Calf" },
    { id: 'calves', path: "M122 305 L112 307 L115 370 L125 365 Z", name: "Right Calf" },
];

export default function InteractiveBody({ muscles, onHover, onClick, activeMuscleId }: InteractiveBodyProps) {
    const [view, setView] = useState<'front' | 'back'>('front');
    const [isIdle, setIsIdle] = useState(true);

    const muscleMap = muscles.reduce((acc, m) => {
        acc[m.id] = m;
        return acc;
    }, {} as Record<string, MuscleData>);

    // Handle view toggling and idle breathing state
    useEffect(() => {
        let timeout: NodeJS.Timeout;
        if (activeMuscleId) {
            setIsIdle(false);
        } else {
            timeout = setTimeout(() => setIsIdle(true), 2000);
        }
        return () => clearTimeout(timeout);
    }, [activeMuscleId]);

    const activePaths = view === 'front' ? FRONT_MUSCLES : BACK_MUSCLES;

    const renderMusclePolygons = () => {
        return activePaths.map((muscleShape, index) => {
            const data = muscleMap[muscleShape.id];
            if (!data) return null;

            const color = FATIGUE_COLORS[data.fatigueLevel];
            const isActive = activeMuscleId === data.id;
            const isCritical = data.fatigueLevel === 'critical';
            const isHigh = data.fatigueLevel === 'high';

            return (
                <g
                    key={`${muscleShape.id}-${index}`}
                    className="cursor-pointer outline-none"
                    onMouseEnter={(e) => onHover(data, e)}
                    onMouseLeave={() => onHover(null, null)}
                    onClick={() => onClick(data)}
                    style={{ transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}
                >
                    <path
                        d={muscleShape.path}
                        fill={color}
                        fillOpacity={isActive ? 0.6 : isCritical || isHigh ? 0.3 : 0.15}
                        stroke={color}
                        strokeWidth={isActive ? "2" : "1"}
                        className={`transition-all duration-300 origin-center ${isActive ? 'scale-[1.03] drop-shadow-[0_0_15px_var(--tw-shadow-color)]' : 'hover:scale-[1.02] hover:drop-shadow-[0_0_8px_var(--tw-shadow-color)]'}`}
                        style={{
                            filter: `drop-shadow(0 0 8px ${color})`,
                            transformBox: 'fill-box',
                            animation: isCritical && !isActive ? 'pulseOpacity 2s infinite' : undefined,
                        }}
                    />
                    {/* Add subtle internal glowing core for high fatigue */}
                    {(isCritical || isHigh) && !isActive && (
                        <path
                            d={muscleShape.path}
                            fill={color}
                            fillOpacity="0.8"
                            transform="scale(0.8)"
                            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                            className="blur-md opacity-50"
                        />
                    )}
                </g>
            );
        });
    };

    return (
        <div className="relative w-full h-[600px] flex flex-col items-center justify-center overflow-hidden bg-transparent">

            {/* View Toggle Controls */}
            <div className="absolute top-4 right-4 z-30 flex bg-surface-container-high rounded-full p-1 border border-white/5 backdrop-blur-md">
                <button
                    className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all ${view === 'front' ? 'bg-primary-fixed/20 text-primary-fixed border border-primary-fixed/50 shadow-[0_0_10px_rgba(204,255,0,0.2)]' : 'text-on-surface-variant hover:text-white border border-transparent'}`}
                    onClick={() => setView('front')}
                >
                    Front
                </button>
                <button
                    className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all ${view === 'back' ? 'bg-primary-fixed/20 text-primary-fixed border border-primary-fixed/50 shadow-[0_0_10px_rgba(204,255,0,0.2)]' : 'text-on-surface-variant hover:text-white border border-transparent'}`}
                    onClick={() => setView('back')}
                >
                    Back
                </button>
            </div>

            {/* Custom Keyframes for HUD Effects */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes breatheHUD {
                    0%, 100% { transform: translateY(0px) scale(1); }
                    50% { transform: translateY(-4px) scale(1.01); }
                }
                @keyframes pulseOpacity {
                    0%, 100% { opacity: 1; stroke-width: 1; }
                    50% { opacity: 0.4; stroke-width: 0.5; }
                }
                .hud-idle {
                    animation: breatheHUD 6s ease-in-out infinite;
                }
            `}} />

            {/* SVG Biomechanical Canvas */}
            <div className={`relative w-full max-w-[320px] aspect-[1/2.2] transition-transform duration-1000 ${isIdle ? 'hud-idle' : ''}`}>
                <svg
                    viewBox="0 0 200 400"
                    className="w-full h-full drop-shadow-[0_0_20px_rgba(204,255,0,0.05)]"
                    style={{ filter: 'drop-shadow(0 0 30px rgba(0,0,0,0.5))' }}
                >
                    {/* Background Tech Grid / Wireframe HUD Lines */}
                    <g className="opacity-10" stroke="#CCFF00" strokeWidth="0.5" fill="none">
                        <line x1="100" y1="0" x2="100" y2="400" strokeDasharray="4 4" />
                        <line x1="0" y1="200" x2="200" y2="200" strokeDasharray="4 4" />
                        <circle cx="100" cy="200" r="150" />
                        <circle cx="100" cy="200" r="100" />
                    </g>

                    {/* Non-interactive structural joint elements (Exoskeleton Frame) */}
                    <g className="pointer-events-none" stroke="#ffffff" strokeOpacity="0.1" fill="none" strokeWidth="1">
                        {/* Head/Helmet */}
                        <path d="M90 20 L110 20 L115 40 L105 55 L95 55 L85 40 Z" fill="rgba(255,255,255,0.02)" />
                        {/* Eye Visor */}
                        <path d="M92 35 L108 35 L105 40 L95 40 Z" fill="#CCFF00" fillOpacity="0.2" stroke="none" />

                        {/* Central Core / Spine line */}
                        <line x1="100" y1="55" x2="100" y2="170" strokeWidth="1.5" strokeOpacity="0.2" />

                        {view === 'front' ? (
                            <>
                                {/* Pelvis Frame */}
                                <path d="M90 175 L110 175 L115 195 L100 210 L85 195 Z" fill="rgba(255,255,255,0.02)" />
                                {/* Knee Joints */}
                                <path d="M75 282 L90 285 L88 300 L77 298 Z" />
                                <path d="M125 282 L110 285 L112 300 L123 298 Z" />
                                {/* Foot Armor */}
                                <path d="M73 372 L85 375 L80 390 L65 385 Z" />
                                <path d="M127 372 L115 375 L120 390 L135 385 Z" />
                            </>
                        ) : (
                            <>
                                {/* Spine Segments */}
                                <line x1="90" y1="90" x2="110" y2="90" strokeDasharray="2 2" />
                                <line x1="92" y1="110" x2="108" y2="110" strokeDasharray="2 2" />
                                <line x1="95" y1="130" x2="105" y2="130" strokeDasharray="2 2" />
                                {/* Lower Pelvis Frame Back */}
                                <path d="M85 175 L115 175 L100 185 Z" fill="rgba(255,255,255,0.02)" />
                                {/* Back of Knee Joints */}
                                <path d="M78 285 L88 282 L85 295 L75 298 Z" />
                                <path d="M122 285 L112 282 L115 295 L125 298 Z" />
                                {/* Heels */}
                                <path d="M75 370 L85 372 L82 385 L72 380 Z" />
                                <path d="M125 370 L115 372 L118 385 L128 380 Z" />
                            </>
                        )}

                        {/* Connecting Wires / HUD lines */}
                        <path d="M100 55 Q70 80 50 100" strokeDasharray="1 3" />
                        <path d="M100 55 Q130 80 150 100" strokeDasharray="1 3" />
                        <path d="M85 195 Q70 230 75 282" strokeDasharray="1 3" />
                        <path d="M115 195 Q130 230 125 282" strokeDasharray="1 3" />
                    </g>

                    {/* Interactive Muscle Polygons */}
                    {renderMusclePolygons()}
                </svg>

                {/* Cyberpunk Scanner Laser Effect Overlay */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary-fixed to-transparent opacity-30 animate-scan pointer-events-none" style={{
                    animation: 'scanLine 4s linear infinite',
                }} />
                <style dangerouslySetInnerHTML={{
                    __html: `
                    @keyframes scanLine {
                        0% { top: 0%; opacity: 0; }
                        10% { opacity: 0.3; }
                        90% { opacity: 0.3; }
                        100% { top: 100%; opacity: 0; }
                    }
                `}} />
            </div>

            {/* AI Status Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-surface-container/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/5 shadow-2xl">
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse"></span>
                    <span className="text-[10px] font-mono text-primary-fixed uppercase tracking-wider">System Active</span>
                </div>
                <div className="w-px h-3 bg-white/10"></div>
                <span className="text-[10px] text-on-surface-variant font-medium">Scanning Bio-Metrics</span>
            </div>
        </div>
    );
}
