import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonButton, IonIcon,
  IonToggle, AlertController
} from '@ionic/angular/standalone';
import { NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { logOutOutline, notificationsOutline, moonOutline, helpCircleOutline } from 'ionicons/icons';
import { AuthenticationService } from 'src/app/core/auth/services/authentication.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonLabel, IonButton, IonIcon, IonToggle
  ],
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss']
})
export class SettingsPage {
  private authService = inject(AuthenticationService);
  private navCtrl = inject(NavController);
  private alertCtrl = inject(AlertController);

  notificationsEnabled = true;
  darkModeEnabled = false;

  constructor() {
    addIcons({ logOutOutline, notificationsOutline, moonOutline, helpCircleOutline });
  }

  async confirmLogout() {
    const alert = await this.alertCtrl.create({
      header: 'Conferma Logout',
      message: 'Sei sicuro di voler uscire?',
      buttons: [
        {
          text: 'Annulla',
          role: 'cancel'
        },
        {
          text: 'Esci',
          role: 'confirm',
          handler: () => this.logout()
        }
      ]
    });

    await alert.present();
  }

  async logout() {
    await this.authService.logout();
    await this.navCtrl.navigateRoot('/auth/login', { 
      animationDirection: 'back' 
    });
  }

  onNotificationsToggle(event: any) {
    this.notificationsEnabled = event.detail.checked;
    console.log('Notifications:', this.notificationsEnabled);
  }

  onDarkModeToggle(event: any) {
    this.darkModeEnabled = event.detail.checked;
    document.body.classList.toggle('dark', this.darkModeEnabled);
    console.log('Dark mode:', this.darkModeEnabled);
  }
}
