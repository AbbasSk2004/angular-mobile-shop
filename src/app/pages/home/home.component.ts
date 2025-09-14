import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { HeroComponent } from './hero/hero.component';
import { CarouselComponent } from './carousel/carousel.component';
import { FeaturedComponent } from './featured/featured.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NgbModule, HeroComponent, CarouselComponent, FeaturedComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  constructor() {}
} 