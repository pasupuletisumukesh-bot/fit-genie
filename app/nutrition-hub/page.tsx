import Link from 'next/link';
import NutritionScore from '@/components/nutrition/NutritionScore';
import MacroRings from '@/components/nutrition/MacroRings';
import AIInsightsPanel from '@/components/nutrition/AIInsightsPanel';
import MealRecommendation from '@/components/nutrition/MealRecommendation';
import WeightForecastChart from '@/components/nutrition/WeightForecastChart';
import SmartDeficiency from '@/components/nutrition/SmartDeficiency';
import GroceryGenerator from '@/components/nutrition/GroceryGenerator';
import MealTiming from '@/components/nutrition/MealTiming';
import FoodScannerFAB from '@/components/nutrition/FoodScannerFAB';
import NutritionChatWidget from '@/components/nutrition/NutritionChatWidget';

export default function NutritionHubPage() {
    return (
        <>
            <main className="min-h-screen relative w-full overflow-x-hidden">
                <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-xl border-b border-white/10 flex justify-between items-center px-lg py-md">
                    <div className="flex items-center gap-md flex-1 max-w-xl">
                        <div className="relative w-full">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                            <input className="w-full bg-black/40 border-none rounded-full py-2 pl-10 pr-12 text-sm focus:ring-1 focus:ring-primary-fixed text-on-surface transition-all" placeholder="Search food database..." type="text" />
                        </div>
                    </div>
                    <div className="flex items-center gap-lg">
                        <button className="material-symbols-outlined text-on-surface-variant hover:text-primary-fixed transition-all">notifications</button>
                        <button className="material-symbols-outlined text-on-surface-variant hover:text-primary-fixed transition-all">settings</button>
                        <div className="w-10 h-10 rounded-full border border-primary-fixed/20 overflow-hidden">
                            <img alt="Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AP1WRLuPhYCsvQs3oug1YG7hC9UHRGkUisMHAKZz9AoYC_4scp_RY7sZiegS7gTm0_jGelC6FZLe701xXgE0ObFb18OLVVFphSO4jSKT5GzL9z58uYry69abCx_j08WAtDk4ulT4-cqROgZEhlgUA1znL7uSlUZULw6-gNVNEfBlXPI95S52GWqbfVE56pP7ZkKG-9vDvewSsF8jogJ-O1WDgoyjASd8MmCzmc9l3XmRgb0eaGs5lZdh-utLgN8" />
                        </div>
                    </div>
                </header>

                <div className="pt-8 px-margin-desktop pb-32">
                    
                    {/* Header Section: Score & Macro Rings */}
                    <section className="grid grid-cols-12 gap-lg mb-lg animate-fade-rise">
                        <div className="col-span-12 lg:col-span-3">
                            <NutritionScore />
                        </div>
                        <div className="col-span-12 lg:col-span-9 flex items-center bg-black/20 rounded-2xl p-lg border border-white/5">
                            <MacroRings />
                        </div>
                    </section>

                    {/* Middle Dashboard Grid */}
                    <section className="grid grid-cols-12 gap-lg mb-lg animate-fade-rise" style={{ animationDelay: '0.1s' }}>
                        
                        {/* Left Column: Recommendations & Deficiencies */}
                        <div className="col-span-12 lg:col-span-4 flex flex-col gap-lg">
                            <div className="h-[380px]">
                                <MealRecommendation />
                            </div>
                            <div className="flex-1 min-h-[220px]">
                                <SmartDeficiency />
                            </div>
                        </div>
                        
                        {/* Center Column: Forecast & Groceries */}
                        <div className="col-span-12 lg:col-span-5 flex flex-col gap-lg">
                            <div className="h-[280px]">
                                <WeightForecastChart />
                            </div>
                            <div className="flex-1 min-h-[320px]">
                                <GroceryGenerator />
                            </div>
                        </div>

                        {/* Right Column: AI Insights & Meal Timing */}
                        <div className="col-span-12 lg:col-span-3 flex flex-col gap-lg">
                            <div className="min-h-[320px]">
                                <AIInsightsPanel />
                            </div>
                            <div className="flex-1 min-h-[280px]">
                                <MealTiming />
                            </div>
                        </div>

                    </section>

                    {/* Chat Widget Section */}
                    <section className="grid grid-cols-12 gap-lg mb-2xl animate-fade-rise" style={{ animationDelay: '0.2s' }}>
                        <div className="col-span-12 lg:col-span-8 lg:col-start-3 h-[400px]">
                            <NutritionChatWidget />
                        </div>
                    </section>
                </div>
            </main>

            <FoodScannerFAB />
        </>
    );
}
