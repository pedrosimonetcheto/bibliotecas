<script>
  let username = "";
  let password = "";
  let mensaje = "";

  async function login() {
    const res = await fetch("http://localhost/tu-proyecto-backend/login.php", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    mensaje = data.msg;

    if (data.ok) {
      window.location.href = "/"; // redirige a tu juego
    }
  }
</script>

<div class="container">
  <div class="card">
    <h2>Ingresar</h2>

    <input placeholder="Usuario" bind:value={username}>
    <input placeholder="Contraseña" type="password" bind:value={password}>

    <button on:click={login}>Entrar</button>

    <p class="msg">{mensaje}</p>

    <a href="/registro" class="link">¿No tienes cuenta? Registrate</a>
  </div>
</div>

<style>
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

