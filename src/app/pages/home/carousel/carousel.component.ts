import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemService, Item } from '../../../services/item.service';
import { RouterLink } from '@angular/router';

declare var bootstrap: any;

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.scss']
})
export class CarouselComponent implements OnInit {
  topItems: Item[] = [];
  loading = true;
  error = false;

  constructor(private itemService: ItemService) {}

  ngOnInit() {
    // Fetch top 5 highest priced items
    this.itemService.getTopPricedItems(5).subscribe({
      next: (items) => {
        this.topItems = items;
        this.loading = false;
        
        // Initialize Bootstrap carousel after data is loaded
        setTimeout(() => {
          const myCarousel = document.getElementById('myCarousel');
          if (myCarousel) {
            new bootstrap.Carousel(myCarousel, {
              interval: 5000,
              wrap: true,
              keyboard: true
            });
          }
        }, 0);
      },
      error: (err) => {
        console.error('Error fetching top items:', err);
        this.error = true;
        this.loading = false;
      }
    });
  }
}
