import React from 'react';
import pricingBg from './pricing-bg.jpg';

const PricingSection = () => {
    return (
        <section
            className="py-24 px-5 bg-black text-white relative"
            id="pricing"
            style={{
                backgroundImage: `url(${pricingBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                // Removed fixed attachment so it moves with content
            }}
        >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
            <div className="max-w-7xl mx-auto text-center relative z-10">
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Simple, Transparent Pricing</h2>
                    <p className="text-gray-300 text-lg">Start for free, scale as you grow.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Free Tier */}
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 flex flex-col hover:border-white/20 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-xl">
                        <h3 className="text-xl font-semibold mb-2 text-gray-200">Starter</h3>
                        <div className="text-4xl font-bold mb-6">$0</div>
                        <p className="text-gray-400 mb-8">Perfect for hobbyists and testing.</p>
                        <ul className="text-left text-gray-300 space-y-3 mb-8 flex-1">
                            <li className="flex items-center gap-2"><span className="material-icons text-green-400 text-sm">check</span> 100 Scans / month</li>
                            <li className="flex items-center gap-2"><span className="material-icons text-green-400 text-sm">check</span> Standard OCR</li>
                            <li className="flex items-center gap-2"><span className="material-icons text-green-400 text-sm">check</span> Web Interface</li>
                        </ul>
                        <button className="w-full py-3 rounded-xl border border-white/20 hover:bg-white/10 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">Get Started</button>
                    </div>

                    {/* Pro Tier */}
                    <div className="bg-white/10 backdrop-blur-lg border border-blue-500/30 rounded-2xl p-8 flex flex-col relative transform scale-105 shadow-2xl shadow-blue-500/10 hover:shadow-blue-500/20 transition-all duration-300">
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-blue-400 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-lg">Popular</div>
                        <h3 className="text-xl font-semibold mb-2 text-white">Pro</h3>
                        <div className="text-4xl font-bold mb-6">$29</div>
                        <p className="text-gray-300 mb-8">For developers and small teams.</p>
                        <ul className="text-left text-gray-200 space-y-3 mb-8 flex-1">
                            <li className="flex items-center gap-2"><span className="material-icons text-blue-400 text-sm">check</span> 10,000 Scans / month</li>
                            <li className="flex items-center gap-2"><span className="material-icons text-blue-400 text-sm">check</span> High-Accuracy AI model</li>
                            <li className="flex items-center gap-2"><span className="material-icons text-blue-400 text-sm">check</span> API Access</li>
                        </ul>
                        <button className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 transition-all duration-300 font-semibold shadow-lg shadow-blue-500/30">Start Pro Trial</button>
                    </div>

                    {/* Enterprise Tier */}
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 flex flex-col hover:border-white/20 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-xl">
                        <h3 className="text-xl font-semibold mb-2 text-gray-200">Enterprise</h3>
                        <div className="text-4xl font-bold mb-6">Custom</div>
                        <p className="text-gray-400 mb-8">For large-scale extraction needs.</p>
                        <ul className="text-left text-gray-300 space-y-3 mb-8 flex-1">
                            <li className="flex items-center gap-2"><span className="material-icons text-green-400 text-sm">check</span> Unlimited Scans</li>
                            <li className="flex items-center gap-2"><span className="material-icons text-green-400 text-sm">check</span> Custom Models</li>
                            <li className="flex items-center gap-2"><span className="material-icons text-green-400 text-sm">check</span> Dedicated Support</li>
                        </ul>
                        <button className="w-full py-3 rounded-xl border border-white/20 hover:bg-white/10 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">Contact Sales</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PricingSection;
