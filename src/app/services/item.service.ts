import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Item {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  createdAt: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ItemService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getAllItems(): Observable<Item[]> {
    return this.http.get<Item[]>(`${this.apiUrl}/items`);
  }

  getItemById(id: string): Observable<Item> {
    return this.http.get<Item>(`${this.apiUrl}/items/${id}`);
  }

  getTopPricedItems(count: number): Observable<Item[]> {
    return new Observable<Item[]>(observer => {
      this.getAllItems().subscribe({
        next: (items) => {
          // Sort items by price in descending order and take the top 'count' items
          const topItems = [...items].sort((a, b) => b.price - a.price).slice(0, count);
          observer.next(topItems);
          observer.complete();
        },
        error: (error) => {
          observer.error(error);
        }
      });
    });
  }
} 