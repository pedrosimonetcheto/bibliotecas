<script>
  let username = "";
  let password = "";
  let mensaje = "";

  async function registrar() {
    const res = await fetch("http://localhost/tu-proyecto-backend/registro.php", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    mensaje = data.msg;

    if (data.ok) {
      setTimeout(() => { window.location.href = "/"; }, 1000);
    }
  }
</script>

<div class="container">
  <div class="card">
    <h2>Registrarse</h2>

    <input placeholder="Nuevo usuario" bind:value={username}>
    <input placeholder="Nueva contraseña" type="password" bind:value={password}>

    <button on:click={registrar}>Crear cuenta</button>

    <p class="msg">{mensaje}</p>

    <a href="/ingresar" class="link">Ya tengo una cuenta</a>
  </div>
</div>

<style>
  /* los mismos estilos del login */
  .container {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(120deg, #002f5e, #003e89, #0050c9);
  }

  .card {
    width: 330px;
    padding: 30px;
    border-radius: 15px;
    text-align: center;
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.2);
    background: rgba(255,255,255,0.1);
    color: white;
  }

  input {
    width: 100%;
    margin: 10px 0;
    padding: 12px;
    border-radius: 8px;
    border: none;
    outline: none;
  }

  button {
    width: 100%;
    padding: 12px;
    margin-top: 12px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    background: white;
    color: #003e89;
    font-weight: bold;
  }

  .msg { margin-top: 10px; }
  .link { margin-top: 15px; display: block; color: #fff; text-decoration: underline; }
</style>
