/**
 * nav.js — Shared navigation for all pages.
 * Include with: <script src="nav.js"></script>
 * The script injects the top bar before <body>'s first child.
 * Pass data-active="pagename" on the script tag to highlight the current link.
 * Example: <script src="nav.js" data-active="map"></script>
 */
(function () {
    const script = document.currentScript;
    const active = script ? script.getAttribute('data-active') : '';

    const links = [
        { key: 'home',    href: 'home.html',                    label: 'Home' },
        { key: 'map',     href: 'index.html',                   label: 'Map' },
        { key: 'dash',    href: 'simpledashboard.html',         label: 'Analytics' },
        { key: 'env',     href: 'environmental-monitoring.html',label: 'Monitor' },
        { key: 'events',  href: 'events.html',                  label: 'Events' },
        { key: 'about',   href: 'about-green-spaces.html',      label: 'About' },
    ];

    const navLinks = links.map(l =>
        `<a href="${l.href}" class="${active === l.key ? 'active' : ''}">${l.label}</a>`
    ).join('');

    const html = `
<header id="kgs-topbar" style="
    position:fixed;top:0;left:0;right:0;height:52px;z-index:9000;
    background:rgba(9,14,29,0.97);backdrop-filter:blur(16px);
    border-bottom:1px solid rgba(255,255,255,0.07);
    display:flex;align-items:center;justify-content:space-between;
    padding:0 24px;gap:16px;font-family:'Inter',system-ui,sans-serif;
">
    <a href="home.html" style="display:flex;align-items:center;gap:9px;text-decoration:none;flex-shrink:0;">
        <div style="width:28px;height:28px;border-radius:7px;background:rgba(27,94,32,0.15);border:1px solid rgba(27,94,32,0.3);display:flex;align-items:center;justify-content:center;color:#4caf50;font-size:.8rem;">
            <i class="fas fa-leaf"></i>
        </div>
        <div>
            <div style="font-weight:700;font-size:.85rem;color:#f1f5f9;line-height:1.2;">Zambia Green Spaces</div>
            <div style="font-size:.6rem;color:#475569;letter-spacing:.3px;">National GIS Platform</div>
        </div>
    </a>

    <nav id="kgs-nav-links" style="display:flex;align-items:center;gap:2px;flex:1;justify-content:center;">
        ${navLinks}
    </nav>

    <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
        <a href="feedback.html" style="display:inline-flex;align-items:center;gap:6px;font-size:.75rem;font-weight:600;padding:5px 12px;border-radius:6px;text-decoration:none;color:#94a3b8;border:1px solid rgba(255,255,255,0.07);transition:all .15s;" onmouseover="this.style.color='#f1f5f9'" onmouseout="this.style.color='#94a3b8'">
            <i class="fas fa-flag"></i> Report
        </a>
        <a href="index.html" style="display:inline-flex;align-items:center;gap:6px;font-size:.75rem;font-weight:700;padding:6px 14px;border-radius:6px;text-decoration:none;background:#1b5e20;color:#090e1d;transition:background .15s;" onmouseover="this.style.background='#4caf50'" onmouseout="this.style.background='#1b5e20'">
            <i class="fas fa-map"></i> Map
        </a>
    </div>
</header>
<style>
#kgs-topbar a[href] { transition: all .15s; }
#kgs-nav-links a {
    color: #94a3b8; text-decoration: none; font-size: .77rem; font-weight: 500;
    padding: 5px 11px; border-radius: 6px;
}
#kgs-nav-links a:hover { color: #f1f5f9; background: rgba(255,255,255,0.04); }
#kgs-nav-links a.active { color: #4caf50; background: rgba(27,94,32,0.12); }
#kgs-nav-links a.active:hover { color: #4caf50; }
@media (max-width: 768px) {
    #kgs-nav-links { display: none !important; }
}
</style>
`;

    // Insert at the very top of body
    document.body.insertAdjacentHTML('afterbegin', html);

    // Add body padding so content doesn't hide under the bar
    // (only on non-map pages — map page manages its own layout)
    const isMapPage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/';
    if (!isMapPage) {
        document.body.style.paddingTop = '52px';
    }
})();
