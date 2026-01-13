'use client';
import { User } from 'lucide-react';

export default function About() {
    return (
        <section id="sobre-mi" className="py-32 relative overflow-hidden z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Visual Side */}
                    <div className="relative group flex flex-col items-center">
                        <div className="relative w-full max-w-md">
                            {/* Animated Tech Ornaments */}
                            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-[#00ff41] opacity-40 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-[#00ff41] opacity-40 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="relative glass-panel overflow-hidden rounded-sm border-white/10 group-hover:border-[#00ff41]/30 transition-all duration-700">
                                <div className="relative h-[500px] w-full bg-zinc-900 overflow-hidden">
                                    <img
                                        src="/images/cesar-ascanio.jpg"
                                        alt="Cesar Ascanio Portrait"
                                        className="w-full h-full object-cover grayscale brightness-90 contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
                                    />
                                    {/* Scanline Effect Overlay */}
                                    <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] opacity-20"></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                </div>

                                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 px-6">
                                    <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-[#00ff41]/20 text-[#00ff41] text-[9px] font-mono tracking-widest uppercase rounded-full">Systems_IA</span>
                                    <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 text-white text-[9px] font-mono tracking-widest uppercase rounded-full">Dev_Global</span>
                                    <span className="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 text-white text-[9px] font-mono tracking-widest uppercase rounded-full">Auth_Verified</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="flex flex-col space-y-8">
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-[1px] w-12 bg-[#00ff41]/50"></div>
                                <span className="text-[#00ff41] font-mono text-xs font-bold tracking-[0.3em] uppercase">Identity Protocol</span>
                            </div>
                            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-tighter leading-none">
                                El Arquitecto <br />
                                <span className="text-gray-500">Detrás del Código.</span>
                            </h2>
                            <div className="space-y-6 text-gray-400 leading-relaxed text-lg font-light">
                                <p>Cesar Ascanio no solo construye software; diseña <strong className="text-white font-medium">infraestructuras autónomas</strong>. Con un enfoque radical en el rendimiento y la automatización, transforma empresas saturadas de procesos manuales en máquinas de eficiencia digital.</p>
                                <p>Especializado en el despliegue de <span className="text-[#00ff41]">Agentes de IA</span> y ecosistemas cloud escalables, su metodología elimina la deuda técnica y el error humano de la ecuación operativa.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
                            <div className="group cursor-default">
                                <div className="text-4xl font-bold text-white mb-2 group-hover:text-[#00ff41] transition-colors font-mono tracking-tighter">10+</div>
                                <div className="text-[10px] text-gray-600 uppercase tracking-widest font-bold">Años en el Sector</div>
                                <div className="mt-4 h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-[#00ff41] to-emerald-900 w-[95%]"></div>
                                </div>
                            </div>
                            <div className="group cursor-default">
                                <div className="text-4xl font-bold text-white mb-2 group-hover:text-[#00ff41] transition-colors font-mono tracking-tighter">02</div>
                                <div className="text-[10px] text-gray-600 uppercase tracking-widest font-bold">Core Modules: IA & Web</div>
                                <div className="mt-4 h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-white/20 to-white/40 w-[100%]"></div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8">
                            <blockquote className="border-l-2 border-zinc-800 pl-6 italic text-gray-500 text-sm">
                                "La verdadera potencia no está en lo que el código hace, sino en lo que dejas de tener que hacer tú gracias a él."
                            </blockquote>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
