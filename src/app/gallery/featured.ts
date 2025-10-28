import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'gallery-featured',
  standalone: true,
  imports: [CommonModule],
  template: `<h3>Featured Artworks</h3><p>Only the most famous pieces are shown here.</p>`
})
export class GalleryFeatured {}
