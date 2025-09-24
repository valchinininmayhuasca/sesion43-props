import "./App.css";
import { Frutas } from "./componentes/Frutas";
import { ListaAnimales } from "./componentes/ListaAnimales";
import { DiaSemana } from "./componentes/DiasSemana";

function App() {
  const animales = [
    {
      nombre: "Perro",
      imagen: "https://www.purina.es/sites/default/files/styles/ttt_image_510/public/2024-02/sitesdefaultfilesstylessquare_medium_440x440public2022-09Chihuahua20smooth20coat.jpg?itok=DhL3hLh6",
    },
    {
      nombre: "Gato",
      imagen: "https://unamglobal.unam.mx/wp-content/uploads/2025/08/GATO_UNAM-1024x768.jpg",
    },
    {
      nombre: "Mono",
      imagen: "https://monkeyworlds.com/wp-content/uploads/human-monkey.webp",
    },
  ];

  const frutas = ["Manzana", "Pera", "Plátano"];

  const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

  return (
    <>
      <h1>Lista de Animales</h1>
      {animales.map(function (animal) {
        return <ListaAnimales imagen={animal.imagen} nombre={animal.nombre} />;
      })}

      <h2>Lista de Frutas</h2>
      <ul>
        {frutas.map(function (fruta) {
          return <Frutas nombre={fruta} />;
        })}
      </ul>

      <h1>Lista de Días de la Semana</h1>
      <ul>
        {dias.map(function (dia) {
          return <DiaSemana nombre={dia} />;
        })}
      </ul>
    </>
  );
}

export default App;

