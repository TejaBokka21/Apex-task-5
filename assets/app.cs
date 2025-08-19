/* ===== Base / Reset ===== */
*{box-sizing:border-box}
:root{
  --bg: #0b1220;
  --elev: 255,255,255;
  --card: rgba(255,255,255,0.06);
  --text: #e6eefc;
  --muted: #9fb0cd;
  --accent: #7cddfb;
  --primary: #5de2a5;
  --danger: #ff6b6b;
  --shadow: 0 10px 30px rgba(0,0,0,.25);
  --radius: 14px;
  --container: min(1100px, 92vw);
}

@media (prefers-color-scheme: light){
  :root{
    --bg: #f7f9fc;
    --card: rgba(0,0,0,0.04);
    --text: #0b1220;
    --muted: #496189;
    --accent: #0077ff;
    --primary: #2ca36c;
  }
}

html,body{margin:0;padding:0}
body{
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji","Segoe UI Emoji";
  background: var(--bg);
  color: var(--text);
  line-height:1.6;
  -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;
}
img{max-width:100%;display:block;border-radius:var(--radius)}
a{color:inherit}

/* Accessibility */
.sr-only{position:absolute;left:-9999px}
.skip-link{position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden}
.skip-link:focus{left:1rem;top:1rem;width:auto;height:auto;padding:.5rem .75rem;background:#000;color:#fff;border-radius:8px;z-index:9999}

/* Containers & Layout */
.container{width:var(--container);margin-inline:auto}
.section{padding:clamp(48px,6vw,88px) 0}
.section.alt{background:linear-gradient(180deg, transparent, rgba(var(--elev),.04))}

.section-head{margin-bottom:24px}
.section-head h2{font-size:clamp(1.5rem,2.6vw,2rem);margin:0;color:var(--accent)}
.muted{color:var(--muted)}

/* Header */
.site-header{position:sticky;top:0;backdrop-filter:saturate(1.3) blur(12px); background:rgba(10,14,25,.6);border-bottom:1px solid rgba(255,255,255,.08); z-index:50}
@supports not (backdrop-filter: blur(12px)){.site-header{background:rgba(10,14,25,.9)}}

.header-inner{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 0}
.brand{font-weight:800;letter-spacing:.5px;text-decoration:none}
.brand .dot{color:var(--accent)}

.nav{display:flex;align-items:center;gap:14px}
.nav a{padding:.5rem .75rem;border-radius:10px;text-decoration:none;color:var(--text)}
.nav a:hover{background:rgba(255,255,255,.06)}
.nav-toggle{display:none;border:1px solid rgba(255,255,255,.15);background:transparent;color:var(--text);padding:.4rem .6rem;border-radius:8px}

@media (max-width: 860px){
  .nav-toggle{display:inline-block}
  .nav{position:fixed;inset:60px 12px auto 12px;background:rgba(10,14,25,.95);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:10px;display:none;flex-direction:column}
  .nav.open{display:flex}
}

/* Hero */
.hero{padding:clamp(56px,7vw,120px) 0}
.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:32px;align-items:center}
.hero-copy h1{font-size:clamp(1.8rem,3.5vw,2.6rem);line-height:1.2;margin:0}
.accent{color:var(--primary)}
.cta-row{display:flex;gap:12px;margin:18px 0 10px}
.hero-highlights{display:flex;gap:10px;flex-wrap:wrap;color:var(--muted);padding:0;margin:14px 0;list-style:none}
.hero-visual img{box-shadow:var(--shadow)}

@media (max-width: 900px){
  .hero-grid{grid-template-columns:1fr}
}

/* Cards / Grids */
.card{background:var(--card);border:1px solid rgba(255,255,255,.08);border-radius:var(--radius);padding:18px}
.grid{display:grid;gap:16px}
.cards-3{grid-template-columns:repeat(3,1fr)}
@media (max-width: 900px){.cards-3{grid-template-columns:repeat(2,1fr)}}
@media (max-width: 600px){.cards-3{grid-template-columns:1fr}}

.about-grid{display:grid;grid-template-columns:2fr 2fr 1.2fr;gap:16px}
@media (max-width: 1000px){.about-grid{grid-template-columns:1fr 1fr}}
@media (max-width: 640px){.about-grid{grid-template-columns:1fr}}

