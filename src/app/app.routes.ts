import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Gallery } from './gallery/gallery';
import { Contact } from './contact/contact';

import { GalleryFeatured } from './gallery/featured';
import { GalleryAllArtworks } from './gallery/all-artworks';

export const routes: Routes = [
	{ path: '', redirectTo: '/home', pathMatch: 'full' },
	{ path: 'home', component: Home },
	{ path: 'gallery', component: Gallery, children: [
		{ path: '', redirectTo: 'featured', pathMatch: 'full' },
		{ path: 'featured', component: GalleryFeatured },
		{ path: 'all', component: GalleryAllArtworks },
	] },
	{ path: 'contact', component: Contact },
	{ path: 'contact/:agentId', component: Contact },
	{ path: '**', redirectTo: '/home' }
];
