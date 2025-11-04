<script>
  let base = ["🐶","🐱","🐸","🐵","🐯","🐰"];

  let cards = shuffle([...base, ...base].map((symbol, i) => ({
    id: i,
    symbol,
    flipped: false,
    matched: false
  })));

  let first = null;
  let second = null;
  let lock = false;

  function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
  }

  function flip(card) {
    if (lock || card.flipped || card.matched) return;

    card.flipped = true;
    cards = [...cards]; // 👈 Forzar actualización

    if (!first) {
      first = card;
    } else {
      second = card;
      lock = true;

      setTimeout(() => {
        if (first.symbol === second.symbol) {
          first.matched = true;
          second.matched = true;
        } else {
          first.flipped = false;
          second.flipped = false;
        }

        cards = [...cards]; // 👈 Actualizamos otra vez

        first = null;
        second = null;
        lock = false;
      }, 700);
    }
  }

  function resetGame() {
    cards = shuffle(cards.map(c => ({
      ...c,
      flipped: false,
      matched: false
    })));
    first = null;
    second = null;
  }
</script>

<style>
  .game {
    display: grid;
    grid-template-columns: repeat(4, 80px);
    gap: 10px;
    justify-content: center;
    margin-top: 20px;
  }

  .card {
    width: 80px;
    height: 80px;
    background: #1e293b;
    color: #fff;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 34px;
    cursor: pointer;
    transition: transform .2s, background .2s;
    user-select: none;
  }

  .card.flipped, .card.matched {
    background: #10b981;
    transform: scale(1.1);
  }

  button {
    margin-top: 14px;
    padding: 8px 12px;
    border-radius: 8px;
    border: none;
    background: #334155;
    color: #fff;
    cursor: pointer;
  }
</style>

<h1>Memotest</h1>

<div class="game">
  {#each cards as card (card.id)}
    <div
      class="card {card.flipped || card.matched ? 'flipped' : ''}"
      on:click={() => flip(card)}
    >
      {#if card.flipped || card.matched}
        {card.symbol}
      {/if}
    </div>
  {/each}
</div>

<button on:click={resetGame}>Reiniciar</button>