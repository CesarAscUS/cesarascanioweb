'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Shield } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-black/85 backdrop-blur-xl border-b border-white/5 transition-all">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-zinc-900 border border-zinc-700 rounded-lg flex items-center justify-center text-white font-bold group-hover:border-[#00ff41] transition-all shadow-lg shadow-black/50">
                            <span className="group-hover:text-[#00ff41] transition-colors">CA</span>
                        </div>
                        <div className="hidden sm:block">
                            <span className="text-sm font-bold tracking-tight text-white uppercase block leading-none">Cesar Ascanio</span>
                            <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase block leading-none mt-1 group-hover:text-gray-300 transition-colors">Systems IA</span>
                        </div>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="#soluciones" className="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">Soluciones</Link>
                        <Link href="#sobre-mi" className="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">Sobre Mí</Link>
                        <Link href="#hosting" className="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">Hosting</Link>
                        <Link href="#portafolio" className="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">Portafolio</Link>
                        <Link href="#contacto" className="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">Contacto</Link>

                        <Link href="/login" className="flex items-center gap-2 bg-white/5 border border-white/10 text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide hover:bg-zinc-800 hover:border-zinc-700 transition-all group">
                            <Shield className="w-4 h-4 text-gray-400 group-hover:text-[#00ff41] transition-colors" />
                            <span>Área Clientes</span>
                        </Link>
                    </div>

                    <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 p-4 flex flex-col space-y-4 shadow-2xl h-screen">
                    <Link href="#soluciones" onClick={() => setIsOpen(false)} className="text-2xl font-bold text-white py-2 text-center">Soluciones</Link>
                    <Link href="#sobre-mi" onClick={() => setIsOpen(false)} className="text-2xl font-bold text-white py-2 text-center">Sobre Mí</Link>
                    <Link href="#hosting" onClick={() => setIsOpen(false)} className="text-2xl font-bold text-white py-2 text-center">Hosting</Link>
                    <Link href="#portafolio" onClick={() => setIsOpen(false)} className="text-2xl font-bold text-white py-2 text-center">Portafolio</Link>
                    <Link href="#contacto" onClick={() => setIsOpen(false)} className="text-2xl font-bold text-white py-2 text-center">Contacto</Link>
                    <Link href="/login" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 bg-[#00ff41] text-black w-full py-4 rounded-lg font-bold uppercase text-lg mt-8">
                        <Shield className="w-5 h-5" /> Área Clientes
                    </Link>
                </div>
            )}
        </nav>
    );
}
