import Link from 'next/link';

export default function SettingsPage() {
    return (
        <>
<header className="sticky top-0 z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop w-full bg-transparent backdrop-blur-xl border-b border-white/10 h-20">
<div className="flex items-center gap-xl">
<h1 className="font-display-lg text-display-lg font-bold text-primary tracking-tighter hidden md:block">Fit Genie</h1>
</div>
<div className="flex items-center gap-md">
<div className="relative hidden lg:block">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
<input className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-on-surface w-64 text-label-sm" placeholder="Search settings..." type="text"/>
</div>
<button className="p-2 hover:bg-white/5 rounded-full transition-colors">
<span className="material-symbols-outlined text-primary">notifications</span>
</button>
<div className="w-10 h-10 rounded-full overflow-hidden border border-white/10">
<img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLt2J8cGkoZC0koLuNIjbqh1GuZM2OnrVay2lhnh-ASU3wuWz-4CF5Ule9xv16Bdns_X6pw_6hbZH_bzswHF2iXx8-PXAfH_vo9yWUkDAKP7PFXKzXlk6yI2NrvSu3VyO9L9ue4km0uLdBlyg0kV7JiSGd6zAXDYu2RuMHmyhgWMx_IWxSMKDB_WEVZ4z4zM3zmwpBsX5VQiHw54DBOzgAVE0MGj-zlRdAC1f44ipbnpvXkiBbmcKL91OWI"/>
</div>
</div>
</header>
<main className="p-lg md:p-xl lg:px-2xl min-h-[calc(100vh-80px)] w-full relative z-10">

<div className="mb-xl">
<h2 className="font-display-lg text-headline-md lg:text-display-lg font-bold text-primary mb-2">System Settings</h2>
<p className="text-on-surface-variant max-w-2xl font-body-md">Configure your elite performance environment and fine-tune your Fit Genie experience.</p>
</div>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">

<div className="lg:col-span-8 glass-card rounded-2xl p-lg">
<div className="flex items-center gap-md mb-lg">
<div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center border border-primary-container/30">
<span className="material-symbols-outlined text-primary-container" style={{"fontVariationSettings":"'FILL' 1"} as React.CSSProperties}>person</span>
</div>
<div>
<h3 className="font-headline-md text-primary">Account Settings</h3>
<p className="text-on-surface-variant text-label-sm">Manage your profile and plan</p>
</div>
</div>
<div className="space-y-lg">
<div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
<div className="space-y-sm">
<label className="text-label-sm text-on-surface-variant ml-1">Email Address</label>
<input className="w-full bg-black/40 border-b border-white/10 text-on-surface py-3 px-1 rounded-sm" type="email" defaultValue="alex.performance@genie.ai"/>
</div>
<div className="space-y-sm">
<label className="text-label-sm text-on-surface-variant ml-1">Password</label>
<div className="relative">
<input className="w-full bg-black/40 border-b border-white/10 text-on-surface py-3 px-1 rounded-sm" type="password" defaultValue="••••••••••••"/>
<button className="absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant">
<span className="material-symbols-outlined text-[18px]">visibility</span>
</button>
</div>
</div>
</div>
<div className="border-t border-white/5 pt-lg mt-lg">
<div className="flex flex-col md:flex-row md:items-center justify-between gap-md bg-white/5 p-lg rounded-xl">
<div>
<div className="flex items-center gap-sm mb-1">
<span className="font-mono-data text-primary-fixed bg-primary-fixed/10 px-2 py-0.5 rounded text-[10px] border border-primary-fixed/20 uppercase tracking-tighter">Current Plan</span>
<span className="font-bold text-primary">Elite Performance Pro</span>
</div>
<p className="text-on-surface-variant text-label-sm">Next billing date: Oct 12, 2024 • $19.99/mo</p>
</div>
<button className="px-md py-2 border border-white/20 text-white rounded-lg font-bold text-label-sm hover:bg-white/5 transition-all">Manage Subscription</button>
</div>
</div>
</div>
</div>

<div className="lg:col-span-4 glass-card rounded-2xl p-lg">
<div className="flex items-center gap-md mb-lg">
<div className="w-12 h-12 rounded-xl bg-secondary-container/10 flex items-center justify-center border border-secondary-container/30">
<span className="material-symbols-outlined text-secondary-fixed-dim">hub</span>
</div>
<h3 className="font-headline-md text-primary">Integrations</h3>
</div>
<div className="space-y-md">
<div className="flex items-center justify-between p-sm hover:bg-white/5 rounded-lg transition-all group">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded-full bg-[#FA4D09]/10 flex items-center justify-center">
<img alt="Strava Logo" className="w-6 h-6" src="https://lh3.googleusercontent.com/aida/AP1WRLvdAW0PgmixzltmggsaMHJsFnWfcOd2lSNJJWj23Qql_aoUwAXLV9UQQaPcON2JGg_lvEPOubn9BhMzHwm5J1SZ-b7Wrl5KIOKFmjjn_LHv8Py2RAgat_LstpyCDrLhfOlcvfbSeU332v5lDcYP8GZYt73ihQkVBlLzLV-vVlmT7MIJcRSSpUc_SHVpxCD_cwWHvtyXA_RKsobE06K9_wfiGR-gItfMNwVfewLzDXu5SM8lsAaUPP1I3tc"/>
</div>
<div>
<p className="text-primary font-bold text-label-sm">Strava</p>
<p className="text-[10px] text-on-surface-variant">Connected</p>
</div>
</div>
<span className="material-symbols-outlined text-primary-container text-[18px]">check_circle</span>
</div>
<div className="flex items-center justify-between p-sm hover:bg-white/5 rounded-lg transition-all group">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
<img alt="Apple Health Logo" className="w-6 h-6" src="https://lh3.googleusercontent.com/aida/AP1WRLvKcdBDrB5QDSRexvOtoi52aoVyl3exptsaeYyIvtEbqBPMYeg8Q6Vg8wnYn0goATGK8NhQK2XXAdw80KFaeE0YtsW_WuSCKLUPwr2OlB6lx1_wJUPXvpa1D-cVF1JKbD-1Aq_k0F7ErO-AjT7ErTz5mRMy7a-X_fdFaqgpLSzFjyN1vPk4ArU7k2QEDuKYYLUo4puJ7ldkGSqTHrCQcFDFgCsybLRGCAt5cVs-mpD_AGrOVymFub1aQPE"/>
</div>
<div>
<p className="text-primary font-bold text-label-sm">Apple Health</p>
<p className="text-[10px] text-on-surface-variant">Syncing 4 metrics</p>
</div>
</div>
<span className="material-symbols-outlined text-primary-container text-[18px]">check_circle</span>
</div>
<div className="flex items-center justify-between p-sm hover:bg-white/5 rounded-lg transition-all group opacity-60 grayscale">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded-full bg-[#00AF91]/10 flex items-center justify-center">
<img alt="Whoop Logo" className="w-6 h-6" src="https://lh3.googleusercontent.com/aida/AP1WRLsYOiLCLK7r8wI5MMbcYcmk2bZg3IhzeQ3hu-mSV_BvefWTpCnfp4NKsC9RfC8v1SKrlQtPzjGSZwIANJ3kmOUgfrOapfMGI1Jn3C_mcYq2DLxxJjkE43As_6G_4l2yhEZxj2BifIa6Z_lz56Cj7dWLFVSH7ogsFG2dLvyqcUgryEvdSe96LBf8127XFPhMJR9j8owN3yWw6aiuZ4ChcdRigCLYUtV5krMI-oW1webthPrM_MJFgQeVTjA"/>
</div>
<div>
<p className="text-primary font-bold text-label-sm">Whoop Strap</p>
<p className="text-[10px] text-on-surface-variant">Not connected</p>
</div>
</div>
<button className="text-label-sm font-bold text-primary-container hover:underline">Link</button>
</div>
</div>
</div>

<div className="lg:col-span-6 glass-card rounded-2xl p-lg relative overflow-hidden">
<div className="flex items-center gap-md mb-lg">
<div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center border border-primary-container/30">
<span className="material-symbols-outlined text-primary-container">notifications_active</span>
</div>
<h3 className="font-headline-md text-primary">Notifications</h3>
</div>
<div className="space-y-lg">
<div className="flex items-start justify-between gap-lg">
<div className="flex-1">
<p className="text-primary font-bold mb-1">AI Coach Insights</p>
<p className="text-on-surface-variant text-label-sm">Real-time biomechanical analysis and form correction alerts during workouts.</p>
</div>
<label className="switch">
<input defaultChecked type="checkbox"/>
<span className="slider"></span>
</label>
</div>
<div className="flex items-start justify-between gap-lg">
<div className="flex-1">
<p className="text-primary font-bold mb-1">Workout Reminders</p>
<p className="text-on-surface-variant text-label-sm">Smart scheduling pings based on your recovery score and daily energy peaks.</p>
</div>
<label className="switch">
<input defaultChecked type="checkbox"/>
<span className="slider"></span>
</label>
</div>
<div className="flex items-start justify-between gap-lg">
<div className="flex-1">
<p className="text-primary font-bold mb-1">Elite Performance Weekly</p>
<p className="text-on-surface-variant text-label-sm">Deep-dive email reports summarizing your metabolic and physiological trends.</p>
</div>
<label className="switch">
<input type="checkbox"/>
<span className="slider"></span>
</label>
</div>
</div>
</div>

<div className="lg:col-span-6 space-y-lg">

<div className="glass-card rounded-2xl p-lg">
<div className="flex items-center justify-between">
<div className="flex items-center gap-md">
<div className="w-12 h-12 rounded-xl bg-error-container/10 flex items-center justify-center border border-error-container/30">
<span className="material-symbols-outlined text-error">security</span>
</div>
<h3 className="font-headline-md text-primary">Privacy &amp; Security</h3>
</div>
<button className="text-on-surface-variant hover:text-primary transition-colors">
<span className="material-symbols-outlined">arrow_forward_ios</span>
</button>
</div>
</div>

<div className="glass-card rounded-2xl p-lg">
<div className="flex items-center gap-md mb-lg">
<div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center border border-primary-container/30">
<span className="material-symbols-outlined text-primary-container">palette</span>
</div>
<h3 className="font-headline-md text-primary">Display &amp; Units</h3>
</div>
<div className="grid grid-cols-2 gap-md">
<div className="bg-black/20 p-md rounded-xl border border-white/5">
<p className="text-on-surface-variant text-[10px] uppercase mb-2 tracking-widest">Interface Theme</p>
<div className="flex gap-2">
<div className="w-6 h-6 rounded-full bg-[#050505] border-2 border-primary-container ring-2 ring-primary-container/20 ring-offset-2 ring-offset-black cursor-pointer"></div>
<div className="w-6 h-6 rounded-full bg-white border border-white/20 cursor-pointer"></div>
<div className="w-6 h-6 rounded-full bg-surface-container-highest border border-white/20 cursor-pointer"></div>
</div>
</div>
<div className="bg-black/20 p-md rounded-xl border border-white/5">
<p className="text-on-surface-variant text-[10px] uppercase mb-2 tracking-widest">Unit System</p>
<div className="flex bg-surface-container-lowest p-1 rounded-lg border border-white/5">
<button className="flex-1 py-1 text-[11px] font-bold bg-primary-container text-on-primary-container rounded">Metric</button>
<button className="flex-1 py-1 text-[11px] font-bold text-on-surface-variant">Imperial</button>
</div>
</div>
</div>
</div>
</div>

<div className="lg:col-span-12 glass-card rounded-2xl p-lg border-error/20 bg-error-container/5 mt-lg">
<div className="flex flex-col md:flex-row items-center justify-between gap-lg">
<div>
<h3 className="font-headline-md text-error mb-1">Danger Zone</h3>
<p className="text-on-surface-variant text-label-sm">Deactivating your account will permanently purge all performance data and neural biometric models.</p>
</div>
<button className="px-lg py-3 border border-error/30 text-error rounded-xl font-bold text-label-sm hover:bg-error/10 transition-all">Deactivate Account</button>
</div>
</div>
</div>

<div className="mt-2xl flex justify-end gap-md">
<button className="px-xl py-4 text-on-surface-variant font-bold hover:text-primary transition-colors">Discard Changes</button>
<button className="px-2xl py-4 bg-primary-container text-on-primary-container font-black rounded-xl primary-btn-glow transition-all hover:scale-105 active:scale-95">Save Preferences</button>
</div>
</main>
<div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-30">
<div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] bg-primary-container/10 blur-[120px] rounded-full"></div>
<div className="absolute bottom-[5%] left-[5%] w-[400px] h-[400px] bg-secondary-container/10 blur-[100px] rounded-full"></div>
</div>


        </>
    );
}
