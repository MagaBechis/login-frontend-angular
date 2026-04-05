import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit{
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private router = inject(Router);

  isLoading = false;
  errorMessage: string | null = null;

  loginForm: FormGroup = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', Validators.required],
    rememberMe: [false]
  });
  ngOnInit() {
    // UX: Si el usuario pidió ser recordado antes, cargamos su nombre
    const savedUser = localStorage.getItem('rememberedUsername');
    if (savedUser) {
      this.loginForm.patchValue({ 
        username: savedUser,
        rememberMe: true 
      });
    }
  }
  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.errorMessage = null;

      const { username, password, rememberMe } = this.loginForm.value;

      this.http.post('http://localhost:8000/api/login/', { username, password }).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          if (rememberMe){
            localStorage.setItem('rememberedUsername',username);
          } else{
            localStorage.removeItem('rememberedUsername');
          }
        
          console.log('Login exitoso!', response);
          this.router.navigate(['/home']);
        },
        error: (error) => {
          this.isLoading = false;

          if (error.status === 401){
            this.errorMessage = 'Usuario o contraseña incorrectos.';
          } else {
            this.errorMessage = 'Hubo un problema de conexión con el servidor.'
          }
          console.error('Login failed', error);
          // Handle error
        }
      });
    }
  }
  onForgotPassword() {
    Swal.fire({
      title: 'Recuperar Contraseña',
      text: 'Ingresa tu correo electrónico registrado:',
      input: 'email',
      inputPlaceholder: 'ejemplo@correo.com',
      showCancelButton: true,
      confirmButtonText: 'Enviar Código',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#3498db',
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        this.isLoading = true;
        this.http.post('http://localhost:8000/api/request-otp/', { email: result.value }).subscribe({
          next: () => {
            this.isLoading = false;
            Swal.fire('¡Código Enviado!', 'Revisa la terminal de Django para ver tu código.', 'success');
          },
          error: (err) => {
            this.isLoading = false;
            Swal.fire('Error', err.error?.error || 'No se pudo procesar la solicitud.', 'error');
          }
    });
  }
});
}
}