.project .card-body{padding-top:12px}
.tag-row{display:flex;gap:8px;flex-wrap:wrap}
.tag-row span{font-size:.82rem;padding:.25rem .5rem;border-radius:999px;background:rgba(255,255,255,.08)}

/* Toolbar */
.toolbar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.filters, .sorter{display:flex;gap:12px;align-items:center}
label{display:flex;gap:8px;align-items:center;font-size:.95rem;color:var(--muted)}
select{appearance:none;background:var(--card);border:1px solid rgba(255,255,255,.14);color:var(--text);padding:.5rem .75rem;border-radius:10px}

/* Buttons */
.btn, .icon-btn{cursor:pointer;border:none}
.btn{padding:.6rem .9rem;border-radius:10px;font-weight:600}
.btn-primary{background:var(--primary);color:#07151a}
.btn-outline{border:1px solid rgba(255,255,255,.2);background:transparent}
.btn-outline:hover{background:rgba(255,255,255,.06)}
.btn-ghost{background:transparent;border:1px solid rgba(255,255,255,.2);border-radius:10px;padding:.45rem .6rem}
.btn-accent{background:var(--accent);color:#04121f}
.icon-btn{background:transparent;color:var(--text);border:1px solid rgba(255,255,255,.2);padding:.25rem .6rem;border-radius:10px}
.badge{display:inline-block;min-width:1.25rem;text-align:center;padding:.1rem .35rem;border-radius:999px;background:#fff;color:#000;margin-left:.4rem}

/* Lists & Pills */
.pill-row{display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:10px 0;list-style:none}
.pill-row li{background:rgba(255,255,255,.08);padding:.35rem .6rem;border-radius:999px}

/* Stats */
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.stats dt{font-size:.9rem;color:var(--muted)}
.stats dd{font-weight:800;margin:0}

/* Contact form (floating labels) */
.contact-form{max-width:700px;margin:0 auto}
.field{position:relative;margin-bottom:14px}
.field input,.field textarea{
  width:100%;background:transparent;border:1px solid rgba(255,255,255,.2);border-radius:10px;padding:14px;color:var(--text)
}
.field label{
  position:absolute;left:12px;top:12px;padding:0 .3rem;background:var(--bg);color:var(--muted);
  transition:.2s;pointer-events:none
}
.field input:focus+label,
.field input:not(:placeholder-shown)+label,
.field textarea:focus+label,
.field textarea:not(:placeholder-shown)+label{top:-10px;font-size:.8rem;color:var(--accent)}
.actions{display:flex;gap:10px;align-items:center;margin-top:10px}
#formMessage{min-height:1.2em}

/* Cart Drawer */
.cart-drawer{position:fixed;right:-380px;top:0;height:100dvh;width:min(92vw,380px);background:rgba(18,22,35,.98);border-left:1px solid rgba(255,255,255,.12);transition:right .28s ease;z-index:60;display:flex;flex-direction:column}
.cart-drawer.open{right:0}
.scrim{position:fixed;inset:0;background:rgba(0,0,0,.45);backdrop-filter:blur(2px);z-index:55}
.cart-head,.cart-foot{padding:14px;border-bottom:1px solid rgba(255,255,255,.1)}
.cart-foot{border-bottom:none;border-top:1px solid rgba(255,255,255,.1);margin-top:auto}
.cart-items{list-style:none;margin:0;padding:10px;display:grid;gap:10px;overflow:auto}
.cart-items li{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:10px}
.cart-items img{width:56px;height:56px;object-fit:cover;border-radius:8px}

/* Footer */
.site-footer{padding:18px 0;border-top:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.02)}
.footer-grid{display:flex;align-items:center;justify-content:space-between}
.social a{display:inline-block;padding:.35rem .55rem;border:1px solid rgba(255,255,255,.2);border-radius:8px;margin-left:8px;text-decoration:none}

/* Reveals */
.reveal{opacity:0;transform:translateY(10px)}
.reveal.in{opacity:1;transform:none;transition:opacity .4s ease, transform .4s ease}
@media (prefers-reduced-motion: reduce){
  .reveal,.reveal.in{transition:none}
}

/* Utilities */
[data-elevate]{box-shadow:0 2px 18px rgba(0,0,0,.12)}
.hidden{display:none}