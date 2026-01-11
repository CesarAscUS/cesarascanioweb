<?php get_header(); ?>

<!-- VISTA 1: LANDING PAGE -->
<div id="landing-view" class="relative z-10 pt-20 fade-in">

    <!-- HERO -->
    <section class="relative pt-20 pb-20 lg:pt-32 lg:pb-32 min-h-[85vh] flex items-center justify-center">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

            <div
                class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-800 bg-black/60 backdrop-blur text-gray-400 text-[10px] font-mono mb-10 shadow-xl">
                <span class="relative flex h-2 w-2">
                    <span
                        class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff41] opacity-75"></span>
                    <span class="relative inline-flex rounded-full h-2 w-2 bg-[#00ff41]"></span>
                </span>
                SYSTEMS_ONLINE::v2026.1
            </div>

            <h1 class="text-5xl md:text-8xl font-bold mb-8 tracking-tighter text-white leading-[0.9]">
                <?php
                $hero_title = function_exists('get_field') && get_field('hero_title') ? get_field('hero_title') : 'Deja de Operar. <br> <span class="gradient-text">Empieza a Sistematizar.</span>';
                echo $hero_title;
                ?>
            </h1>

            <p class="mt-8 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
                <?php
                $hero_subtitle = function_exists('get_field') && get_field('hero_subtitle') ? get_field('hero_subtitle') : 'Proveemos la <strong>Infraestructura</strong>, el <strong>Código</strong> y la <strong>Inteligencia Artificial</strong> para que tu negocio funcione sin ti.';
                echo $hero_subtitle;
                ?>
            </p>

            <div class="mt-12 flex flex-col sm:flex-row justify-center gap-4">
                <?php
                $btn_link = function_exists('get_field') && get_field('hero_btn_link') ? get_field('hero_btn_link') : '#hosting';
                $btn_text = function_exists('get_field') && get_field('hero_btn_text') ? get_field('hero_btn_text') : 'Ver Planes Hosting';
                ?>
                <a href="<?php echo esc_url($btn_link); ?>"
                    class="bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-lg font-bold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                    <i data-lucide="server" class="w-4 h-4"></i> <?php echo esc_html($btn_text); ?>
                </a>
                <?php
                $client_link = function_exists('get_field') && get_field('client_portal_link') ? get_field('client_portal_link') : wp_login_url();
                ?>
                <a href="<?php echo esc_url($client_link); ?>"
                    class="glass-panel text-white px-8 py-4 rounded-lg font-bold transition-all flex items-center justify-center gap-2 hover:border-gray-500">
                    Acceso Clientes
                </a>
            </div>

            <div
                class="mt-16 flex flex-wrap justify-center gap-8 text-[10px] text-gray-600 font-mono uppercase tracking-widest">
                <span class="flex items-center gap-2"><i data-lucide="lock" class="w-3 h-3 text-emerald-500"></i>
                    SSL Encrypted</span>
                <span class="flex items-center gap-2"><i data-lucide="shield-check"
                        class="w-3 h-3 text-emerald-500"></i> ISO 27001 Certified</span>
                <span class="flex items-center gap-2"><i data-lucide="database" class="w-3 h-3 text-emerald-500"></i>
                    99.9% Uptime</span>
            </div>
        </div>

        <div
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none z-0">
        </div>
    </section>

    <!-- SOLUCIONES -->
    <section id="soluciones" class="py-24 bg-zinc-900/20 border-t border-white/5 relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="text-center mb-20">
                <h2 class="text-3xl font-bold text-white tracking-tight">Ecosistema Integral</h2>
                <p class="mt-4 text-gray-500">Un solo proveedor. Control total de tu activo digital.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="glass-panel p-10 rounded-2xl group relative overflow-hidden">
                    <div class="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                        <i data-lucide="cpu" class="w-32 h-32"></i>
                    </div>
                    <i data-lucide="bot"
                        class="w-10 h-10 text-gray-400 mb-6 group-hover:text-[#00ff41] transition-colors"></i>
                    <h3 class="text-xl font-bold mb-3 text-white">Automatización IA</h3>
                    <p class="text-gray-400 text-sm leading-relaxed">Conectamos WhatsApp, Bases de Datos y CRMs.
                        Eliminamos el trabajo manual repetitivo con flujos de n8n y scripts Python.</p>
                </div>
                <div class="glass-panel p-10 rounded-2xl group border-zinc-700 bg-zinc-900/40 relative overflow-hidden">
                    <div class="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                        <i data-lucide="server" class="w-32 h-32 text-emerald-500"></i>
                    </div>
                    <i data-lucide="cloud" class="w-10 h-10 text-[#00ff41] mb-6"></i>
                    <h3 class="text-xl font-bold mb-3 text-white">Hosting Enterprise</h3>
                    <p class="text-gray-400 text-sm leading-relaxed">Servidores NVMe de alta velocidad con
                        protección DDoS Cloudflare. Incluye correos corporativos y gestión de dominios.</p>
                </div>
                <div class="glass-panel p-10 rounded-2xl group relative overflow-hidden">
                    <div class="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                        <i data-lucide="code-2" class="w-32 h-32"></i>
                    </div>
                    <i data-lucide="layout"
                        class="w-10 h-10 text-gray-400 mb-6 group-hover:text-white transition-colors"></i>
                    <h3 class="text-xl font-bold mb-3 text-white">Web Apps a Medida</h3>
                    <p class="text-gray-400 text-sm leading-relaxed">Desarrollo de Software B2B. Paneles
                        administrativos multi-tenant con seguridad RLS y arquitecturas escalables.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- SOBRE MI -->
    <section id="sobre-mi" class="py-24 relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div class="relative group">
                    <div
                        class="absolute -inset-1 bg-gradient-to-r from-[#00ff41] to-emerald-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200">
                    </div>
                    <div class="relative glass-panel p-8 rounded-2xl">
                        <div
                            class="h-64 w-full bg-zinc-800 rounded-lg flex items-center justify-center mb-6 overflow-hidden">
                            <!-- Placeholder for Profile Photo -->
                            <i data-lucide="user" class="w-24 h-24 text-gray-600"></i>
                        </div>
                        <div class="flex flex-wrap gap-2 justify-center">
                            <span class="badge-neutral text-[10px]">Full Stack Dev</span>
                            <span class="badge-neutral text-[10px]">Cloud Architect</span>
                            <span class="badge-neutral text-[10px]">AI Specialist</span>
                        </div>
                    </div>
                </div>
                <div>
                    <span class="text-[#00ff41] font-mono text-sm font-bold tracking-widest uppercase mb-4 block">Sobre
                        <?php echo function_exists('get_field') && get_field('profile_name') ? esc_html(get_field('profile_name')) : 'Cesar Ascanio'; ?></span>
                    <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                        <?php echo function_exists('get_field') && get_field('profile_role') ? esc_html(get_field('profile_role')) : 'Arquitecto de Realidades Digitales'; ?>
                    </h2>
                    <div class="space-y-6 text-gray-400 leading-relaxed text-lg">
                        <?php
                        if (function_exists('get_field') && get_field('profile_bio')) {
                            echo get_field('profile_bio'); // WYSIWYG output
                        } else {
                            ?>
                            <p>
                                No soy solo un desarrollador. Soy un <strong class="text-white">socio
                                    estratégico</strong> para negocios que buscan escalar mediante tecnología. Combino
                                la robustez de la ingeniería de sistemas tradicional con la velocidad de la Inteligencia
                                Artificial.
                            </p>
                            <p>
                                Mi misión es simple: <span class="text-white">Eliminar el caos operativo</span>. Si un
                                proceso se repite más de dos veces, debe ser automatizado.
                            </p>
                        <?php } ?>
                    </div>
                    <div class="mt-10 grid grid-cols-2 gap-6">
                        <div class="border-l-2 border-[#00ff41] pl-6">
                            <span class="block text-3xl font-bold text-white mb-1">+10</span>
                            <span class="text-xs text-gray-500 uppercase tracking-wider font-bold">Años de
                                Exp.</span>
                        </div>
                        <div class="border-l-2 border-zinc-700 pl-6">
                            <span class="block text-3xl font-bold text-white mb-1">100%</span>
                            <span class="text-xs text-gray-500 uppercase tracking-wider font-bold">Compromiso</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- HOSTING PRICING -->
    <section id="hosting" class="py-32 relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 relative z-10">
            <div class="text-center mb-16">
                <span
                    class="text-[#00ff41] font-mono text-[10px] tracking-widest uppercase border border-[#00ff41]/30 px-3 py-1 rounded bg-[#00ff41]/5">Infraestructura</span>
                <h2 class="text-4xl font-bold text-white mt-6 tracking-tight">Planes de Alojamiento</h2>

                <div class="max-w-lg mx-auto mt-10 flex group shadow-2xl shadow-black/50 rounded-lg overflow-hidden">
                    <div class="bg-zinc-900 border-y border-l border-zinc-700 p-4 flex items-center">
                        <i data-lucide="search" class="w-4 h-4 text-gray-500"></i>
                    </div>
                    <input type="text" placeholder="busca-tu-dominio.com"
                        class="flex-1 bg-zinc-900 border-y border-zinc-700 py-4 text-white focus:outline-none font-mono text-sm placeholder-zinc-600">
                    <button
                        class="bg-white text-black px-8 font-bold text-sm hover:bg-gray-200 transition-colors border-y border-r border-white">Buscar</button>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <!-- Plan Start -->
                <div class="glass-panel p-8 rounded-2xl flex flex-col hover:border-zinc-500 transition-all">
                    <h3 class="text-gray-400 text-sm font-bold uppercase mb-2">Start</h3>
                    <div class="text-4xl font-bold text-white mb-6 font-mono tracking-tighter">$5<span
                            class="text-sm text-gray-500 font-normal font-sans">/mes</span></div>
                    <ul class="space-y-4 mb-8 flex-1 text-sm text-gray-300">
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> 1 Dominio
                        </li>
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> 10GB SSD
                            NVMe</li>
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> SSL
                            Gratuito</li>
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> 5 Cuentas
                            de Correo</li>
                    </ul>
                    <a href="#contacto"
                        class="block text-center w-full border border-zinc-700 text-white py-3 rounded-lg text-sm font-medium hover:bg-white hover:text-black hover:border-white transition-all">Contratar</a>
                </div>

                <!-- Plan Business -->
                <div
                    class="glass-panel p-8 rounded-2xl flex flex-col border-[#00ff41] bg-zinc-900/80 transform md:-translate-y-6 shadow-2xl shadow-[#00ff41]/10 relative overflow-hidden">
                    <div class="absolute top-0 inset-x-0 h-1 bg-[#00ff41]"></div>
                    <div class="flex justify-between items-center mb-2">
                        <h3 class="text-white text-sm font-bold uppercase tracking-wider">Business</h3>
                        <span class="bg-[#00ff41] text-black text-[10px] font-bold px-2 py-0.5 rounded">POPULAR</span>
                    </div>
                    <div class="text-5xl font-bold text-white mb-6 font-mono tracking-tighter">$15<span
                            class="text-sm text-gray-500 font-normal font-sans">/mes</span></div>
                    <p class="text-xs text-gray-400 mb-6 border-b border-white/10 pb-4">Ideal para empresas en
                        crecimiento y tiendas online.</p>
                    <ul class="space-y-4 mb-8 flex-1 text-sm text-white font-medium">
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> 5 Sitios
                            Web</li>
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> 50GB SSD
                            NVMe</li>
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> Correos
                            Ilimitados</li>
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> Protección
                            Anti-DDoS</li>
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> Soporte
                            Prioritario</li>
                    </ul>
                    <a href="#contacto"
                        class="block text-center w-full bg-[#00ff41] text-black font-bold py-3 rounded-lg text-sm hover:bg-white hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] transition-all duration-300">Contratar
                        Ahora</a>
                </div>

                <!-- Plan Pro -->
                <div class="glass-panel p-8 rounded-2xl flex flex-col hover:border-zinc-500 transition-all">
                    <h3 class="text-gray-400 text-sm font-bold uppercase mb-2">Pro</h3>
                    <div class="text-4xl font-bold text-white mb-6 font-mono tracking-tighter">$35<span
                            class="text-sm text-gray-500 font-normal font-sans">/mes</span></div>
                    <ul class="space-y-4 mb-8 flex-1 text-sm text-gray-300">
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> Sitios
                            Ilimitados</li>
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> 200GB SSD
                            NVMe</li>
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> IP
                            Dedicada</li>
                        <li class="flex gap-3"><i data-lucide="check" class="w-4 h-4 text-[#00ff41]"></i> Gestión
                            Avanzada</li>
                    </ul>
                    <a href="#contacto"
                        class="block text-center w-full border border-zinc-700 text-white py-3 rounded-lg text-sm font-medium hover:bg-white hover:text-black hover:border-white transition-all">Contratar</a>
                </div>
            </div>
        </div>
    </section>

    <!-- PORTAFOLIO -->
    <section id="portafolio" class="py-24 bg-zinc-900/30 border-t border-white/5">
        <div class="max-w-7xl mx-auto px-4">
            <div
                class="glass-panel rounded-2xl overflow-hidden border-zinc-800 flex flex-col md:flex-row group hover:border-zinc-600 transition-colors max-w-5xl mx-auto">
                <div class="md:w-1/2 h-64 md:h-auto bg-black relative overflow-hidden">
                    <div class="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-10">
                    </div>
                    <!-- IMAGEN DEL PROYECTO MEDIVISITPRO -->
                    <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070"
                        alt="MediVisitPro Dashboard Interface" loading="lazy"
                        class="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0">
                    <div class="absolute top-4 left-4 z-20">
                        <span
                            class="badge-success text-[10px] uppercase font-bold bg-black/80 backdrop-blur border-emerald-500/50">Live
                            System</span>
                    </div>
                </div>
                <div class="md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
                    <div class="flex items-center gap-2 mb-4 text-[#00ff41]">
                        <i data-lucide="activity" class="w-5 h-5"></i>
                        <span class="text-xs font-bold uppercase tracking-widest">Caso de Éxito</span>
                    </div>
                    <h3 class="text-3xl font-bold text-white mb-4 tracking-tight">MediVisitPro Enterprise</h3>
                    <p class="text-gray-400 mb-8 leading-relaxed">Plataforma integral para logística farmacéutica.
                        Gestión de inventario de muestras, geolocalización de rutas y reportes de efectividad en
                        tiempo real.</p>
                    <div class="flex flex-wrap gap-2 mb-8">
                        <span class="badge-neutral text-[10px] font-mono">React</span>
                        <span class="badge-neutral text-[10px] font-mono">Supabase</span>
                        <span class="badge-neutral text-[10px] font-mono">PWA</span>
                    </div>
                    <a href="https://medivisitpro.vercel.app" target="_blank"
                        class="inline-flex items-center gap-2 text-white border-b border-[#00ff41] self-start pb-1 hover:text-[#00ff41] transition-colors font-medium text-sm">Ver
                        Sistema en Vivo <i data-lucide="arrow-right" class="w-4 h-4"></i></a>
                </div>
            </div>
        </div>
    </section>

    <!-- CONTACTO (STANDARDIZED) -->
    <section id="contacto" class="py-24 bg-zinc-900/40 relative">
        <div class="max-w-4xl mx-auto px-4 relative z-10">
            <div class="text-center mb-16">
                <h2 class="text-3xl font-bold text-white tracking-tight">Inicia la Transformación</h2>
                <p class="mt-4 text-gray-500">¿Listo para sistematizar tu negocio?</p>
            </div>

            <!-- Plugin Area -->
            <div class="glass-panel p-8 md:p-12 rounded-2xl">
                <?php
                // Logic to display Contact Form Plugin Shortcode
                $contact_shortcode = function_exists('get_field') ? get_field('contact_form_shortcode') : '';

                if ($contact_shortcode) {
                    echo do_shortcode($contact_shortcode);
                } else {
                    // Fallback / Instructions for Admin
                    if (current_user_can('administrator')) {
                        echo '<div class="text-center border border-dashed border-zinc-700 p-8 rounded-xl bg-zinc-900/50">';
                        echo '<i data-lucide="wrench" class="w-10 h-10 text-gray-500 mx-auto mb-4"></i>';
                        echo '<h3 class="text-white font-bold">Configuración Requerida</h3>';
                        echo '<p class="text-gray-400 text-sm mt-2 mb-4">Por favor instala <strong>Contact Form 7</strong> y pega el shortcode en el campo ACF "contact_form_shortcode" o edita este archivo.</p>';
                        echo '<code class="bg-black px-2 py-1 rounded text-xs text-[#00ff41]">[contact-form-7 id="..."]</code>';
                        echo '</div>';
                    } else {
                        echo '<p class="text-center text-gray-400">Formulario de contacto en mantenimiento. Por favor escríbenos directamente a info@cesarascanio.com</p>';
                    }
                }
                ?>
            </div>

        </div>
    </section>

    <!-- VISUAL FOOTER (Not to be confused with footer.php which contains scripts) -->
    <footer class="bg-black py-12 border-t border-zinc-900">
        <div class="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
            <div class="text-left">
                <span class="text-lg font-bold text-white uppercase tracking-tight">Cesar Ascanio <span
                        class="text-gray-500">Systems IA</span></span>
                <p class="text-gray-600 text-xs mt-1">Maracay, Venezuela. Operaciones Globales.</p>
            </div>

            <div class="flex gap-8 text-xs text-gray-500 font-medium">
                <button onclick="showLegal('privacy')" class="hover:text-white transition-colors">Privacidad</button>
                <button onclick="showLegal('terms')" class="hover:text-white transition-colors">Términos de
                    Servicio</button>
                <button onclick="showLegal('sla')" class="hover:text-white transition-colors">SLA &
                    Seguridad</button>
            </div>

            <div class="text-gray-600 text-xs font-mono">
                &copy; 2026. ALL RIGHTS RESERVED.
            </div>
        </div>
    </footer>
</div>

<!-- VISTA 2: PORTAL ELIMINADO PARA USAR PLUGINS (Ultimate Member / WooCommerce) -->

<?php get_footer(); ?>