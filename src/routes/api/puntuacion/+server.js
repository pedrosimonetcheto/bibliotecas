//import db from '$lib/db.js'; //importamos nuestra configuracion de base de datos

//operaciones segun el tipo de consulta SQL:
// SELECT sin parametros=> all()
// SELECT con parametros=> get(parametros)
// INSERT, UPDATE, DELETE =>run()

//GET PARA LISTAR
export async function GET() {
	const puntuaciones = [{nombre:"pedro",puntos:5666},{nombre:"tico",puntos:54}]; //usamos stmt.all() para un SELECT sin parametros
	return new Response(JSON.stringify(puntuaciones), {
		headers: { 'Content-Type': 'application/json' }
	});
}
