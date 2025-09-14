import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule, NgbModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isMenuCollapsed = true;
  hideHomeLink = false;
  hideSearchBar = false;
  isHomePage = false;
  isLoggedIn = false;
  
  constructor(private router: Router, private authService: AuthService) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      const currentRoute = event.url;
      this.hideHomeLink = currentRoute.includes('/login');
      this.hideSearchBar = currentRoute.includes('/login') || currentRoute.includes('/admin');
      this.isHomePage = currentRoute === '/' || currentRoute === '/home';
      this.isLoggedIn = this.authService.isAdmin();
    });
  }

  scrollToFooter(event: Event) {
    event.preventDefault();
    const footerElement = document.getElementById('footer');
    if (footerElement) {
      footerElement.scrollIntoView({ behavior: 'smooth' });
    }
  }

  toggleMenu() {
    this.isMenuCollapsed = !this.isMenuCollapsed;
  }
} 