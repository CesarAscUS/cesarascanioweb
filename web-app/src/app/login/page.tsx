'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        setLoading(false);
        if (error) {
            alert(error.message);
        } else {
            router.push('/dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4">
            <div className="glass-panel p-10 rounded-2xl w-full max-w-sm border-zinc-800 relative shadow-2xl">
                <div className="text-center mb-10">
                    <div className="w-12 h-12 bg-zinc-900 border border-zinc-700 rounded-lg mx-auto flex items-center justify-center text-white font-bold text-xl mb-4 shadow-lg">CA</div>
                    <h2 className="text-xl font-bold text-white">Acceso Cliente</h2>
                    <p className="text-gray-500 text-xs mt-2">Sistema Seguro v3.5</p>
                </div>
                <form onSubmit={handleLogin} className="space-y-4">
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-[#00ff41] focus:outline-none transition-colors" placeholder="Email Corporativo" required />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:border-[#00ff41] focus:outline-none transition-colors" placeholder="Contraseña" required />
                    <button type="submit" disabled={loading} className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors shadow-lg flex justify-center">{loading ? 'Procesando...' : 'Entrar al Panel'}</button>
                </form>
                <div className="mt-6 text-center">
                    <Link href="/" className="text-xs text-zinc-600 hover:text-zinc-400">Volver al Inicio</Link>
                </div>
            </div>
        </div>
    );
}
