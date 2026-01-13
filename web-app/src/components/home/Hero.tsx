'use client';

import Link from 'next/link';
import { Bot, Lock, ShieldCheck, Database } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative pt-20 pb-20 lg:pt-32 lg:pb-32 min-h-[85vh] flex items-center justify-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-800 bg-black/60 backdrop-blur text-gray-400 text-[10px] font-mono mb-10 shadow-xl">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff41] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00ff41]"></span>
                    </span>
                    SYSTEMS_ONLINE::v2026.1
                </div>

                <h1 className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter text-white leading-[0.9]">
                    Deja de Operar. <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Empieza a Sistematizar.</span>
                </h1>

                <p className="mt-8 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
                    Proveemos la <strong>Infraestructura</strong>, el <strong>Código</strong> y la <strong>Inteligencia Artificial</strong> para que tu negocio funcione sin ti.
                </p>

                <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
                    <Link href="#soluciones" className="bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-lg font-bold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                        <Database className="w-4 h-4" /> Ver Soluciones
                    </Link>
                    <Link href="#contacto" className="glass-panel text-white px-8 py-4 rounded-lg font-bold transition-all flex items-center justify-center gap-2 hover:border-gray-500">
                        Hablar con un Experto
                    </Link>
                </div>

                <div className="mt-16 flex flex-wrap justify-center gap-8 text-[10px] text-gray-600 font-mono uppercase tracking-widest">
                    <span className="flex items-center gap-2"><Lock className="w-3 h-3 text-[#00ff41]" /> Flujos Encriptados</span>
                    <span className="flex items-center gap-2"><ShieldCheck className="w-3 h-3 text-[#00ff41]" /> Arquitectura Segura</span>
                    <span className="flex items-center gap-2"><Bot className="w-3 h-3 text-[#00ff41]" /> 24/7 AI Autonomic</span>
                </div>
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
        </section>
    );
}
