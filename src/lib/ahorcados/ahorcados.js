// src/lib/ahorcado.js
export class Ahorcado {
  constructor(categorias, categoriaSeleccionada = "quimica") {
    this.categorias = categorias;
    this.categoriaSeleccionada = categoriaSeleccionada;
    this.iniciarJuego();
  }

  iniciarJuego() {
console.log("iniciar juego 1")
    const palabras = this.categorias[this.categoriaSeleccionada];
    this.palabra = palabras[Math.floor(Math.random() * palabras.length)].toLowerCase();
    this.letrasAdivinadas = [];
    this.letrasIncorrectas = [];
    this.vidas = 6;
    this.mensaje = "";
    this.abecedario = "abcdefghijklmnopqrstuvwxyz".split("");
    this.botones = this.abecedario.map(l => ({ letra: l, deshabilitado: false }));
    this.displayPalabra = this.palabra.split("").map(l => (l === " " ? " " : "_"));
console.log("iniciar juego 2")
}

  verificarLetra(letra) {
    if (this.letrasAdivinadas.includes(letra) || this.letrasIncorrectas.includes(letra)) return;

    if (this.palabra.includes(letra)) {
      this.letrasAdivinadas.push(letra);
      this.palabra.split("").forEach((l, idx) => {
        if (l === letra) this.displayPalabra[idx] = letra.toUpperCase();
      });
    } else {
      this.letrasIncorrectas.push(letra);
      this.vidas--;
    }

    this.verificarJuego();
  }

  verificarJuego() {
    if (!this.displayPalabra.includes("_")) {
      this.mensaje = "🎉 ¡Ganaste!";
      this.deshabilitarBotones();
    } else if (this.vidas === 0) {
      this.mensaje = `💀 ¡Perdiste! La palabra era: ${this.palabra.toUpperCase()}`;
      this.deshabilitarBotones();
    }
  }

  deshabilitarBotones() {
    this.botones = this.botones.map(b => ({ ...b, deshabilitado: true }));
  }

  cambiarCategoria(categoria) {
    this.categoriaSeleccionada = categoria;
    this.iniciarJuego();
  }
}
