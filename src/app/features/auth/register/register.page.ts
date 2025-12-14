import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { 
  IonContent, IonButton, IonInput, IonItem, IonLabel,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonSpinner, IonText, IonIcon
} from '@ionic/angular/standalone';
import { Router, RouterModule } from '@angular/router';
import { NavController, ToastController } from '@ionic/angular';
import { AuthenticationService } from '../../../core/auth/services/authentication.service';
import { addIcons } from 'ionicons';
import { personAddOutline, mailOutline, lockClosedOutline, personOutline } from 'ionicons/icons';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    IonContent, IonButton, IonInput, IonItem, IonLabel,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonSpinner, IonText, IonIcon
  ],
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss']
})
export class RegisterPage {
  private fb = inject(FormBuilder);
  private authService = inject(AuthenticationService);
  private navCtrl = inject(NavController);
  private toastCtrl = inject(ToastController);

  isLoading = signal(false);
  errorMessage = signal('');

  registerForm = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  }, {
    validators: this.passwordMatchValidator
  });

  constructor() {
    addIcons({ personAddOutline, mailOutline, lockClosedOutline, personOutline });
  }

  passwordMatchValidator(form: any) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (!password || !confirmPassword) {
      return null;
    }

    if (password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    
    return null;
  }

  get usernameControl() {
    return this.registerForm.controls.username;
  }

  get emailControl() {
    return this.registerForm.controls.email;
  }

  get passwordControl() {
    return this.registerForm.controls.password;
  }

  get confirmPasswordControl() {
    return this.registerForm.controls.confirmPassword;
  }

  async onSubmit() {
    if (this.registerForm.invalid) {
      this.errorMessage.set('Compila tutti i campi correttamente');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');
    
    try {
      const { confirmPassword, ...data } = this.registerForm.getRawValue();
      await this.authService.register(data);
      
      const toast = await this.toastCtrl.create({
        message: 'Registrazione completata con successo!',
        duration: 2000,
        position: 'top',
        color: 'success'
      });
      await toast.present();

      await this.navCtrl.navigateRoot('/tabs/home', { animationDirection: 'forward' });
    } catch (error: any) {
      this.errorMessage.set(error.message || 'Registrazione fallita. Riprova.');
      
      const toast = await this.toastCtrl.create({
        message: this.errorMessage(),
        duration: 3000,
        position: 'top',
        color: 'danger'
      });
      await toast.present();
    } finally {
      this.isLoading.set(false);
    }
  }
}
