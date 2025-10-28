import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArtworksService } from '../artworks.service';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  constructor(public artworksService: ArtworksService) {}

  get artworks() {
    return this.artworksService.artworks;
  }

  toggleSteal(art: any) {
    this.artworksService.toggleArt(art);
  }
}
