import './App.css'

function App() {
  const nombre = "Fernando";
  const carrera = "Ingenieria en Sistemas Computacionales";
  const edad = 21;
  const ciudad = "Aguascalientes";
  const semestre = "6ºA";

  const mensaje = edad >= 18 ? "Eres mayor de edad" : "Eres menor de edad";

  return (
    <div class='Container1'>
      <h1 class="Name">Hecho por Fernando Davalos Gutierrez</h1>
      <div class="Container_Tarjeta">
        <img src="../public/Images/Yo_mero.jpg" alt="Mi foto"/>
        <p>
          <strong>Nombre::</strong> {nombre}
        </p>
        <p>
          <strong>Carrera: </strong> {carrera}
        </p>
        <p>
          <strong>Semestre: </strong>  {semestre}
        </p>
        <p>
          <strong>Edad: </strong> {edad}
        </p>
        <p>
          <strong>Ciudad: </strong> {ciudad}
        </p>
        <p>
          <strong>{mensaje}</strong>
        </p>
      </div>
    </div>
  );
}

export default App
