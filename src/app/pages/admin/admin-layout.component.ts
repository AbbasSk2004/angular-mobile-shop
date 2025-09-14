import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  template: `
    <div class="admin-layout">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .admin-layout {
      min-height: 100vh;
      width: 100%;
    }
  `]
})
export class AdminLayoutComponent {} 