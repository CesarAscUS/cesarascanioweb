'use client';
import { Search, Check } from 'lucide-react';
import Link from 'next/link';

export default function Pricing() {
    return (
        <section id="hosting" className="py-32 relative overflow-hidden z-10">
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-[#00ff41] font-mono text-[10px] tracking-widest uppercase border border-[#00ff41]/30 px-3 py-1 rounded bg-[#00ff41]/5">Infraestructura</span>
                    <h2 className="text-4xl font-bold text-white mt-6 tracking-tight">Planes de Alojamiento</h2>

                    <div className="max-w-lg mx-auto mt-10 flex group shadow-2xl shadow-black/50 rounded-lg overflow-hidden">
                        <div className="bg-zinc-900 border-y border-l border-zinc-700 p-4 flex items-center">
                            <Search className="w-4 h-4 text-gray-500" />
                        </div>
                        <input type="text" placeholder="busca-tu-dominio.com" className="flex-1 bg-zinc-900 border-y border-zinc-700 py-4 text-white focus:outline-none font-mono text-sm placeholder-zinc-600 px-2" />
                        <button className="bg-white text-black px-8 font-bold text-sm hover:bg-gray-200 transition-colors border-y border-r border-white">Buscar</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* Start Plan */}
                    <div className="glass-panel p-8 rounded-2xl flex flex-col hover:border-zinc-500 transition-all bg-black/40 border border-white/5">
                        <h3 className="text-gray-400 text-sm font-bold uppercase mb-2">Start</h3>
                        <div className="text-4xl font-bold text-white mb-6 font-mono tracking-tighter">$5<span className="text-sm text-gray-500 font-normal font-sans">/mes</span></div>
                        <ul className="space-y-4 mb-8 flex-1 text-sm text-gray-300">
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> 1 Dominio</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> 10GB SSD NVMe</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> SSL Gratuito</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> 5 Cuentas de Correo</li>
                        </ul>
                        <Link href="#contacto" className="w-full border border-zinc-700 text-white py-3 rounded-lg text-sm font-medium hover:bg-white hover:text-black hover:border-white transition-all text-center">Contratar</Link>
                    </div>

                    {/* Business Plan */}
                    <div className="glass-panel p-8 rounded-2xl flex flex-col border-[#00ff41] bg-zinc-900/80 transform md:-translate-y-6 shadow-2xl shadow-[#00ff41]/10 relative overflow-hidden">
                        <div className="absolute top-0 inset-x-0 h-1 bg-[#00ff41]"></div>
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Business</h3>
                            <span className="bg-[#00ff41] text-black text-[10px] font-bold px-2 py-0.5 rounded">POPULAR</span>
                        </div>
                        <div className="text-5xl font-bold text-white mb-6 font-mono tracking-tighter">$15<span className="text-sm text-gray-500 font-normal font-sans">/mes</span></div>
                        <p className="text-xs text-gray-400 mb-6 border-b border-white/10 pb-4">Ideal para empresas en crecimiento y tiendas online.</p>
                        <ul className="space-y-4 mb-8 flex-1 text-sm text-white font-medium">
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> 5 Sitios Web</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> 50GB SSD NVMe</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Correos Ilimitados</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Protección Anti-DDoS</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Soporte Prioritario</li>
                        </ul>
                        <Link href="#contacto" className="w-full bg-[#00ff41] text-black font-bold py-3 rounded-lg text-sm hover:bg-white hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] transition-all duration-300 text-center">Contratar Ahora</Link>
                    </div>

                    {/* Pro Plan */}
                    <div className="glass-panel p-8 rounded-2xl flex flex-col hover:border-zinc-500 transition-all bg-black/40 border border-white/5">
                        <h3 className="text-gray-400 text-sm font-bold uppercase mb-2">Pro</h3>
                        <div className="text-4xl font-bold text-white mb-6 font-mono tracking-tighter">$35<span className="text-sm text-gray-500 font-normal font-sans">/mes</span></div>
                        <ul className="space-y-4 mb-8 flex-1 text-sm text-gray-300">
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Sitios Ilimitados</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> 200GB SSD NVMe</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> IP Dedicada</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Gestión Avanzada</li>
                        </ul>
                        <Link href="#contacto" className="w-full border border-zinc-700 text-white py-3 rounded-lg text-sm font-medium hover:bg-white hover:text-black hover:border-white transition-all text-center">Contratar</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
