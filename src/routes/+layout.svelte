<link rel="stylesheet" href="/estilos.css">
<script lang="ts">
  import { onMount } from "svelte";

  let mobileOpen = false;   // panel mobile (sidebar)
  let juegosOpen = false;   // dropdown "juegos" (escritorio)

  let dropdownEl: HTMLElement | null = null;
  let mobilePanelEl: HTMLElement | null = null;

  function toggleMobile() {
    mobileOpen = !mobileOpen;
  }
  function closeMobile() {
    mobileOpen = false;
  }

  function toggleJuegos(event: MouseEvent) {
    event.stopPropagation(); // evitar que el click se propague al document
    juegosOpen = !juegosOpen;
  }

  // cerrar dropdown / panel al hacer click fuera
  onMount(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node | null;

      if (juegosOpen && dropdownEl && target && !dropdownEl.contains(target)) {
        juegosOpen = false;
      }

      if (mobileOpen && mobilePanelEl && target) {
        const clickedHamburger = (target as HTMLElement).closest?.(".hamburger");
        if (!mobilePanelEl.contains(target) && !clickedHamburger) {
          mobileOpen = false;
        }
      }
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  });

</script>
<svelte:head>
  <title>Biblioteca</title>
  <meta name="viewport" content="width=device-width,initial-scale=1" />
</svelte:head>

<nav class="navbar" role="navigation" aria-label="Navegación principal">
  <div class="nav-inner">
    <a class="brand" href="/">
      <div class="brand-logo" aria-hidden="true">B</div>
      <span class="brand-text">biblioteca</span>
    </a>

    <!-- enlaces escritorio -->
    <div class="navlinks">
      <a href="/">Inicio</a>
      <a href="registro">Registro</a>
      <a href="ingresar">ingresar</a>

      <!-- dropdown juegos (escritorio) -->
      <div class="dropdown" bind:this={dropdownEl}>
        <button
          class="drop-btn"
          aria-haspopup="true"
          aria-expanded={juegosOpen}
          on:click|stopPropagation={toggleJuegos}
        >
          juegos ▾
        </button>

        {#if juegosOpen}
          <div class="dropdown-menu" role="menu" id="menu-productos">
            <a class="dropdown-item" href="/ahorcados/ahorcadopolitica" on:click={() => { juegosOpen = false; }}>
              <strong>Ahorcados</strong>
              <small>ahorcados de diversas materias</small>
            </a>
            <a class="dropdown-item" href="/memori/memorites" on:click={() => { juegosOpen = false; }}>
              <strong>Memorites</strong>
              <small>para reconocer momentos históricos</small>
            </a>
            <a class="dropdown-item" href="/sopa-de-letras/sopaletra" on:click={() => { juegosOpen = false; }}>
              <strong>Sopa de letras</strong>
              <small>eventos históricos argentinos</small>
            </a>
          </div>
        {/if}
      </div>


    </div>

    <!-- hamburguesa (móvil) -->
    <button
      class="hamburger"
      aria-controls="mobile-panel"
      aria-expanded={mobileOpen}
      aria-label="Abrir menú"
      on:click={toggleMobile}
    >
      ☰
    </button>
  </div>
</nav>

<!-- panel móvil (sidebar) -->
<aside
  id="mobile-panel"
  class:open={mobileOpen}
  bind:this={mobilePanelEl}
  aria-hidden={!mobileOpen}
  role="dialog"
>
  <div class="mobile-inner">
    <button class="close-btn" aria-label="Cerrar" on:click={closeMobile}>✕</button>

    <nav class="mobile-links">
      <a href="#inicio" on:click={closeMobile}>Inicio</a>
      <a href="#registro" on:click={closeMobile}>Registro</a>

      <details>
        <summary>Juegos</summary>
        <div class="mobile-dropdown">
          <a href="/ahorcados" on:click={closeMobile}>Ahorcados</a>
          <a href="/memorites" on:click={closeMobile}>Memorites</a>
          <a href="/sopa-de-letras" on:click={closeMobile}>Sopa de letras</a>
        </div>
      </details>
      <a href="#login" on:click={closeMobile}>ingresar</a>
    </nav>
  </div>
</aside>

<main class="page">
  <slot />
</main>

<style>
  :global(html,body){ height:100%; margin:0; font-family: Inter, Arial, sans-serif; }

  /* NAVBAR */
  .navbar {
    background: linear-gradient(180deg, #0f172a 0%, #0b1220 100%);
    color: #fff;
    position: sticky;
    top: 0;
    z-index: 1200;
    box-shadow: 0 1px 0 rgba(255,255,255,0.02) inset;
  }

  .nav-inner {
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:16px;
    padding: 12px 18px;
    max-width:1200px;
    margin:0 auto;
  }

  .brand { display:flex; align-items:center; gap:10px; color:inherit; text-decoration:none; }
  .brand-logo { width:32px; height:32px; display:flex; align-items:center; justify-content:center; background:#111827; border-radius:8px; font-weight:700; }
  .brand-text { font-weight:600; }

  /* Desktop links */
  .navlinks { display:flex; gap:12px; align-items:center; }
  .navlinks a { color:inherit; text-decoration:none; padding:6px 10px; border-radius:8px; font-size:14px; }
  .login-btn { border:1px solid rgba(255,255,255,0.06); padding:6px 10px; border-radius:10px; }

  /* Dropdown */
  .dropdown { position:relative; }
  .drop-btn { background:none; border:none; color:inherit; cursor:pointer; padding:6px 10px; border-radius:8px; font:inherit; }
  .drop-btn:hover { background: rgba(255,255,255,0.03); }

  .dropdown-menu {
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    background: #111827;
    padding: 10px;
    border-radius: 10px;
    min-width: 220px;
    display:flex;
    flex-direction:column;
    gap:8px;
    box-shadow: 0 8px 24px rgba(2,6,23,0.6);
    z-index: 1400;
  }

  .dropdown-item { color:#fff; text-decoration:none; padding:8px 10px; border-radius:8px; }
  .dropdown-item small { display:block; font-size:12px; color: rgba(255,255,255,0.75); margin-top:4px; }
  .dropdown-item:hover { background: rgba(255,255,255,0.03); }

  /* Hamburger (mobile) */
  .hamburger {
    background:none; border:none; color:inherit; font-size:22px; cursor:pointer;
    display:none; /* hidden on desktop, shown in media queries */
  }

  /* Mobile panel (sidebar) */
  #mobile-panel {
    position: fixed;
    top: 0;
    left: -320px;
    width: 300px;
    height: 100%;
    background: #071021;
    color: #fff;
    transition: left .28s ease;
    z-index: 1500;
    padding: 18px;
    box-shadow: 4px 0 24px rgba(2,6,23,0.6);
  }
  #mobile-panel.open { left: 0; }

  .mobile-inner { display:flex; flex-direction:column; gap:14px; }
  .close-btn { align-self:flex-end; background:none; border:none; font-size:20px; color:inherit; cursor:pointer; }

  .mobile-links a { color:inherit; text-decoration:none; padding:10px 6px; display:block; border-radius:8px; }
  .mobile-dropdown a { padding-left:10px; display:block; }

  /* Responsive rules */
  @media (max-width: 899px) {
    .navlinks { display:none; }
    .hamburger { display:block; }
  }
  @media (min-width: 900px) {
    #mobile-panel { display:none; }
  }

  /* Main page spacing */
  .page { max-width:1200px; margin: 18px auto; padding: 0 16px 80px; }
</style>