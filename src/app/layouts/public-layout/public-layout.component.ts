import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IonContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterModule, IonContent],
  template: `
    <ion-content class="public-content">
      <router-outlet />
    </ion-content>
  `,
  styles: [`
    .public-content {
      --background: var(--ion-color-light);
    }
  `]
})
export class PublicLayoutComponent {}
