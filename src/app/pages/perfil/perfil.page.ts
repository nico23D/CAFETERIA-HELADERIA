import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { updateProfile } from 'firebase/auth';

@Component({
  standalone: true,
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PerfilPage implements OnInit {

  nombre = '';
  email = '';
  editando = false;
  nuevoNombre = '';

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit() {
    const usuario = this.auth.getUsuario();
    console.log('Usuario actual Firebase Auth:', usuario);

    if (usuario) {
      usuario.reload().then(() => {
        this.nombre = usuario.displayName || 'Usuario';
        this.email = usuario.email || '';
      });
    }
  }

  editarPerfil() {
    this.editando = true;
    this.nuevoNombre = this.nombre;
  }

  async guardarCambios() {
    const usuario = this.auth.getUsuario();
    if (!usuario) return alert('No hay usuario logueado');

    try {
      if (this.nuevoNombre.trim() !== this.nombre) {
        await updateProfile(usuario, { displayName: this.nuevoNombre.trim() });
        this.nombre = this.nuevoNombre.trim();
      }

      alert('Nombre actualizado correctamente');
      this.editando = false;

    } catch (error: any) {
      console.error('Error actualizando nombre:', error);
      alert('Error al actualizar nombre: ' + error.message);
    }
  }

  cancelarEdicion() {
    this.editando = false;
  }

  async cerrarSesion() {
    try {
      await this.auth.logout();
      alert('Sesión cerrada correctamente');
      this.router.navigate(['/login']);
    } catch (error) {
      console.error('Error cerrando sesión:', error);
      alert('No se pudo cerrar sesión');
    }
  }
}
