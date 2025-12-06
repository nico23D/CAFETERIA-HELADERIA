import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LoginPage {

  email = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  async login() {
    try {
      // Llamamos al método login del AuthService
      const userCredential = await this.auth.login(this.email, this.password);

      // Obtenemos el displayName del usuario
      const nombre = userCredential.user.displayName || 'Usuario';
      console.log('Usuario logueado:', nombre);

      alert(`Bienvenido ${nombre}`);
      this.router.navigate(['/tabs/home']); // redirige a la página principal

    } catch (error) {
      console.error('Error login:', error);
      alert('Credenciales incorrectas');
    }
  }

  irRegistro() {
    this.router.navigate(['/registro']);
  }
}
