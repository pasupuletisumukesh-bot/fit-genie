"use client";

import React, { useEffect, useState } from 'react';

interface ScoreRingProps {
    score: number;
    size?: number;
    strokeWidth?: number;
    className?: string;
}

export default function ScoreRing({ score, size = 180, strokeWidth = 12, className = "" }: ScoreRingProps) {
    const [animatedScore, setAnimatedScore] = useState(0);
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

    useEffect(() => {
        // Trigger animation on mount
        const timer = setTimeout(() => {
            setAnimatedScore(score);
        }, 100);
        return () => clearTimeout(timer);
    }, [score]);

    // Determine label based on score
    let label = "OPTIMAL";
    let colorClass = "text-primary-fixed";
    if (score < 60) {
        label = "CRITICAL";
        colorClass = "text-error";
    } else if (score < 80) {
        label = "MODERATE";
        colorClass = "text-[orange]"; // Wait, using an orange hex or class
    }

    return (
        <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="transform -rotate-90"
            >
                {/* Background Ring */}
                <circle
                    className="text-white/5"
                    strokeWidth={strokeWidth}
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
                {/* Progress Ring */}
                <circle
                    className={`${colorClass} transition-all duration-1000 ease-out`}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                    style={{
                        filter: score >= 80 ? "drop-shadow(0 0 12px rgba(204,255,0,0.5))" : "none"
                    }}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`font-display-lg font-black ${score >= 80 ? 'text-primary text-glow' : 'text-white'}`} style={{ fontSize: size * 0.35, lineHeight: 1 }}>
                    {Math.round(animatedScore)}
                </span>
                <span className={`font-label-sm text-label-sm font-bold mt-1 ${colorClass}`}>
                    {label}
                </span>
            </div>
        </div>
    );
}
