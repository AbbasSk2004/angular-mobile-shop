import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  isAdmin: boolean;
}

export interface AdminCredentials {
  username: string;
  password: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  isUsername?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api';
  private userSubject = new BehaviorSubject<User | null>(null);
  private adminCredentials: AdminCredentials = {
    username: 'admin',
    password: 'admin'
  };
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {
    // Check for stored user data on initialization
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.userSubject.next(JSON.parse(storedUser));
    }

    // Initialize admin credentials from storage or set default
    const storedAdminCreds = localStorage.getItem('adminCredentials');
    if (storedAdminCreds) {
      this.adminCredentials = JSON.parse(storedAdminCreds);
    } else {
      localStorage.setItem('adminCredentials', JSON.stringify(this.adminCredentials));
    }
  }

  login(credentials: LoginCredentials): Observable<any> {
    // Check if these are admin credentials
    if (credentials.isUsername && credentials.email.split('@')[0] === this.adminCredentials.username && 
        credentials.password === this.adminCredentials.password) {
      const adminUser = {
        id: 'admin',
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@admin.com',
        isAdmin: true
      };
      localStorage.setItem('user', JSON.stringify(adminUser));
      this.userSubject.next(adminUser);
      return of({ user: adminUser });
    }

    // If not admin credentials, return error
    return of({ error: 'Invalid credentials' });
  }

  logout(): void {
    localStorage.removeItem('user');
    this.userSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user');
  }

  isAdmin(): boolean {
    const user = this.userSubject.value;
    return user?.isAdmin || false;
  }

  changeAdminPassword(newPassword: string): boolean {
    try {
      this.adminCredentials.password = newPassword;
      localStorage.setItem('adminCredentials', JSON.stringify(this.adminCredentials));
      return true;
    } catch (error) {
      console.error('Error changing admin password:', error);
      return false;
    }
  }
} 