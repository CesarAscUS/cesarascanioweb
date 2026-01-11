import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-black py-12 border-t border-zinc-900 relative z-10">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-left">
                    <span className="text-lg font-bold text-white uppercase tracking-tight">Cesar Ascanio <span className="text-gray-500">Systems IA</span></span>
                    <p className="text-gray-600 text-xs mt-1">Maracay, Venezuela. Operaciones Globales.</p>
                </div>

                <div className="flex gap-8 text-xs text-gray-500 font-medium">
                    <Link href="#" className="hover:text-white transition-colors">Privacidad</Link>
                    <Link href="#" className="hover:text-white transition-colors">Términos de Servicio</Link>
                    <Link href="#" className="hover:text-white transition-colors">SLA & Seguridad</Link>
                </div>

                <div className="text-gray-600 text-xs font-mono">
                    &copy; 2026. ALL RIGHTS RESERVED.
                </div>
            </div>
        </footer>
    );
}
