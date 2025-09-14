import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { NavbarComponent } from './common/layout/navbar/navbar.component';
import { FooterComponent } from './common/layout/footer/footer.component';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, CommonModule],
  template: `
    <div class="app-container">
      <app-navbar *ngIf="!isAdminRoute"></app-navbar>
      <main [class.admin-main]="isAdminRoute">
        <router-outlet></router-outlet>
      </main>
      <app-footer *ngIf="!isAdminRoute"></app-footer>
    </div>
  `,
  styleUrl: './app.scss'
})
export class AppComponent {
  isAdminRoute: boolean = false;

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.isAdminRoute = this.router.url.startsWith('/admin');
    });
  }
} 