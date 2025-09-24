export function ListaAnimales({ nombre, imagen }) {
  return (
    <div>
      <h3>{nombre}</h3>
      <img src={imagen} alt={nombre} />
    </div>
  );
}

