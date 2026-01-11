'use client';
import { useState } from 'react';
import { Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function Contact() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        const updates = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message'),
        };

        const { error } = await supabase.from('leads').insert([updates]);

        if (error) {
            setStatus('error');
            console.error(error);
        } else {
            setStatus('success');
            (e.target as HTMLFormElement).reset();
        }
        setLoading(false);
    };

    return (
        <section id="contacto" className="py-24 bg-zinc-900/40 relative z-10">
            <div className="max-w-4xl mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white tracking-tight">Inicia la Transformación</h2>
                    <p className="mt-4 text-gray-500">¿Listo para sistematizar tu negocio?</p>
                </div>

                <form onSubmit={handleSubmit} className="glass-panel p-8 md:p-12 rounded-2xl space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nombre</label>
                            <input type="text" name="name" className="w-full px-4 py-3 rounded-lg text-sm bg-black/50 border border-white/10 text-white focus:border-[#00ff41] focus:outline-none transition-colors" placeholder="Tu Nombre" required />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</label>
                            <input type="email" name="email" className="w-full px-4 py-3 rounded-lg text-sm bg-black/50 border border-white/10 text-white focus:border-[#00ff41] focus:outline-none transition-colors" placeholder="correo@empresa.com" required />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Mensaje</label>
                        <textarea name="message" className="w-full px-4 py-3 rounded-lg text-sm h-32 resize-none bg-black/50 border border-white/10 text-white focus:border-[#00ff41] focus:outline-none transition-colors" placeholder="Cuéntame sobre tu proyecto..." required></textarea>
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-white text-black font-bold py-4 rounded-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
                        {loading ? 'Enviando...' : <><Send className="w-4 h-4" /> Enviar Mensaje</>}
                    </button>

                    {status === 'success' && <p className="text-[#00ff41] text-center mt-2 font-bold bg-[#00ff41]/10 py-2 rounded">Mensaje enviado correctamente.</p>}
                    {status === 'error' && <p className="text-red-500 text-center mt-2 font-bold bg-red-500/10 py-2 rounded">Error al enviar. Intenta de nuevo.</p>}

                    <p className="text-center text-[10px] text-gray-600 mt-4">
                        Al enviar este formulario aceptas nuestra política de privacidad.
                    </p>
                </form>
            </div>
        </section>
    );
}
