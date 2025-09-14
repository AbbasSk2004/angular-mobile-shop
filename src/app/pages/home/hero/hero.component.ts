import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  constructor() {}

  reloadPage() {
    window.location.reload();
  }

  scrollToFeatured(event: Event) {
    event.preventDefault();
    const featuredSection = document.getElementById('featuredProducts');
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
