import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonRefresher, IonRefresherContent
} from '@ionic/angular/standalone';
import { AuthenticationService } from 'src/app/core/auth/services/authentication.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonRefresher, IonRefresherContent
  ],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {
  private authService = inject(AuthenticationService);
  
  currentUser = this.authService.currentUser;
  welcomeMessage = computed(() => {
    const user = this.currentUser();
    return user ? `Benvenuto, ${user.username}!` : 'Benvenuto!';
  });

  handleRefresh(event: any) {
    setTimeout(() => {
      console.log('Refresh completato');
      event.target.complete();
    }, 2000);
  }
}
