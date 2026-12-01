import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
}

@Component({
  selector: 'app-productos',
  imports: [FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  
  productos: Producto[] = [
    { id: 1, nombre: 'Mouse', categoria: 'Perifericos', precio: 15, stock: 8 },
    { id: 2, nombre: 'Teclado', categoria: 'Perifericos', precio: 28, stock: 3 },
    { id: 3, nombre: 'Laptop Lenovo', categoria: 'Computadoras', precio: 650, stock: 5 },
    { id: 4, nombre: 'Laptop HP', categoria: 'Computadoras', precio: 720, stock: 2 },
    { id: 5, nombre: 'Monitor', categoria: 'Perifericos', precio: 140, stock: 0 },
    { id: 6, nombre: 'Mochila', categoria: 'Accesorios', precio: 35, stock: 12 },
    { id: 7, nombre: 'Cable HDMI', categoria: 'Accesorios', precio: 8, stock: 30 },
    { id: 8, nombre: 'Disco duro', categoria: 'Accesorios', precio: 60, stock: 4 },
    { id: 9, nombre: 'PC de escritorio', categoria: 'Computadoras', precio: 540, stock: 6 },
    { id: 10, nombre: 'Audifonos', categoria: 'Perifericos', precio: 22, stock: 0 },
    { id: 11, nombre: 'Webcam', categoria: 'Perifericos', precio: 30, stock: 9 },
    { id: 12, nombre: 'Memoria USB', categoria: 'Accesorios', precio: 12, stock: 25 },
    { id: 13, nombre: 'Impresora', categoria: 'Perifericos', precio: 110, stock: 1 },
    { id: 14, nombre: 'Mini PC', categoria: 'Computadoras', precio: 300, stock: 7 },
    { id: 15, nombre: 'Base para laptop', categoria: 'Accesorios', precio: 18, stock: 3 },
  ];

  
  productosMostrados: Producto[] = this.productos;

  
  nombre = '';
  categoria = '';
  precio = 0;
  stock = 0;
  idEditar = 0; 

  
  idBuscar = 0;
  textoBusqueda = '';

  
  filtro = '';

  
  total = 0;
  unidades = 0;
  valorInventario = 0;
  precioMaximo = 0;
  stockBajo = 0;

  constructor() {
    this.calcular();
  }


  validar(): boolean {
    if (this.nombre.trim() == '') {
      alert('El nombre no puede estar vacio');
      return false;
    }
    if (this.categoria == '') {
      alert('Elige una categoria');
      return false;
    }
    if (this.precio <= 0) {
      alert('El precio tiene que ser mayor que 0');
      return false;
    }
    if (this.stock < 0 || this.stock % 1 != 0) {
      alert('El stock tiene que ser un numero entero mayor o igual que 0');
      return false;
    }
    return true;
  }

  
  agregarProducto() {
    if (this.validar() == false) {
      return;
    }

    
    let mayor = 0;
    for (let i = 0; i < this.productos.length; i++) {
      if (this.productos[i].id > mayor) {
        mayor = this.productos[i].id;
      }
    }

    let nuevo: Producto = {
      id: mayor + 1,
      nombre: this.nombre,
      categoria: this.categoria,
      precio: this.precio,
      stock: this.stock,
    };
    this.productos.push(nuevo);

    this.limpiarFormulario();
    this.filtrar();
    this.calcular();
    alert('Producto agregado');
  }

  
  buscarProducto() {
    let encontrado = this.productos.find((p) => p.id == this.idBuscar);
    if (encontrado) {
      this.textoBusqueda =
        'Encontrado: ' + encontrado.nombre + ' - ' + encontrado.categoria +
        ' - $' + encontrado.precio + ' - stock ' + encontrado.stock;
    } else {
      this.textoBusqueda = 'No existe un producto con ese id';
    }
  }


  editarProducto(id: number) {
    let p = this.productos.find((x) => x.id == id);
    if (p) {
      this.idEditar = p.id;
      this.nombre = p.nombre;
      this.categoria = p.categoria;
      this.precio = p.precio;
      this.stock = p.stock;
    }
  }

  
  guardarCambios() {
    if (this.validar() == false) {
      return;
    }
    for (let i = 0; i < this.productos.length; i++) {
      if (this.productos[i].id == this.idEditar) {
        this.productos[i].nombre = this.nombre;
        this.productos[i].categoria = this.categoria;
        this.productos[i].precio = this.precio;
        this.productos[i].stock = this.stock;
      }
    }
    this.limpiarFormulario();
    this.filtrar();
    this.calcular();
    alert('Producto modificado');
  }

  
  eliminarProducto(id: number) {
    let seguro = confirm('Seguro que quieres eliminar este producto?');
    if (seguro == false) {
      return;
    }
    for (let i = 0; i < this.productos.length; i++) {
      if (this.productos[i].id == id) {
        this.productos.splice(i, 1); // borra 1 elemento en la posicion i
        break;
      }
    }
    this.filtrar();
    this.calcular();
  }

  limpiarFormulario() {
    this.nombre = '';
    this.categoria = '';
    this.precio = 0;
    this.stock = 0;
    this.idEditar = 0;
  }

  
  filtrar() {
    let texto = this.filtro.toLowerCase();
    this.productosMostrados = this.productos.filter(
      (p) => p.nombre.toLowerCase().includes(texto) || p.categoria.toLowerCase().includes(texto)
    );
  }

  
  calcular() {
    this.total = this.productos.length;
    this.unidades = 0;
    this.valorInventario = 0;
    this.precioMaximo = 0;
    this.stockBajo = 0;

    for (let i = 0; i < this.productos.length; i++) {
      let p = this.productos[i];
      this.unidades = this.unidades + p.stock;
      this.valorInventario = this.valorInventario + p.precio * p.stock;
      if (p.precio > this.precioMaximo) {
        this.precioMaximo = p.precio;
      }
      if (p.stock > 0 && p.stock < 5) {
        this.stockBajo = this.stockBajo + 1;
      }
    }
  }
}
