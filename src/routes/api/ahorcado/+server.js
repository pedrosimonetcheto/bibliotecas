export function load() {
  const palabras = ["democracia", "estado", "gobierno", "constitucion", "voto"];
  const palabra = palabras[Math.floor(Math.random() * palabras.length)];
  return { palabra };
}