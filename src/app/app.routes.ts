import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Gallery } from './gallery/gallery';
import { Contact } from './contact/contact';

export const routes: Routes = [
	{ path: '', redirectTo: '/home', pathMatch: 'full' },
	{ path: 'home', component: Home },
	{ path: 'gallery', component: Gallery },
	{ path: 'contact', component: Contact },
	{ path: '**', redirectTo: '/home' }
];
