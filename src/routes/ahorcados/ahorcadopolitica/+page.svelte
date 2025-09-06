<script>
  import { onMount } from "svelte";
  import { browser } from "$app/environment";

  const categorias = {
    quimica: ["carbono", "hidrogeno", "hidrato de carbono", "hidrocarburos", "potacio"],
    politica: ["democracia", "estado", "gobierno", "constitucion", "voto"]
  };

  let categoriaSeleccionada = "quimica";
  let palabra = "";
  let displayPalabra = []; // aquí se van colocando las letras correctas
  let letrasAdivinadas = [];
  let letrasIncorrectas = [];
  let vidas = 6;
  let mensaje = "";
  const abecedario = "abcdefghijklmnopqrstuvwxyz".split("");
  let botones = [];
  let juegoListo = false;

  onMount(() => {
    if (browser) {
      iniciarJuego();
      juegoListo = true;
    }
  });

  function iniciarJuego() {
    const palabras = categorias[categoriaSeleccionada];
    palabra = palabras[Math.floor(Math.random() * palabras.length)].toLowerCase();
    letrasAdivinadas = [];
    letrasIncorrectas = [];
    vidas = 6;
    mensaje = "";
    botones = abecedario.map(l => ({ letra: l, deshabilitado: false }));
    // Inicializar displayPalabra con _ y espacios
    displayPalabra = palabra.split("").map(l => (l === " " ? " " : "_"));
  }

  function verificarLetra(letra) {
    if (letrasAdivinadas.includes(letra) || letrasIncorrectas.includes(letra)) return;

    if (palabra.includes(letra)) {
      letrasAdivinadas = [...letrasAdivinadas, letra];
      // colocar letra en todas sus posiciones en displayPalabra
      palabra.split("").forEach((l, idx) => {
        if (l === letra) displayPalabra[idx] = letra.toUpperCase();
      });
    } else {
      letrasIncorrectas = [...letrasIncorrectas, letra];
      vidas--;
    }

    verificarJuego();
  }

  function verificarJuego() {
    if (!displayPalabra.includes("_")) {
      mensaje = "🎉 ¡Ganaste!";
      deshabilitarBotones();
    } else if (vidas === 0) {
      mensaje = `💀 ¡Perdiste! La palabra era: ${palabra.toUpperCase()}`;
      deshabilitarBotones();
    }
  }

  function deshabilitarBotones() {
    botones = botones.map(b => ({ ...b, deshabilitado: true }));
  }

  function cambiarCategoria(e) {
    categoriaSeleccionada = e.target.value;
    iniciarJuego();
  }
</script>

<style>
  h1 { color: #333; }
  #palabra { font-size: 80px; letter-spacing: 70px; margin: 60px; }
  #letras { margin-top: 20px; }
  button.letra { padding:10px; margin:5px; font-size:18px; width:40px; cursor:pointer; }
  button.letra:disabled { background-color: #ccc; cursor: not-allowed; }
  #vidas { font-size:20px; margin-top:20px; color:#e74c3c; }
  #mensaje { font-size:24px; margin-top:30px; font-weight:bold; }
  button.reiniciar { margin-top:20px; font-size:18px; padding:10px 20px; cursor:pointer; }
  select { padding:5px 10px; font-size:16px; margin-bottom:20px; }
  #historial { margin-top: 20px; font-size: 18px; color: #333; }
</style>

<h1>🎮 Juego del Ahorcado</h1>

{#if juegoListo}
  <label>Selecciona categoría: 
    <select bind:value={categoriaSeleccionada} on:change={cambiarCategoria}>
      {#each Object.keys(categorias) as cat}
        <option value={cat}>{cat}</option>
      {/each}
    </select>
  </label>

  <div id="palabra">{displayPalabra.join("")}</div>

  <div id="letras">
    {#each botones as boton (boton.letra)}
      <button 
        class="letra" 
        on:click={() => { boton.deshabilitado = true; verificarLetra(boton.letra); }} 
        disabled={boton.deshabilitado}>
        {boton.letra.toUpperCase()}
      </button>
    {/each}
  </div>

  <div id="vidas">Vidas: {vidas}</div>
  <div id="mensaje">{mensaje}</div>

  <div id="historial">
    Letras incorrectas: {letrasIncorrectas.join(", ").toUpperCase()}
  </div>

  <button class="reiniciar" on:click={iniciarJuego}>Reiniciar Juego</button>
{/if}
