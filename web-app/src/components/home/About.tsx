'use client';
import { User } from 'lucide-react';

export default function About() {
    return (
        <section id="sobre-mi" className="py-24 relative overflow-hidden z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-[#00ff41] to-emerald-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative glass-panel p-8 rounded-2xl bg-zinc-900 border border-zinc-800">
                            <div className="relative h-96 w-full bg-zinc-800 rounded-lg flex items-center justify-center mb-6 overflow-hidden">
                                <img
                                    src="/images/cesar-ascanio.jpg"
                                    alt="Cesar Ascanio"
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                            </div>
                            <div className="flex flex-wrap gap-2 justify-center">
                                <span className="bg-white/5 border border-white/10 text-gray-400 px-2 py-1 rounded text-[10px] uppercase font-bold">Full Stack Dev</span>
                                <span className="bg-white/5 border border-white/10 text-gray-400 px-2 py-1 rounded text-[10px] uppercase font-bold">Cloud Architect</span>
                                <span className="bg-white/5 border border-white/10 text-gray-400 px-2 py-1 rounded text-[10px] uppercase font-bold">AI Specialist</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <span className="text-[#00ff41] font-mono text-sm font-bold tracking-widest uppercase mb-4 block">Sobre Cesar Ascanio</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Arquitecto de Realidades Digitales</h2>
                        <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
                            <p>No soy solo un desarrollador. Soy un <strong className="text-white">socio estratégico</strong> para negocios que buscan escalar mediante tecnología. Combino la robustez de la ingeniería de sistemas tradicional con la velocidad de la Inteligencia Artificial.</p>
                            <p>Mi misión es simple: <span className="text-white">Eliminar el caos operativo</span>. Si un proceso se repite más de dos veces, debe ser automatizado.</p>
                        </div>
                        <div className="mt-10 grid grid-cols-2 gap-6">
                            <div className="border-l-2 border-[#00ff41] pl-6">
                                <span className="block text-3xl font-bold text-white mb-1">+10</span>
                                <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Años de Exp.</span>
                            </div>
                            <div className="border-l-2 border-zinc-700 pl-6">
                                <span className="block text-3xl font-bold text-white mb-1">100%</span>
                                <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Compromiso</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
