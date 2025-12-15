import { Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';

/* ------------------ PAGINA 1: TABLA ------------------ */
function Tabla({ productos }) {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>Productos</h2>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>N</th>
            <th>Nombre</th>
            <th>Costo</th>
            <th>Imagen</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p, index) => (
            <tr
              key={p.id}
              style={{ cursor: 'pointer' }}
              onClick={() => navigate(`/editar/${p.id}`)}
            >
              <td>{index + 1}</td>
              <td>{p.nombre}</td>
              <td>${p.costo}</td>
              <td>
                <img src={p.imagen} width="60" alt={p.nombre} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------ PAGINA 2: EDITAR PRODUCTO ------------------ */
function Editar({ productos, setProductos }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const producto = productos.find((p) => p.id === Number(id));

  const [costo, setCosto] = useState(producto.costo);
  const [inventario, setInventario] = useState(producto.inventario);
  const [date, setDate] = useState(producto.date);
  const [size, setSize] = useState(producto.size);

  const handleSave = () => {
    setProductos(
      productos.map((p) =>
        p.id === producto.id
          ? {
              ...p,
              costo: Number(costo),
              inventario: Number(inventario),
              date,
              size,
            }
          : p
      )
    );

    navigate('/');
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Editar Producto</h2>

      <img src={producto.imagen} width="200" alt={producto.nombre} />
      <p>
        <strong>Nombre:</strong> {producto.nombre}
      </p>

      <div>
        <label>Costo:</label>
        <br />
        <input
          type="number"
          value={costo}
          onChange={(e) => setCosto(e.target.value)}
        />
      </div>

      <div>
        <label>Inventario:</label>
        <br />
        <input
          type="number"
          value={inventario}
          onChange={(e) => setInventario(e.target.value)}
        />
      </div>

      <div>
        <label>Fecha:</label>
        <br />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div>
        <label>Tamaño:</label>
        <br />
        <input
          type="text"
          value={size}
          onChange={(e) => setSize(e.target.value)}
        />
      </div>

      <br />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}

/* ------------------ APP PRINCIPAL ------------------ */
export default function App() {
  const [productos, setProductos] = useState([
    {
      id: 1,
      nombre: 'Laptop',
      costo: 1200,
      imagen: 'https://via.placeholder.com/150',
      inventario: 10,
      date: '2025-01-01',
      size: 'M',
    },
    {
      id: 2,
      nombre: 'Mouse',
      costo: 25,
      imagen: 'https://www.shutterstock.com/es/search/computer-mouse-image',
      inventario: 50,
      date: '2025-01-05',
      size: 'S',
    },
  ]);

  return (
    <Routes>
      <Route path="/" element={<Tabla productos={productos} />} />
      <Route
        path="/editar/:id"
        element={<Editar productos={productos} setProductos={setProductos} />}
      />
    </Routes>
  );
}
