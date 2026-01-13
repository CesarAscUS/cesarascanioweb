'use client';
import { Search, Check } from 'lucide-react';
import Link from 'next/link';

export default function Pricing() {
    return (
        <section id="planes" className="py-32 relative overflow-hidden z-10">
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-[#00ff41] font-mono text-[10px] tracking-widest uppercase border border-[#00ff41]/30 px-3 py-1 rounded bg-[#00ff41]/5">Inversión</span>
                    <h2 className="text-4xl font-bold text-white mt-6 tracking-tight">Servicios de Automatización</h2>
                    <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-sm">Escalabilidad pura. Paga por lo que importa: eficiencia y tiempo recuperado.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* MVP / Basic */}
                    <div className="glass-panel p-8 rounded-2xl flex flex-col hover:border-zinc-500 transition-all bg-black/40 border border-white/5">
                        <h3 className="text-gray-400 text-sm font-bold uppercase mb-2">IA MVP</h3>
                        <div className="text-4xl font-bold text-white mb-6 font-mono tracking-tighter">$499<span className="text-sm text-gray-500 font-normal font-sans">/proyecto</span></div>
                        <ul className="space-y-4 mb-8 flex-1 text-sm text-gray-300">
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> 2 Flujos de Automatización</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Integración WhatsApp/CRM</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Dashboard de Monitoreo</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Soporte 15 días</li>
                        </ul>
                        <Link href="#contacto" className="w-full border border-zinc-700 text-white py-3 rounded-lg text-sm font-medium hover:bg-white hover:text-black hover:border-white transition-all text-center">Solicitar</Link>
                    </div>

                    {/* Business Plan */}
                    <div className="glass-panel p-8 rounded-2xl flex flex-col border-[#00ff41] bg-zinc-900/80 transform md:-translate-y-6 shadow-2xl shadow-[#00ff41]/10 relative overflow-hidden">
                        <div className="absolute top-0 inset-x-0 h-1 bg-[#00ff41]"></div>
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Business AI</h3>
                            <span className="bg-[#00ff41] text-black text-[10px] font-bold px-2 py-0.5 rounded">RECOMENDADO</span>
                        </div>
                        <div className="text-5xl font-bold text-white mb-6 font-mono tracking-tighter">$1,200<span className="text-sm text-gray-500 font-normal font-sans">/base</span></div>
                        <p className="text-xs text-gray-400 mb-6 border-b border-white/10 pb-4">Ideal para empresas que buscan sistematización profunda y agentes IA.</p>
                        <ul className="space-y-4 mb-8 flex-1 text-sm text-white font-medium">
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> IA Agentes Especializados</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Integración de Datos (SQL/NoSQL)</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Procesamiento de Documentos</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Arquitectura Multi-Cloud</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Soporte Prioritario</li>
                        </ul>
                        <Link href="#contacto" className="w-full bg-[#00ff41] text-black font-bold py-3 rounded-lg text-sm hover:bg-white hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] transition-all duration-300 text-center">Empezar Ahora</Link>
                    </div>

                    {/* Custom / Enterprise */}
                    <div className="glass-panel p-8 rounded-2xl flex flex-col hover:border-zinc-500 transition-all bg-black/40 border border-white/5">
                        <h3 className="text-gray-400 text-sm font-bold uppercase mb-2">Enterprise</h3>
                        <div className="text-4xl font-bold text-white mb-6 font-mono tracking-tighter">Custom</div>
                        <ul className="space-y-4 mb-8 flex-1 text-sm text-gray-300">
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Web Apps Full-Stack B2B</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Infraestructura IA de Alta Disponibilidad</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> SLAs de Respuesta Crítica</li>
                            <li className="flex gap-3"><Check className="w-4 h-4 text-[#00ff41]" /> Consultoría de Transformación Digital</li>
                        </ul>
                        <Link href="#contacto" className="w-full border border-zinc-700 text-white py-3 rounded-lg text-sm font-medium hover:bg-white hover:text-black hover:border-white transition-all text-center">Consultar</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
