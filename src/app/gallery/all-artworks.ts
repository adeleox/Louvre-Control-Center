import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'gallery-all-artworks',
  standalone: true,
  imports: [CommonModule],
  template: `<h3>All Artworks</h3><p>Full list of all available artworks.</p>`
})
export class GalleryAllArtworks {}
