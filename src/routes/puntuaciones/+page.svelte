<script>
    import { onMount } from "svelte";
    let puntuaciones =[];
    
    async function obtenerPuntuaciones() {
		//si no indicamos un method el dedault es GET
		const res = await fetch('/api/puntuacion');
		puntuaciones = await res.json();
	}

    onMount(()=>{
        obtenerPuntuaciones();
    });
</script>

<ul>
{#each puntuaciones as puntuacion}
    <li>{puntuacion.nombre}:{puntuacion.puntos}</li>
{/each}
</ul>