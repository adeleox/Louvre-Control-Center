import { Injectable } from '@angular/core';

export interface Artwork {
  id: number;
  name: string;
  image: string;
  stolen: boolean;
}

@Injectable({ providedIn: 'root' })
export class ArtworksService {
  artworks: Artwork[] = [
    { id: 1, name: 'Mona Lisa', image: 'mona.jpg', stolen: false },
    { id: 2, name: 'GUSTAV KLIMT PORTRAIT OF ADELE', image: 'adele.jpg', stolen: false },
    { id: 3, name: 'Liberty Leading the People', image: 'stroll.jpg', stolen: false },
  ];

  toggleArt(art: Artwork) {
    const found = this.artworks.find((a) => a.id === art.id);
    if (found) {
      found.stolen = !found.stolen;
    }
  }
}
