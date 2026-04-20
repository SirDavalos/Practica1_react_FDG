import './App.css'
import Tarjeta from './Tarjeta';

function App() {

  //Arreglo de objetos
  const personas = [
    {
      nombre: "Ana",
      carrera: "Ingenieria en Computacion Inteligente",
      Semestre: "5ºA",
      Edad: 20,
      Ciudad: "Guadalajara",
      imagen: "https://randomuser.me/api/portraits/women/43.jpg"
    },
    {
      nombre: "Fernando",
      carrera: "Ingenieria en Sistemas Computacionales",
      Semestre: "6ºA",
      Edad: 21,
      Ciudad: "Aguascalientes",
      imagen: "../public/Images/Yo_mero.jpg"
    },
    {
      nombre: "Jose",
      carrera: "Arquitectura",
      Semestre: "2ºA",
      Edad: 17,
      Ciudad: "Zacatecas",
      imagen: "https://randomuser.me/api/portraits/men/22.jpg"
    }
  ];

  return (
      <div className="contenedor">
        <h1>Hecho por Fernando Davalos Gutierrez</h1>
        <div className="contenedor2">
          {
            personas.map((persona, index) => (
              <Tarjeta 
                key={index}
                nombre={persona.nombre}
                carrera={persona.carrera}
                semestre={persona.Semestre}
                edad={persona.Edad}
                ciudad={persona.Ciudad}
                imagen={persona.imagen}/>
            ))
          }
        </div>
      </div>
  );
}

export default App;
