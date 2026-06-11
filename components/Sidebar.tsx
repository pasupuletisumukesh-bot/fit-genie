'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NAV_ITEMS = [
    { name: 'Dashboard', path: '/', icon: 'grid_view', mobileIcon: 'dashboard' },
    { name: 'AI Coach', path: '/ai-coach', icon: 'psychology' },
    { name: 'Workouts', path: '/workout-library', icon: 'fitness_center' },
    { name: 'Exercise Library', path: '/exercise-library', icon: 'menu_book' },
    { name: 'Nutrition Hub', path: '/nutrition-hub', icon: 'restaurant' },
    { name: 'Recovery Hub', path: '/recovery-hub', icon: 'bolt' },
    { name: 'Advanced Analytics', path: '/advanced-analytics', icon: 'monitoring' },
    { name: 'Profile', path: '/profile', icon: 'person' },
    { name: 'Settings', path: '/settings', icon: 'settings' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="fixed left-0 top-0 h-screen w-64 hidden md:flex flex-col z-50 bg-surface/10 backdrop-blur-xl border-r border-white/10 py-lg px-md space-y-sm">
                <div className="flex items-center px-6 py-8">
                    <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(204,255,0,0.3)] transition-all duration-500">
                        <span className="material-symbols-outlined text-on-primary-fixed text-lg" style={{"fontVariationSettings":"'FILL' 1"} as React.CSSProperties}>bolt</span>
                    </div>
                    <div className="ml-4 flex flex-col">
                        <span className="font-headline-md text-headline-md font-bold text-primary tracking-tighter leading-none">Fit Genie</span>
                        <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest mt-1">AI Elite Performance</span>
                    </div>
                </div>
                
                <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.path || (item.path !== '/' && pathname?.startsWith(item.path));
                        return (
                            <Link 
                                key={item.path}
                                href={item.path}
                                className={`flex items-center p-3 rounded-xl font-medium transition-all duration-300 group active:scale-95 ${
                                    isActive 
                                    ? 'text-primary-fixed font-bold active-glow bg-primary-fixed/10' 
                                    : 'text-on-surface-variant hover:bg-white/5 hover:text-primary hover:shadow-[0_0_15px_rgba(204,255,0,0.1)]'
                                }`}
                            >
                                <span className={`material-symbols-outlined group-hover:scale-110 transition-transform ${isActive ? 'text-glow' : ''}`} style={isActive ? {"fontVariationSettings":"'FILL' 1"} as React.CSSProperties : {}}>
                                    {item.icon}
                                </span>
                                <span className="ml-4 font-label-sm text-label-sm">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="pt-4 border-t border-white/10 space-y-2 mt-auto shrink-0">
                    <button className="w-full py-3 px-4 rounded-xl bg-primary-fixed text-on-primary-fixed font-bold text-label-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(204,255,0,0.5)] active:scale-95 mb-4 uppercase tracking-wider">
                        Upgrade to Pro
                    </button>
                    <Link className="flex items-center p-3 rounded-xl text-on-surface-variant font-medium transition-all duration-200 hover:bg-white/5 hover:text-primary active:scale-95 group" href="/settings">
                        <span className="material-symbols-outlined group-hover:scale-110 transition-transform">help_outline</span>
                        <span className="ml-4 font-label-sm text-label-sm">Support</span>
                    </Link>
                    <Link className="flex items-center p-3 rounded-xl text-on-surface-variant font-medium transition-all duration-200 hover:bg-white/5 hover:text-error active:scale-95 group" href="/settings">
                        <span className="material-symbols-outlined group-hover:scale-110 transition-transform">logout</span>
                        <span className="ml-4 font-label-sm text-label-sm">Logout</span>
                    </Link>
                </div>
            </aside>

            {/* Mobile Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 w-full h-16 glass-card border-none flex justify-around items-center px-4 z-50 bg-surface-container-low/90 backdrop-blur-xl border-t border-white/5">
                {[
                    NAV_ITEMS[0], // Dashboard
                    NAV_ITEMS[2], // Workouts
                ].map((item) => {
                    const isActive = pathname === item.path || (item.path !== '/' && pathname?.startsWith(item.path));
                    return (
                        <Link key={item.path} href={item.path} className={`flex flex-col items-center ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}>
                            <span className="material-symbols-outlined text-2xl" style={isActive ? {"fontVariationSettings":"'FILL' 1"} as React.CSSProperties : {}}>
                                {item.mobileIcon || item.icon}
                            </span>
                            <span className="text-[10px] uppercase font-bold mt-1">{item.name.split(' ')[0]}</span>
                        </Link>
                    );
                })}

                <div className="relative -top-6">
                    <button className="w-14 h-14 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center shadow-lg primary-glow">
                        <span className="material-symbols-outlined text-3xl" style={{"fontVariationSettings":"'FILL' 1"} as React.CSSProperties}>add</span>
                    </button>
                </div>

                {[
                    NAV_ITEMS[5], // Recovery Hub
                    NAV_ITEMS[7], // Profile
                ].map((item) => {
                    const isActive = pathname === item.path || (item.path !== '/' && pathname?.startsWith(item.path));
                    return (
                        <Link key={item.path} href={item.path} className={`flex flex-col items-center ${isActive ? 'text-primary-container' : 'text-on-surface-variant'}`}>
                            <span className="material-symbols-outlined text-2xl" style={isActive ? {"fontVariationSettings":"'FILL' 1"} as React.CSSProperties : {}}>
                                {item.mobileIcon || item.icon}
                            </span>
                            <span className="text-[10px] uppercase font-bold mt-1">{item.name.split(' ')[0]}</span>
                        </Link>
                    );
                })}
            </nav>
        </>
    );
}
