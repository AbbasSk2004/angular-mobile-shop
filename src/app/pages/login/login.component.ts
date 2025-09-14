import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email: string = ''; 
  password: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const credentials = {
      email: `${this.email}@placeholder.com`, 
      password: this.password,
      isUsername: true
    };

    this.authService.login(credentials)
      .subscribe({
        next: (response) => {
          if (response.error) {
            this.errorMessage = 'Invalid admin credentials';
            this.isLoading = false;
            return;
          }
          
          console.log('Admin login successful');
          this.router.navigate(['/admin']);
        },
        error: (error) => {
          console.error('Login error:', error);
          this.errorMessage = error.error?.message || 'Failed to login';
          this.isLoading = false;
        }
      });
  }
} 