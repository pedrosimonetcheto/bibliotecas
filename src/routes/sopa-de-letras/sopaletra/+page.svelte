<script>
  import { onMount } from "svelte";

  let categorias = {};
  let categoriaSeleccionada = "";
  let palabras = [];
  let GRID = [];
  const ROWS = 11,
    COLS = 16;
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  // Estados del juego
  let selecting = false;
  let start = null;
  let path = [];
  let foundSet = [];
  let selectedCells = [];
  let foundCells = [];

  // === Cargar categorías del backend ===
  onMount(async () => {
    try {
      const res = await fetch("/api/sopa-de-letras", { method: "GET" });
      const data = await res.json();
      categorias = data.categorias;
    } catch (err) {
      console.warn("Error al cargar categorías, usando fallback");
      categorias = {
        historia: ["SANMARTIN", "BELGRANO", "EVITA", "PERON", "SARMIENTO"],
        deportistas: ["MESSI", "MARADONA","DI MARIA","tevez","agüero","fillol","bastituta","vilas","potro","sabitini","ginobili","scola","campazzo"],
      };
    }
  });

  // === Iniciar o reiniciar juego ===
  function iniciarJuego() {
    if (!categoriaSeleccionada) {
      alert("Selecciona una categoría antes de empezar.");
      return;
    }
    palabras = categorias[categoriaSeleccionada];
    GRID = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
    placeWords();
    fillEmpty();
    resetState();
  }

  function resetState() {
    selecting = false;
    start = null;
    path = [];
    foundSet = [];
    selectedCells = [];
    foundCells = [];
  }

  function placeWords() {
    const directions = [
      { dr: 0, dc: 1 },
      { dr: 0, dc: -1 },
      { dr: 1, dc: 0 },
      { dr: -1, dc: 0 },
      { dr: 1, dc: 1 },
      { dr: -1, dc: -1 },
      { dr: 1, dc: -1 },
      { dr: -1, dc: 1 },
    ];

    palabras.forEach((word) => {
      const W = word.toUpperCase();
      let placed = false,
        attempts = 0;
      while (!placed && attempts < 400) {
        attempts++;
        const dir = directions[Math.floor(Math.random() * directions.length)];
        const r = Math.floor(Math.random() * ROWS);
        const c = Math.floor(Math.random() * COLS);

        let ok = true;
        for (let i = 0; i < W.length; i++) {
          const rr = r + dir.dr * i,
            cc = c + dir.dc * i;
          if (
            rr < 0 ||
            rr >= ROWS ||
            cc < 0 ||
            cc >= COLS ||
            (GRID[rr][cc] && GRID[rr][cc] !== W[i])
          ) {
            ok = false;
            break;
          }
        }
        if (!ok) continue;
        for (let i = 0; i < W.length; i++) {
          GRID[r + dir.dr * i][c + dir.dc * i] = W[i];
        }
        placed = true;
      }
    });
  }

  function fillEmpty() {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!GRID[r][c])
          GRID[r][c] = letters[Math.floor(Math.random() * letters.length)];
      }
    }
  }

  // === Selección de letras ===
  const coords = (r, c) => ({ r, c });
  const getWordFromPath = (p) => p.map((x) => GRID[x.r][x.c]).join("");

  const handleMouseDown = (r, c) => {
    selecting = true;
    start = coords(r, c);
    path = [start];
    selectedCells = [`${r},${c}`];
  };

  const handleMouseEnter = (r, c) => {
    if (!selecting) return;
    const end = coords(r, c);
    const dr = end.r - start.r;
    const dc = end.c - start.c;
    const len = Math.max(Math.abs(dr), Math.abs(dc));
    const stepR = dr === 0 ? 0 : dr / Math.abs(dr);
    const stepC = dc === 0 ? 0 : dc / Math.abs(dc);
    if (!(dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc))) return;

    let rr = start.r,
      cc = start.c;
    path = [];
    let tempSel = [];
    for (let i = 0; i <= len; i++) {
      path.push({ r: rr, c: cc });
      tempSel.push(`${rr},${cc}`);
      rr += stepR;
      cc += stepC;
    }
    selectedCells = tempSel; // Forzar reactividad
  };

  const handleMouseUp = () => {
    if (!selecting) return;
    selecting = false;
    const word = getWordFromPath(path);
    const rev = word.split("").reverse().join("");
    const found = palabras.find((w) => w === word || w === rev);
    if (found) {
      foundCells = [...foundCells, ...path.map((p) => `${p.r},${p.c}`)];
      //foundSet.add(found);
      if (!foundSet.includes(found)) {
        foundSet = [...foundSet, found]; // 👈 fuerza actualización reactiva
      }
      if (foundSet.size === palabras.length) {
        alert("¡Ganaste! 🎉");
      }
    }
    selectedCells = [];
  };
</script>

<div class="page">
  <h1>Sopa de Letras</h1>

  <div class="game">
    <div
      class="board"
      style={`grid-template-columns: repeat(${COLS}, 42px);`}
      on:mouseup={handleMouseUp}
      on:mouseleave={() => (selecting = false)}
    >
      {#each GRID as row, r}
        {#each row as letter, c}
          <div
            class="cell
              {selectedCells.includes(`${r},${c}`) ? 'sel' : ''} 
              {foundCells.includes(`${r},${c}`) ? 'found' : ''}"
            on:mousedown={() => handleMouseDown(r, c)}
            on:mouseenter={() => handleMouseEnter(r, c)}
          >
            {letter}
          </div>
        {/each}
      {/each}
    </div>

    <aside class="sidebar">
      <div>
        <label>Seleccionar Categoría:</label>
        <select bind:value={categoriaSeleccionada}>
          <option value="">-- Elegí una --</option>
          {#each Object.keys(categorias) as cat}
            <option value={cat}>{cat}</option>
          {/each}
        </select>
      </div>

      <div class="controls">
        <button on:click={iniciarJuego}>Iniciar Juego</button>
        <button on:click={iniciarJuego}>Reiniciar</button>
      </div>

      <div class="words">
        {#each palabras as w}
          <div class={foundSet.includes(w) ? "word found" : "word"}>{w}</div>
        {/each}
      </div>
    </aside>
  </div>
</div>

<style>
  .page {
    max-width: 1100px;
    margin: 18px auto;
    padding: 16px;
    color: #fff;
    background: #071026;
  }
  .game {
    display: grid;
    grid-template-columns: 1fr 280px;
    gap: 20px;
  }
  .board {
    display: grid;
    gap: 6px;
    justify-content: center;
  }
  .cell {
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #111827;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
    user-select: none;
    transition: background 0.15s ease;
  }
  .cell.sel {
    background: #2563eb;
  }
  .cell.found {
    background: #10b981;
    color: #fff;
  }
  .sidebar {
    background: #0b1220;
    padding: 14px;
    border-radius: 12px;
  }
  .controls {
    margin-top: 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  select,
  button {
    padding: 8px 12px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    background: #111827;
    color: #fff;
  }
  .word {
    margin-top: 5px;
  }
  .word.found {
    color: #10b981;
    text-decoration: line-through;
  }
</style>
