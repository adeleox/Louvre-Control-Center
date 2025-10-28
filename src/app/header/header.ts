import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArtworksService } from '../artworks.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class AppHeader {
  constructor(private artworks: ArtworksService) {}

  get stolenCount() {
    return this.artworks.artworks.filter(a => a.stolen).length;
  }
}
