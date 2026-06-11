"use client";

import React, { useState } from 'react';

export default function FoodScannerFAB() {
    const [isScanning, setIsScanning] = useState(false);
    const [result, setResult] = useState<null | any>(null);

    const handleScan = () => {
        setIsScanning(true);
        // Simulate AI analysis delay
        setTimeout(() => {
            setIsScanning(false);
            setResult({
                name: "Grilled Chicken Bowl",
                cals: 620,
                p: "48g",
                c: "52g",
                f: "18g"
            });
        }, 2000);
    };

    return (
        <>
            <button 
                onClick={() => !result && handleScan()}
                className="fixed bottom-24 right-lg w-14 h-14 bg-secondary-fixed text-on-secondary-fixed rounded-full shadow-[0_0_20px_rgba(153,204,255,0.4)] flex items-center justify-center z-50 transition-all hover:scale-110 active:scale-95 group"
            >
                <span className="material-symbols-outlined text-2xl group-hover:animate-pulse">center_focus_strong</span>
            </button>

            {/* Simulated Modal */}
            {(isScanning || result) && (
                <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="glass-card w-full max-w-sm rounded-2xl p-lg relative overflow-hidden animate-fade-rise">
                        <button 
                            onClick={() => { setIsScanning(false); setResult(null); }}
                            className="absolute top-4 right-4 text-on-surface-variant hover:text-white"
                        >
                            <span className="material-symbols-outlined">close</span>
                        </button>
                        
                        {isScanning ? (
                            <div className="py-8 flex flex-col items-center justify-center">
                                <div className="w-16 h-16 border-4 border-white/10 border-t-secondary-fixed rounded-full animate-spin mb-4"></div>
                                <h3 className="font-bold text-lg animate-pulse text-secondary-fixed">Analyzing Food...</h3>
                                <p className="text-xs text-on-surface-variant mt-2">Estimating macros via computer vision</p>
                            </div>
                        ) : result ? (
                            <div className="py-4">
                                <div className="flex items-center gap-2 mb-6 text-secondary-fixed">
                                    <span className="material-symbols-outlined">check_circle</span>
                                    <h3 className="font-bold text-label-sm tracking-widest uppercase">Scan Complete</h3>
                                </div>
                                
                                <h2 className="text-2xl font-bold text-white mb-1">{result.name}</h2>
                                <p className="text-secondary-fixed font-mono-data text-xl mb-6">{result.cals} kcal</p>
                                
                                <div className="space-y-3 mb-8">
                                    <MacroRow label="Protein" val={result.p} />
                                    <MacroRow label="Carbs" val={result.c} />
                                    <MacroRow label="Fat" val={result.f} />
                                </div>
                                
                                <button 
                                    onClick={() => { setIsScanning(false); setResult(null); }}
                                    className="w-full py-3 bg-secondary-fixed text-on-secondary-fixed font-bold rounded-xl active:scale-95 transition-all shadow-[0_0_15px_rgba(153,204,255,0.3)]"
                                >
                                    Log to Diary
                                </button>
                            </div>
                        ) : null}
                    </div>
                </div>
            )}
        </>
    );
}

function MacroRow({ label, val }: { label: string, val: string }) {
    return (
        <div className="flex justify-between items-center py-2 border-b border-white/5">
            <span className="text-sm text-on-surface-variant font-medium">{label}</span>
            <span className="text-sm font-bold text-white">{val}</span>
        </div>
    );
}
