import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { updateProfile } from 'firebase/auth';

@Component({
  standalone: true,
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],

  imports: [IonicModule, CommonModule, FormsModule]
})
export class RegistroPage {

  nombre = '';
  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  async registrar() {
    try {
      // 1️⃣ Crear usuario con email y password
      const userCredential = await this.auth.registrar(this.email, this.password);

      // 2️⃣ Actualizar displayName con el nombre ingresado
      if (userCredential.user) {
        await updateProfile(userCredential.user, { displayName: this.nombre });
      }

      alert('Registrado correctamente');
      this.router.navigate(['/login']);

    } catch (error) {
      console.error('Error al registrar:', error);
      alert('Error al registrar: ' + (error as any).message);
    }
  }

  irLogin() {
    this.router.navigate(['/login']);
  }
}
