'use client';
import { Activity, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Portfolio() {
    return (
        <section id="portafolio" className="py-24 bg-zinc-900/30 border-t border-white/5 relative z-10">
            <div className="max-w-7xl mx-auto px-4 z-10 relative">
                <div className="glass-panel rounded-2xl overflow-hidden border-zinc-800 flex flex-col md:flex-row group hover:border-zinc-600 transition-colors max-w-5xl mx-auto bg-black/50">
                    <div className="md:w-1/2 h-64 md:h-auto bg-black relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-10"></div>
                        <Image
                            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070"
                            alt="MediVisitPro Dashboard Interface"
                            width={2070}
                            height={1380}
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
                        />
                        <div className="absolute top-4 left-4 z-20">
                            <span className="bg-black/80 backdrop-blur border border-emerald-500/50 text-[#00ff41] px-2 py-1 rounded text-[10px] uppercase font-bold">Live System</span>
                        </div>
                    </div>
                    <div className="md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-4 text-[#00ff41]">
                            <Activity className="w-5 h-5" />
                            <span className="text-xs font-bold uppercase tracking-widest">Caso de Éxito</span>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">MediVisitPro Enterprise</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">Plataforma integral para logística farmacéutica. Gestión de inventario de muestras, geolocalización de rutas y reportes de efectividad en tiempo real.</p>
                        <div className="flex flex-wrap gap-2 mb-8">
                            <span className="bg-white/5 border border-white/10 text-gray-400 px-2 py-1 rounded text-[10px] uppercase font-bold font-mono">React</span>
                            <span className="bg-white/5 border border-white/10 text-gray-400 px-2 py-1 rounded text-[10px] uppercase font-bold font-mono">Supabase</span>
                            <span className="bg-white/5 border border-white/10 text-gray-400 px-2 py-1 rounded text-[10px] uppercase font-bold font-mono">PWA</span>
                        </div>
                        <Link href="https://medivisitpro.vercel.app" target="_blank" className="inline-flex items-center gap-2 text-white border-b border-[#00ff41] self-start pb-1 hover:text-[#00ff41] transition-colors font-medium text-sm group-hover:pl-2 duration-300">
                            Ver Sistema en Vivo <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
