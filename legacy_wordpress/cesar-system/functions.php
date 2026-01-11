<?php
/**
 * Funciones y definiciones del tema Cesar Ascanio Systems IA.
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly.
}

function cesar_system_scripts()
{
    // 1. Tailwind CSS (CDN)
    wp_enqueue_script('tailwindcss', 'https://cdn.tailwindcss.com', array(), '3.4.1', false);

    // 2. Lucide Icons
    wp_enqueue_script('lucide-icons', 'https://unpkg.com/lucide@latest', array(), 'latest', false);

    // 3. Google Fonts
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap', array(), null);

    // 4. Main Theme Styles (Inline from index.html)
    // En un entorno de producción real, esto debería ir en un archivo CSS separado en /assets/css/main.css
    // Por simplicidad en esta migración, lo inyectamos aquí.
    $custom_css = "
        /* ESTILOS MATRIX / STEALTH */
        :root { --color-matrix: #00ff41; --color-bg: #050505; }
        body { font-family: 'Inter', sans-serif; background-color: var(--color-bg); color: #ffffff; overflow-x: hidden; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        #matrixCanvas { position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; opacity: 0.12; pointer-events: none; }
        .glass-panel { background: rgba(15, 15, 15, 0.6); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.08); transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .glass-panel:hover { border-color: rgba(255, 255, 255, 0.2); background: rgba(25, 25, 25, 0.8); box-shadow: 0 0 40px rgba(0, 255, 65, 0.03); }
        .glass-nav { background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255, 255, 255, 0.05); }
        .gradient-text { background: linear-gradient(to right, #ffffff, #9ca3af); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
        .hidden-section { display: none !important; }
        .fade-in { animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; transform: translateY(20px); }
        @keyframes fadeIn { to { opacity: 1; transform: translateY(0); } }
        .badge-success { background: rgba(0, 255, 65, 0.1); color: #00ff41; border: 1px solid rgba(0, 255, 65, 0.2); padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 700; }
        .badge-neutral { background: rgba(255, 255, 255, 0.05); color: #9ca3af; border: 1px solid rgba(255, 255, 255, 0.1); padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 700; }
        .input-dark { background: rgba(0, 0, 0, 0.5); border: 1px solid rgba(255, 255, 255, 0.1); color: white; transition: all 0.3s; }
        .input-dark:focus { border-color: #00ff41; outline: none; box-shadow: 0 0 0 1px rgba(0, 255, 65, 0.1); }
        
        /* WordPress Admin Bar Fix */
        .admin-bar nav { top: 32px; }
        @media screen and (max-width: 782px) { .admin-bar nav { top: 46px; } }
    ";
    wp_add_inline_style('google-fonts', $custom_css);
}
add_action('wp_enqueue_scripts', 'cesar_system_scripts');

function cesar_system_setup()
{
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'cesar-system'),
    ));
}
add_action('after_setup_theme', 'cesar_system_setup');

// Definir variable AJAX en el Frontend
function cesar_system_ajax_var()
{
    echo '<script type="text/javascript">
            var caesar_ajax_obj = { "ajaxurl": "' . admin_url('admin-ajax.php') . '" };
          </script>';
}
add_action('wp_head', 'cesar_system_ajax_var');

// Procesar Formulario de Contacto
add_action('wp_ajax_send_contact_form', 'handle_contact_form');
add_action('wp_ajax_nopriv_send_contact_form', 'handle_contact_form');

function handle_contact_form()
{
    // Verificación básica de seguridad (Nonce podría agregarse para mayor seguridad)
    // if ( ! check_ajax_referer( 'contact_nonce', 'nonce', false ) ) { ... }

    $name = sanitize_text_field($_POST['name']);
    $email = sanitize_email($_POST['email']);
    $message = sanitize_textarea_field($_POST['message']);

    if (empty($name) || empty($email) || empty($message)) {
        wp_send_json_error(array('message' => 'Por favor completa todos los campos.'));
    }

    $to = get_option('admin_email'); // Envía al email del administrador del sitio
    $subject = "Nuevo Contacto Web: $name";
    $body = "Nombre: $name\nEmail: $email\n\nMensaje:\n$message";
    // Intentar forzar un header 'From' válido para hostings compartidos
    $admin_email = get_option('admin_email');
    $domain = $_SERVER['SERVER_NAME'];
    $from_email = "wordpress@" . $domain; // Ejemplo: wordpress@cesarascanio.rf.gd

    $headers = array();
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
    $headers[] = 'From: Sistemas IA <' . $from_email . '>';
    $headers[] = 'Reply-To: ' . $name . ' <' . $email . '>';

    if (wp_mail($to, $subject, $body, $headers)) {
        wp_send_json_success(array('message' => '¡Mensaje recibido! Te contactaré pronto.'));
    } else {
        wp_send_json_error(array('message' => 'Hubo un error al enviar el correo. Intenta nuevamente.'));
    }
}
