// src/routes/api/ahorcado/+server.js
import { json } from "@sveltejs/kit";

// Categorías disponibles
const categorias = {
  politica: ["democracia", "estado", "gobierno", "constitucion"],
  quimica: ["carbono", "hidrogeno", "hidrato", "hidrocarburo", "potasio"],
  historia: ["Jose de San Martin","Diego Armando Maradona","Hipolito Yrigoyen","Bartolome Mitre"],
};

// src/routes/api/ahorcado/+server.js
import { json } from '@sveltejs/kit';

export function GET() {
  const categorias = {
    politica: ["democracia", "estado", "gobierno", "constitucion"],
    quimica: ["carbono", "hidrogeno", "oxigeno", "nitrógeno"],
     historia: ["Jose de San Martin","Diego Armando Maradona","Hipolito Yrigoyen","Bartolome Mitre"],
  };

  return json({ categorias });
}
