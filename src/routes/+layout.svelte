<link rel="stylesheet" href="/estilos.css">

<script lang="ts">
  import { onMount } from "svelte";

  let { children } = $props();
  
</script>

<svelte:head>
  <nav class="navbar" role="navigation" aria-label="Navegación principal">
    <div class="container row">
      <a class="brand" href="#">
        <div class="brand-logo" aria-hidden="true">B</div>
        <span>biblioteca </span>
      </a><!-- Desktop links -->
      <div class="navlinks" aria-label="Enlaces principales">
        <a href="#inicio">Inicio</a>
        <a href="#registro">registro</a>

        <div class="dropdown" id="drop-productos" aria-expanded="false">
          <button aria-haspopup="true" aria-controls="menu-productos">juegos ▾</button>
          <div class="dropdown-menu" id="menu-productos" role="menu">
            <a class="dropdown-item" href="#producto-a">
              <div>
                <strong>ahorcados</strong>
                <small>ahorcados de diversas materias</small>
              </div>
            </a>
            <a class="dropdown-item" href="#producto-b">
              <div>
                <strong>memorites</strong>
                <small>para reconecer momentos historicos</small>
              </div>
            </a>
            <a class="dropdown-item" href="#producto-c">
              <div>	
                <strong>sopa de letras</strong>
                <small>en cuentra los eventos historicos argentinos</small>
              </div>
            </a>
          </div>
        </div>
        <a
          href="#login"
          style="margin-left:6px; border:1px solid color-mix(in oklab, var(--text) 15%, transparent); border-radius:12px;"
          >Ingresar</a
        >
      </div>

      <!-- Mobile toggle -->
      <button
        class="hamburger"
        id="menu-toggle"
        aria-expanded="false"
        aria-controls="mobile-panel"
        aria-label="Abrir menú"
      >
        ☰
      </button>
    </div>

    <!-- Mobile panel -->
    <div id="mobile-panel" class="mobile-panel" hidden>
      <div class="mobile-links">
        <a href="#inicio">Inicio</a>
        <a href="#servicios">Servicios</a>
        <a href="#precios">Precios</a>
        <details>
          <summary
            style="padding:12px 14px; border:1px solid color-mix(in oklab, var(--text) 10%, transparent); border-radius:12px; cursor:pointer;"
            >Productos</summary
          >
          <div class="mobile-dropdown">
            <a href="#producto-a"> ahorcados</a>
            <a href="#producto-b">memorites</a>
            <a href="#producto-c">¿?</a>
          </div>
        </details>
        <a href="#contacto">registro</a>
        <a href="#login">Ingresar</a>
      </div>
    </div>
  </nav>
</svelte:head>

{@render children?.()}