'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { LayoutGrid, Server, Receipt, LifeBuoy, LogOut, Activity, Globe, Check, AlertCircle } from 'lucide-react';

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('resumen');
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push('/login');
            } else {
                setUser(session.user);
                setLoading(false);
            }
        };
        checkUser();
    }, [router]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/login');
    };

    if (loading) return <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white font-mono text-sm animate-pulse">CARGANDO SISTEMA...</div>;

    return (
        <div className="min-h-screen bg-[#050505] p-4 lg:p-8 pt-24">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
                {/* SIDEBAR */}
                <aside className="w-full lg:w-64 flex-shrink-0">
                    <div className="glass-panel rounded-xl p-6 sticky top-24 border-zinc-800">
                        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/5">
                            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-[#00ff41] font-bold border border-zinc-700 shadow-inner">CA</div>
                            <div>
                                <div className="text-white font-bold text-sm">César Ascanio</div>
                                <div className="text-gray-500 text-[10px] font-mono">CLIENTE #001</div>
                            </div>
                        </div>
                        <nav className="space-y-1">
                            {[
                                { id: 'resumen', icon: LayoutGrid, label: 'Resumen' },
                                { id: 'hosting', icon: Server, label: 'Mis Servicios' },
                                { id: 'facturacion', icon: Receipt, label: 'Facturación' },
                                { id: 'soporte', icon: LifeBuoy, label: 'Soporte' },
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full text-left px-4 py-3 text-sm rounded-lg flex items-center gap-3 transition-colors ${activeTab === item.id ? 'bg-white/10 text-white border-r-2 border-[#00ff41]' : 'text-gray-400 hover:bg-white/5'}`}>
                                    <item.icon className="w-4 h-4" /> {item.label}
                                </button>
                            ))}
                        </nav>
                        <button onClick={handleLogout} className="mt-12 text-xs text-red-400 hover:text-red-300 flex items-center gap-2 px-4 w-full transition-colors">
                            <LogOut className="w-3 h-3" /> Cerrar Sesión
                        </button>
                    </div>
                </aside>

                {/* MAIN CONTENT */}
                <main className="flex-1 min-h-[500px]">
                    {activeTab === 'resumen' && (
                        <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="glass-panel p-6 rounded-xl border-zinc-800">
                                    <div className="text-gray-500 text-[10px] uppercase tracking-wider mb-2 font-mono">Servicios Activos</div>
                                    <div className="text-3xl font-bold text-white flex items-center gap-2">3 <span className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse shadow-[0_0_10px_#00ff41]"></span></div>
                                </div>
                                <div className="glass-panel p-6 rounded-xl border-zinc-800">
                                    <div className="text-gray-500 text-[10px] uppercase tracking-wider mb-2 font-mono">Próxima Factura</div>
                                    <div className="text-3xl font-bold text-white font-mono">$64.00</div>
                                </div>
                                <div className="glass-panel p-6 rounded-xl border-zinc-800">
                                    <div className="text-gray-500 text-[10px] uppercase tracking-wider mb-2 font-mono">Tickets Abiertos</div>
                                    <div className="text-3xl font-bold text-white font-mono">0</div>
                                </div>
                            </div>

                            <div className="glass-panel p-8 rounded-xl border-zinc-800">
                                <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wide">Tus Productos</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 bg-zinc-900/50 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2.5 bg-zinc-800 rounded-lg text-[#00ff41] border border-zinc-700"><Activity className="w-5 h-5" /></div>
                                            <div><div className="text-white font-bold text-sm">MediVisitPro App</div><div className="text-gray-500 text-xs mt-0.5">Licencia Enterprise • Activa</div></div>
                                        </div>
                                        <span className="bg-[#00ff41]/10 text-[#00ff41] text-[10px] font-bold px-2 py-1 rounded border border-[#00ff41]/20">ACTIVO</span>
                                    </div>
                                    <div className="flex items-center justify-between p-4 bg-zinc-900/50 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2.5 bg-zinc-800 rounded-lg text-blue-400 border border-zinc-700"><Globe className="w-5 h-5" /></div>
                                            <div><div className="text-white font-bold text-sm">ascanio.systems</div><div className="text-gray-500 text-xs mt-0.5">Hosting Business • Expira 2027</div></div>
                                        </div>
                                        <span className="bg-[#00ff41]/10 text-[#00ff41] text-[10px] font-bold px-2 py-1 rounded border border-[#00ff41]/20">ACTIVO</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'soporte' && (
                        <div className="text-center py-20 glass-panel rounded-xl border-zinc-800 bg-zinc-900/30 animate-[fadeIn_0.5s_ease-out]">
                            <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Check className="w-8 h-8 text-[#00ff41]" />
                            </div>
                            <h3 className="text-white font-bold text-lg">Todo funciona correctamente</h3>
                            <p className="text-gray-500 text-sm mt-2 max-w-xs mx-auto">No tienes tickets de soporte abiertos. Tu infraestructura está operando al 100%.</p>
                        </div>
                    )}

                    {/* Placeholder for other tabs */}
                    {(activeTab === 'hosting' || activeTab === 'facturacion') && (
                        <div className="flex flex-col items-center justify-center py-20 text-gray-500 animate-[fadeIn_0.5s_ease-out]">
                            <AlertCircle className="w-10 h-10 mb-4 opacity-50" />
                            <p>Módulo en mantenimiento programado.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
