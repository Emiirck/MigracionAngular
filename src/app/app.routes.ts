import { Routes } from '@angular/router';
import { Peliculas } from './pages/peliculas/peliculas';
import { Reliquias } from './pages/reliquias/reliquias';
import { MovieInfo } from './pages/movie-info/movie-info';
import { Registro } from './pages/registro/registro';
import { Navbar } from './navbar/navbar';
import { Detalle } from './detalle/detalle';


export const routes: Routes = [
    {path: '', redirectTo: '/peliculas', pathMatch: 'full'},
    {path: 'peliculas', component: Peliculas},
    {path: 'reliquias', component: Reliquias},
    {path: 'movie-info', component: MovieInfo},
    {path: 'registro', component: Registro},
    {path: 'navbar', component: Navbar},        
    {path: 'detalle/:id', component: Detalle}
];

