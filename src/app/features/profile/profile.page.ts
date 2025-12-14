import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonList, IonItem, IonLabel, IonIcon, IonAvatar
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, personOutline, calendarOutline } from 'ionicons/icons';
import { AuthenticationService } from 'src/app/core/auth/services/authentication.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonList, IonItem, IonLabel, IonIcon, IonAvatar
  ],
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss']
})
export class ProfilePage {
  private authService = inject(AuthenticationService);
  
  currentUser = this.authService.currentUser;

  constructor() {
    addIcons({ mailOutline, personOutline, calendarOutline });
  }

  getInitials(): string {
    const user = this.currentUser();
    if (!user) return '?';
    
    return user.username.substring(0, 2).toUpperCase();
  }
}
