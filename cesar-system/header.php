<!DOCTYPE html>
<html <?php language_attributes(); ?> class="scroll-smooth">

<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Open Graph Metadata is best handled by SEO plugins (Yoast/RankMath), 
         but we keep basic ones here if no plugin is active -->
    <?php if (!did_action('wp_head')): ?>
        <meta name="description" content="<?php bloginfo('description'); ?>">
    <?php endif; ?>

    <?php wp_head(); ?>

    <style>
        /* Matrix Canvas Override for WP Admin Bar */
        <?php if (is_admin_bar_showing()): ?>#matrixCanvas {
                top: 32px;
                height: calc(100% - 32px);
            }

            @media screen and (max-width: 782px) {
                #matrixCanvas {
                    top: 46px;
                    height: calc(100% - 46px);
                }
            }

        <?php endif; ?>
    </style>
</head>

<body <?php body_class('selection:bg-zinc-800 selection:text-[#00ff41]'); ?>>
    <?php wp_body_open(); ?>

    <!-- FONDO MATRIX -->
    <canvas id="matrixCanvas"></canvas>

    <!-- NAVEGACIÓN -->
    <nav class="fixed w-full z-50 glass-nav transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-20">
                <!-- LOGO -->
                <div class="flex items-center gap-3 cursor-pointer group"
                    onclick="if(typeof goToHome === 'function') goToHome(); else window.location.href='<?php echo home_url(); ?>'">
                    <div
                        class="w-10 h-10 bg-zinc-900 border border-zinc-700 rounded-lg flex items-center justify-center text-white font-bold group-hover:border-[#00ff41] transition-all shadow-lg shadow-black/50">
                        <span class="group-hover:text-[#00ff41] transition-colors">CA</span>
                    </div>
                    <div class="hidden sm:block">
                        <span class="text-sm font-bold tracking-tight text-white uppercase block leading-none">Cesar
                            Ascanio</span>
                        <span
                            class="text-[10px] text-gray-500 font-mono tracking-widest uppercase block leading-none mt-1 group-hover:text-gray-300 transition-colors">Systems
                            IA</span>
                    </div>
                </div>

                <!-- MENU -->
                <div class="flex items-center space-x-6">
                    <div id="public-menu" class="hidden md:flex items-center space-x-8">
                        <a href="#soluciones" onclick="if(typeof goToHome === 'function') goToHome()"
                            class="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">Soluciones</a>
                        <a href="#sobre-mi" onclick="if(typeof goToHome === 'function') goToHome()"
                            class="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">Sobre
                            Mí</a>
                        <a href="#hosting" onclick="if(typeof goToHome === 'function') goToHome()"
                            class="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">Hosting</a>
                        <a href="#portafolio" onclick="if(typeof goToHome === 'function') goToHome()"
                            class="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">Portafolio</a>
                        <a href="#contacto" onclick="if(typeof goToHome === 'function') goToHome()"
                            class="text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">Contacto</a>
                    </div>

                    <button onclick="if(typeof togglePortal === 'function') togglePortal()"
                        class="hidden md:flex glass-panel text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide items-center gap-2 hover:bg-zinc-800 group transition-all">
                        <i data-lucide="shield"
                            class="w-4 h-4 text-gray-400 group-hover:text-[#00ff41] transition-colors"></i>
                        <span id="portal-btn-text">Área Clientes</span>
                    </button>

                    <!-- HAMBURGER MENU BUTTON -->
                    <button onclick="if(typeof toggleMobileMenu === 'function') toggleMobileMenu()"
                        class="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <i data-lucide="menu" class="w-6 h-6"></i>
                    </button>
                </div>
            </div>
        </div>
    </nav>