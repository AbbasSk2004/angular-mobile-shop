import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterLink, Router } from '@angular/router';
declare var bootstrap: any;

interface Item {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  createdAt: string;
  updatedAt?: string;
}

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModule,RouterLink],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit, OnDestroy {
  items: Item[] = [];
  newItem: Item = this.getEmptyItem();
  editingItem: Item | null = null;
  viewingItem: Item | null = null;
  errorMessage: string = '';
  successMessage: string = '';
  selectedFile: File | null = null;
  editSelectedFile: File | null = null;
  imagePreview: string | null = null;
  isLoading: boolean = false;
  currentYear: number = new Date().getFullYear();

  // Password change properties
  isPasswordSectionVisible: boolean = false;
  newPassword: string = '';
  confirmPassword: string = '';
  passwordError: string = '';
  passwordSuccess: string = '';

  @ViewChild('imageFileInput') imageFileInput!: ElementRef;

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private router: Router
  ) {
    // Check if user is admin
    if (!this.authService.isAdmin()) {
      this.router.navigate(['/']);
    }
  }

  ngOnInit() {
    this.loadItems();
  }

  ngOnDestroy() {
    // Clean up any subscriptions or resources
    this.items = [];
    this.editingItem = null;
    this.viewingItem = null;
  }

  private getEmptyItem(): Item {
    return {
      id: '',
      name: '',
      description: '',
      price: 0,
      imageUrl: '',
      createdAt: new Date().toISOString()
    };
  }

  private getHeaders() {
    const user = localStorage.getItem('user');
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        this.errorMessage = 'File size must be less than 5MB';
        return;
      }
      if (!file.type.startsWith('image/')) {
        this.errorMessage = 'Only image files are allowed';
        return;
      }
      this.selectedFile = file;
      // Create a preview URL
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onEditFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        this.errorMessage = 'File size must be less than 5MB';
        return;
      }
      if (!file.type.startsWith('image/')) {
        this.errorMessage = 'Only image files are allowed';
        return;
      }
      this.editSelectedFile = file;
      // Update preview
      if (this.editingItem) {
        const reader = new FileReader();
        reader.onload = () => {
          if (this.editingItem) {
            this.editingItem.imageUrl = reader.result as string;
          }
        };
        reader.readAsDataURL(file);
      }
    }
  }

  private async uploadImage(file: File): Promise<string> {
    if (!file) {
      throw new Error('No file selected');
    }

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await this.http.post<{imageUrl: string}>(
        'http://localhost:3000/api/upload', 
        formData
      ).toPromise();
      
      if (!response) {
        throw new Error('No response from server');
      }
      return response.imageUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      if (error instanceof HttpErrorResponse) {
        throw new Error(error.error.message || 'Failed to upload image');
      }
      throw new Error('Failed to upload image');
    }
  }

  async addItem() {
    if (!this.newItem.name || !this.newItem.description || this.newItem.price <= 0) {
      this.errorMessage = 'Please fill in all fields correctly';
      return;
    }

    this.isLoading = true;
    try {
      if (this.selectedFile) {
        this.newItem.imageUrl = await this.uploadImage(this.selectedFile);
      }

      const response = await this.http.post<{message: string, item: Item}>(
        'http://localhost:3000/api/items', 
        this.newItem, 
        this.getHeaders()
      ).toPromise();

      if (response) {
        this.items = [...this.items, response.item];
        this.successMessage = 'Item added successfully';
        this.newItem = this.getEmptyItem();
        this.selectedFile = null;
        this.imagePreview = null;
        
        // Reset the file input element
        if (this.imageFileInput) {
          this.imageFileInput.nativeElement.value = '';
        }
        
        setTimeout(() => this.successMessage = '', 3000);
      }
    } catch (error) {
      console.error('Error in addItem:', error);
      this.errorMessage = error instanceof Error ? error.message : 'Failed to add item';
      setTimeout(() => this.errorMessage = '', 3000);
    } finally {
      this.isLoading = false;
    }
  }

  startEdit(item: Item) {
    if (!item) return;
    this.editingItem = { ...item };
    this.editSelectedFile = null;
  }

  closeEdit() {
    this.editingItem = null;
    this.editSelectedFile = null;
  }

  async updateItem() {
    if (!this.editingItem) return;

    console.log('Updating item with data:', this.editingItem);
    this.isLoading = true;
    try {
      if (this.editSelectedFile) {
        this.editingItem.imageUrl = await this.uploadImage(this.editSelectedFile);
      }

      const response = await this.http.put<{message: string, item: Item}>(
        `http://localhost:3000/api/items/${this.editingItem.id}`,
        this.editingItem,
        this.getHeaders()
      ).toPromise();

      console.log('Server response:', response);

      if (response) {
        const index = this.items.findIndex(i => i.id === this.editingItem!.id);
        if (index !== -1) {
          this.items = [
            ...this.items.slice(0, index),
            response.item,
            ...this.items.slice(index + 1)
          ];
          console.log('Updated items array:', this.items);
        }
        this.successMessage = 'Item updated successfully';
        this.closeEdit();
        setTimeout(() => this.successMessage = '', 3000);
      }
    } catch (error) {
      console.error('Error in updateItem:', error);
      this.errorMessage = error instanceof Error ? error.message : 'Failed to update item';
      setTimeout(() => this.errorMessage = '', 3000);
    } finally {
      this.isLoading = false;
    }
  }

  deleteItem(id: string | undefined) {
    if (!id) return;
    
    if (!confirm('Are you sure you want to delete this item?')) return;

    this.http.delete<{message: string}>(`http://localhost:3000/api/items/${id}`, this.getHeaders())
      .subscribe({
        next: () => {
          this.items = this.items.filter(item => item.id !== id);
          this.successMessage = 'Item deleted successfully';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          console.error('Error deleting item:', error);
          this.errorMessage = 'Failed to delete item';
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
  }

  loadItems() {
    this.isLoading = true;
    this.http.get<Item[]>('http://localhost:3000/api/items', this.getHeaders())
      .subscribe({
        next: (items) => {
          this.items = items || [];
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading items:', error);
          this.errorMessage = 'Failed to load items';
          this.items = [];
          this.isLoading = false;
        }
      });
  }

  viewItem(item: Item | null) {
    if (!item) {
      console.error('Cannot view null item');
      return;
    }
    this.viewingItem = { ...item };
    console.log('Viewing item:', item);
  }

  closeView() {
    this.viewingItem = null;
  }

  togglePasswordSection() {
    this.isPasswordSectionVisible = !this.isPasswordSectionVisible;
  }

  changePassword() {
    if (this.newPassword !== this.confirmPassword) {
      this.passwordError = 'Passwords do not match';
      this.passwordSuccess = '';
      return;
    }

    if (this.newPassword.length < 4) {
      this.passwordError = 'Password must be at least 4 characters long';
      this.passwordSuccess = '';
      return;
    }

    if (this.authService.changeAdminPassword(this.newPassword)) {
      this.passwordSuccess = 'Password changed successfully';
      this.passwordError = '';
      this.newPassword = '';
      this.confirmPassword = '';
    } else {
      this.passwordError = 'Failed to change password';
      this.passwordSuccess = '';
    }
  }
}
