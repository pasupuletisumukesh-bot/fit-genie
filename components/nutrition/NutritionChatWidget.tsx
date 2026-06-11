import React from 'react';

export default function NutritionChatWidget() {
    return (
        <div className="glass-card rounded-2xl flex flex-col h-full overflow-hidden border border-primary-fixed/20">
            <div className="bg-primary-fixed/10 p-4 border-b border-primary-fixed/20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed shadow-[0_0_15px_rgba(204,255,0,0.5)]">
                    <span className="material-symbols-outlined">psychology</span>
                </div>
                <div>
                    <h3 className="font-bold text-primary-fixed">Nutrition AI Assistant</h3>
                    <p className="text-[10px] text-primary-fixed/80 uppercase tracking-widest font-bold">Online</p>
                </div>
            </div>
            
            <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto custom-scrollbar bg-black/20">
                <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary-fixed/20 flex items-center justify-center flex-shrink-0 text-primary-fixed">
                        <span className="material-symbols-outlined text-sm">psychology</span>
                    </div>
                    <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/10 text-sm text-on-surface">
                        I've analyzed your recent workouts and current macros. How can I optimize your nutrition today?
                    </div>
                </div>
            </div>
            
            <div className="p-4 border-t border-white/5 bg-black/40">
                <div className="flex flex-wrap gap-2 mb-3">
                    <ChatPill text="Optimize my macros today." />
                    <ChatPill text="Generate a vegetarian meal plan." />
                    <ChatPill text="Suggest meals for muscle gain." />
                </div>
                
                <div className="relative">
                    <input 
                        type="text" 
                        placeholder="Ask about your nutrition..." 
                        className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-primary-fixed/50 transition-colors"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-primary-fixed text-on-primary-fixed rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
                        <span className="material-symbols-outlined text-sm">arrow_upward</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

function ChatPill({ text }: { text: string }) {
    return (
        <button className="px-3 py-1.5 bg-white/5 hover:bg-primary-fixed/20 border border-white/10 hover:border-primary-fixed/50 rounded-full text-[10px] text-on-surface-variant hover:text-primary-fixed transition-all truncate max-w-[200px]">
            {text}
        </button>
    );
}
