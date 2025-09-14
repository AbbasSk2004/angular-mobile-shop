import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Item {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

@Component({
  selector: 'app-featured',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './featured.component.html',
  styleUrls: ['./featured.component.scss']
})
export class FeaturedComponent implements OnInit {
  items: Item[] = [];
  loading: boolean = true;
  error: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    this.http.get<Item[]>('http://localhost:3000/api/items')
      .subscribe({
        next: (items) => {
          this.items = items;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading items:', error);
          this.error = true;
          this.loading = false;
        }
      });
  }
}
