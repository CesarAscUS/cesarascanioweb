'use client';
import { Bot, Cloud, Layout, Cpu, Server, Code2 } from 'lucide-react';

export default function Services() {
    return (
        <section id="soluciones" className="py-24 bg-zinc-900/20 border-t border-white/5 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-3xl font-bold text-white tracking-tight">Ecosistema Integral</h2>
                    <p className="mt-4 text-gray-500">Un solo proveedor. Control total de tu activo digital.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass-panel p-10 rounded-2xl group relative overflow-hidden bg-black/40 border border-white/5 hover:bg-zinc-900/60 transition-all">
                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Cpu className="w-32 h-32" />
                        </div>
                        <Bot className="w-10 h-10 text-gray-400 mb-6 group-hover:text-[#00ff41] transition-colors" />
                        <h3 className="text-xl font-bold mb-3 text-white">Automatización IA</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">Conectamos WhatsApp, Bases de Datos y CRMs. Eliminamos el trabajo manual repetitivo con flujos de n8n y scripts Python.</p>
                    </div>

                    <div className="glass-panel p-10 rounded-2xl group border-zinc-700 bg-zinc-900/40 relative overflow-hidden hover:border-[#00ff41]/50 transition-all">
                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Bot className="w-32 h-32 text-emerald-500" />
                        </div>
                        <Cpu className="w-10 h-10 text-[#00ff41] mb-6" />
                        <h3 className="text-xl font-bold mb-3 text-white">Consultoría & Estrategia</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">Analizamos tus procesos actuales y diseñamos un ecosistema de automatización que escala contigo, sin fricciones técnicas.</p>
                    </div>

                    <div className="glass-panel p-10 rounded-2xl group relative overflow-hidden bg-black/40 border border-white/5 hover:bg-zinc-900/60 transition-all">
                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Code2 className="w-32 h-32" />
                        </div>
                        <Layout className="w-10 h-10 text-gray-400 mb-6 group-hover:text-white transition-colors" />
                        <h3 className="text-xl font-bold mb-3 text-white">Web Apps a Medida</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">Desarrollo de Software B2B. Paneles administrativos multi-tenant con seguridad RLS y arquitecturas escalables.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
