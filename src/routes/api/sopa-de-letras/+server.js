// src/routes/api/sopa de letras/+server.js
import { json } from "@sveltejs/kit";

const categorias = {
  Próceres: [
    "SAN MARTÍN",
    "BELGRANO",
    "SARMIENTO",
    "MORENO",
    "CASTELLI",
    "SAAVEDRA",
    "RIVADAVIA",
    "GÜEMES",
    "ARTIGAS",
  ],
  Deportistas: [
    "MESSI",
    "MARADONA",
    "DI MARIA",
    "TEVEZ",
    "AGÜERO",
    "FILLOL",
    "BATISTUTA",
    "VILAS",
    "DEL POTRO",
    "SABATINI",
    "GINOBILI",
    "SCOLA",
    "CAMPAZZO",
  ],
  Políticos: [
    "PERÓN",
    "EVITA",
    "AVELLANEDA",
    "YRIGOYEN",
    "ROSAS",
    "ALBERDI",
    "MITRE",
    "ALFONSÍN",
    "MENEM",
  ],
};

export function GET() {
  console.log("GET categorias");
  return json({ categorias });
}
