import React from 'react';
import {
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Button,
  Typography,
} from '@mui/material';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      productos: [],
      recuperado: false,
      nuevoProducto: { codigo: '', descripcion: '', precio: '' },
    };
  }

  componentDidMount() {
    this.obtenerProductos();
  }

  obtenerProductos = () => {
    fetch('http://127.0.0.1:8000/api/productos/')
      .then((response) => response.json())
      .then((prod) => {
        this.setState({
          productos: prod,
          recuperado: true,
        });
      })
      .catch((error) => console.error('Error al obtener productos:', error));
  };

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      nuevoProducto: { ...this.state.nuevoProducto, [name]: value },
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const nuevo = {
      ...this.state.nuevoProducto,
      codigo: parseInt(this.state.nuevoProducto.codigo),
      precio: parseFloat(this.state.nuevoProducto.precio),
    };

    // POST real a Django
    fetch('http://127.0.0.1:8000/api/productos/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevo),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Error al agregar producto');
        return res.json();
      })
      .then((data) => {
        this.setState((prev) => ({
          productos: [...prev.productos, data],
          nuevoProducto: { codigo: '', descripcion: '', precio: '' },
        }));
      })
      .catch((error) => console.error(error));
  };

  render() {
    const { productos, recuperado, nuevoProducto } = this.state;

    if (!recuperado) return <div>Recuperando datos...</div>;

    return (
      <Container sx={{ marginTop: 4 }}>
        <Typography variant="h4" gutterBottom>
          Listado de Productos
        </Typography>

        <TableContainer component={Paper} sx={{ marginBottom: 4 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Código</TableCell>
                <TableCell>Descripción</TableCell>
                <TableCell>Precio</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {productos.map((prod) => (
                <TableRow key={prod.codigo}>
                  <TableCell>{prod.codigo}</TableCell>
                  <TableCell>{prod.descripcion}</TableCell>
                  <TableCell>{prod.precio}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Typography variant="h5" gutterBottom>
          Agregar Nuevo Producto
        </Typography>
        <form onSubmit={this.handleSubmit}>
          <TextField
            label="Código"
            name="codigo"
            value={nuevoProducto.codigo}
            onChange={this.handleChange}
            type="number"
            sx={{ marginRight: 2, marginBottom: 2 }}
          />
          <TextField
            label="Descripción"
            name="descripcion"
            value={nuevoProducto.descripcion}
            onChange={this.handleChange}
            sx={{ marginRight: 2, marginBottom: 2 }}
          />
          <TextField
            label="Precio"
            name="precio"
            value={nuevoProducto.precio}
            onChange={this.handleChange}
            type="number"
            sx={{ marginRight: 2, marginBottom: 2 }}
          />
          <Button variant="contained" color="primary" type="submit">
            Agregar
          </Button>
        </form>
      </Container>
    );
  }
}

export default App;
