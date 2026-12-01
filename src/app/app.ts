import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  titulo = 'Inventario de productos';

  // Funcion del boton
  mostrarAyuda() {
    alert('Entra a Productos para agregar, buscar, editar y eliminar productos');
  }
}