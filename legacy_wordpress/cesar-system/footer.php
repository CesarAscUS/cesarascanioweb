<!-- MODAL LEGAL -->
<div id="legal-modal"
    class="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm hidden flex items-center justify-center p-4">
    <div
        class="glass-panel w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-xl p-8 border-zinc-700 relative shadow-2xl">
        <button onclick="closeLegal()" class="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
            <i data-lucide="x" class="w-6 h-6"></i>
        </button>

        <div id="legal-content-privacy" class="hidden-section">
            <h2 class="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <i data-lucide="lock" class="text-[#00ff41]"></i> Política de Privacidad
            </h2>
            <div class="text-gray-300 text-sm space-y-4 leading-relaxed font-light">
                <p><strong class="text-white">1. Responsable del Tratamiento:</strong> Cesar Ascanio Systems IA
                    garantiza la confidencialidad absoluta de los datos almacenados en nuestra infraestructura.</p>
                <p><strong class="text-white">2. Alojamiento de Datos:</strong> Sus datos se alojan en servidores
                    Enterprise (Hostinger/Supabase/AWS) bajo estrictos protocolos de encriptación.</p>
                <p><strong class="text-white">3. Uso de IA:</strong> Las herramientas de automatización utilizan
                    APIs empresariales que NO entrenan modelos públicos con sus datos privados.</p>
            </div>
        </div>

        <div id="legal-content-terms" class="hidden-section">
            <h2 class="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <i data-lucide="file-text" class="text-[#00ff41]"></i> Términos de Servicio
            </h2>
            <div class="text-gray-300 text-sm space-y-4 leading-relaxed font-light">
                <p><strong class="text-white">1. Naturaleza del Servicio:</strong> Proveemos arquitectura de
                    software y reventa de infraestructura de alojamiento web.</p>
                <p><strong class="text-white">2. Limitación de Responsabilidad:</strong> Proveemos el servicio "tal
                    cual". No nos hacemos responsables por lucro cesante derivado de caídas de proveedores Tier-1.
                </p>
            </div>
        </div>

        <div id="legal-content-sla" class="hidden-section">
            <h2 class="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <i data-lucide="shield-check" class="text-[#00ff41]"></i> SLA & Seguridad
            </h2>
            <div class="text-gray-300 text-sm space-y-4 leading-relaxed font-light">
                <p><strong class="text-white">1. Uptime Garantizado:</strong> 99.9% anual garantizado por nuestros
                    proveedores de centro de datos.</p>
                <p><strong class="text-white">2. Respuesta a Incidentes:</strong> <br> - Crítico (Sitio Caído): < 4
                        Horas <br> - Estándar: < 24 Horas</p>
            </div>
        </div>
    </div>
</div>

<!-- MOBILE MENU OVERLAY -->
<div id="mobile-menu"
    class="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl hidden-section flex flex-col items-center justify-center space-y-10 fade-in">
    <button onclick="toggleMobileMenu()" class="absolute top-6 right-6 text-gray-400 hover:text-white p-2">
        <i data-lucide="x" class="w-8 h-8"></i>
    </button>
    <div class="text-center space-y-6">
        <a href="#soluciones" onclick="toggleMobileMenu(); goToHome()"
            class="block text-2xl font-bold text-white hover:text-[#00ff41] transition-colors">Soluciones</a>
        <a href="#sobre-mi" onclick="toggleMobileMenu(); goToHome()"
            class="block text-2xl font-bold text-white hover:text-[#00ff41] transition-colors">Sobre Mí</a>
        <a href="#hosting" onclick="toggleMobileMenu(); goToHome()"
            class="block text-2xl font-bold text-white hover:text-[#00ff41] transition-colors">Hosting</a>
        <a href="#portafolio" onclick="toggleMobileMenu(); goToHome()"
            class="block text-2xl font-bold text-white hover:text-[#00ff41] transition-colors">Portafolio</a>
        <a href="#contacto" onclick="toggleMobileMenu(); goToHome()"
            class="block text-2xl font-bold text-white hover:text-[#00ff41] transition-colors">Contacto</a>
    </div>
    <button onclick="toggleMobileMenu(); togglePortal()"
        class="text-lg font-bold text-[#00ff41] border border-[#00ff41] px-8 py-3 rounded-lg hover:bg-[#00ff41] hover:text-black transition-all">
        Área Clientes
    </button>
</div>

<?php wp_footer(); ?>

<!-- SCRIPTS -->
<script>
    // Inicializar Iconos
    lucide.createIcons();

    // ----------------------------------------------------
    // LÓGICA DE APLICACIÓN (SPA)
    // ----------------------------------------------------

    let isLoggedIn = false;

    function togglePortal() {
        const landing = document.getElementById('landing-view');
        const portal = document.getElementById('portal-view');
        const btnText = document.getElementById('portal-btn-text');
        const publicMenu = document.getElementById('public-menu');

        if (landing.classList.contains('hidden-section')) {
            goToHome();
        } else {
            landing.classList.add('hidden-section');
            portal.classList.remove('hidden-section');
            portal.classList.add('fade-in');
            btnText.innerText = "Volver al Inicio";
            publicMenu.classList.add('hidden');

            if (isLoggedIn) {
                document.getElementById('login-screen').classList.add('hidden-section');
                document.getElementById('dashboard-ui').classList.remove('hidden-section');
            }
        }
    }

    function goToHome() {
        const landing = document.getElementById('landing-view');
        const portal = document.getElementById('portal-view');
        const btnText = document.getElementById('portal-btn-text');
        const publicMenu = document.getElementById('public-menu');

        landing.classList.remove('hidden-section');
        landing.classList.add('fade-in');
        portal.classList.add('hidden-section');
        btnText.innerText = isLoggedIn ? "Mi Panel" : "Área Clientes";
        publicMenu.classList.remove('hidden');
    }

    function checkCredentials() {
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPass').value;
        const errorMsg = document.getElementById('loginError');

        // Simulación de Credenciales "Demo"
        if(email === 'demo@cliente.com' && pass.length > 0) {
            doLogin();
        } else {
            errorMsg.classList.remove('hidden-section');
            errorMsg.classList.add('fade-in');
            setTimeout(() => {
                errorMsg.classList.add('hidden-section');
            }, 3000);
        }
    }

    function doLogin() {
        isLoggedIn = true;
        const loginScreen = document.getElementById('login-screen');
        const dashboardUi = document.getElementById('dashboard-ui');
        const btnText = document.getElementById('portal-btn-text');

        loginScreen.style.opacity = '0';
        setTimeout(() => {
            loginScreen.classList.add('hidden-section');
            dashboardUi.classList.remove('hidden-section');
            dashboardUi.classList.add('fade-in');
            btnText.innerText = "Volver al Inicio";
        }, 300);
    }

    function doLogout() {
        isLoggedIn = false;
        // Reset View
        const loginScreen = document.getElementById('login-screen');
        const dashboardUi = document.getElementById('dashboard-ui');
        
        dashboardUi.classList.add('hidden-section');
        loginScreen.classList.remove('hidden-section');
        loginScreen.style.opacity = '1';
        
        // Clear Inputs
        if(document.getElementById('loginEmail')) document.getElementById('loginEmail').value = '';
        if(document.getElementById('loginPass')) document.getElementById('loginPass').value = '';
    }

    function switchTab(tabName) {
        ['resumen', 'hosting', 'facturacion', 'soporte'].forEach(t => {
            document.getElementById('tab-' + t).classList.add('hidden-section');
            document.getElementById('nav-' + t).classList.remove('active');
        });

        document.getElementById('tab-' + tabName).classList.remove('hidden-section');
        document.getElementById('tab-' + tabName).classList.add('fade-in');
        document.getElementById('nav-' + tabName).classList.add('active');
        lucide.createIcons();
    }

    // --- MODALES LEGALES ---
    function showLegal(type) {
        const modal = document.getElementById('legal-modal');
        const contents = ['privacy', 'terms', 'sla'];

        contents.forEach(c => document.getElementById('legal-content-' + c).classList.add('hidden-section'));
        document.getElementById('legal-content-' + type).classList.remove('hidden-section');

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        modal.classList.add('fade-in');
    }

    function closeLegal() {
        const modal = document.getElementById('legal-modal');
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }

    // --- MENU MOVIL ---
    function toggleMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        if (menu.classList.contains('hidden-section')) {
            menu.classList.remove('hidden-section');
            menu.classList.add('fade-in');
        } else {
            menu.classList.add('hidden-section');
        }
    }

    document.getElementById('legal-modal').addEventListener('click', function (e) {
        if (e.target === this) closeLegal();
    });

    // --- CONTACT FORM AJAX ---
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btn = document.getElementById('submitBtn');
            const btnText = document.getElementById('btnText');
            const responseText = document.getElementById('formResponse');
            
            // Loading State
            btn.disabled = true;
            btnText.innerText = "Enviando...";
            btn.classList.add('opacity-75');
            
            const formData = new FormData(this);
            formData.append('action', 'send_contact_form');
            
            // Use fetch to send to WP AJAX
            fetch(caesar_ajax_obj.ajaxurl, {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if(data.success) {
                    responseText.innerText = data.data.message;
                    responseText.className = "text-center text-[10px] text-[#00ff41] mt-4 fade-in font-bold";
                    contactForm.reset();
                } else {
                    responseText.innerText = data.data.message || 'Error desconocido';
                    responseText.className = "text-center text-[10px] text-red-500 mt-4 fade-in font-bold";
                }
            })
            .catch(error => {
                console.error('Error:', error);
                responseText.innerText = "Error de conexión. Intenta más tarde.";
                responseText.className = "text-center text-[10px] text-red-500 mt-4 fade-in font-bold";
            })
            .finally(() => {
                btn.disabled = false;
                btnText.innerText = "Enviar Mensaje";
                btn.classList.remove('opacity-75');
                
                // Clear message after 5 seconds
                setTimeout(() => {
                    responseText.innerText = "";
                }, 5000);
            });
        });
    }

    // --- MATRIX RAIN (OPTIMIZADO) ---
    const canvas = document.getElementById('matrixCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '01';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#00ff41'; // Verde Matrix Puro
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = chars.charAt(Math.floor(Math.random() * chars.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }
    setInterval(drawMatrix, 50);
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
</script>
</body>

</html>