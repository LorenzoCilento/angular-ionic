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
import { logInOutline, personOutline, lockClosedOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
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
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage {
  private fb = inject(FormBuilder);
  private authService = inject(AuthenticationService);
  private navCtrl = inject(NavController);
  private toastCtrl = inject(ToastController);

  isLoading = signal(false);
  errorMessage = signal('');

  loginForm = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor() {
    addIcons({ logInOutline, personOutline, lockClosedOutline });
  }

  get usernameControl() {
    return this.loginForm.controls.username;
  }

  get passwordControl() {
    return this.loginForm.controls.password;
  }

  async onSubmit() {
    if (this.loginForm.invalid) {
      this.errorMessage.set('Compila tutti i campi correttamente');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');
    
    try {
      const credentials = this.loginForm.getRawValue();
      await this.authService.login(credentials);
      
      const toast = await this.toastCtrl.create({
        message: 'Login effettuato con successo!',
        duration: 2000,
        position: 'top',
        color: 'success'
      });
      await toast.present();

      await this.navCtrl.navigateRoot('/tabs/home', { animationDirection: 'forward' });
    } catch (error: any) {
      this.errorMessage.set(error.message || 'Login fallito. Riprova.');
      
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
