import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalle',
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css',
})
export class Detalle implements OnInit {
  peliculaId: number | null = null;
  pelicula: any = null;
  
  peliculas: any[] = [
    {id: 1, titulos: "Reliquias de la Muerte", detalles: "La conclusión de la saga de Harry Potter dividida en dos partes. Harry, Ron y Hermione abandonan Hogwarts para buscar y destruir los Horrocruxes, objetos que contienen fragmentos del alma de Voldemort. Culmina en la batalla final entre el bien y el mal en Hogwarts.", imagen: "image/harry.jpg"},
    {id: 2, titulos: "El pianista", detalles: "Basada en la historia real de Władysław Szpilman, un pianista judío polaco que lucha por sobrevivir durante la Segunda Guerra Mundial.", imagen: "image/ElPianista.jpg"},
    {id: 3, titulos: "Rapidos y furiosos", detalles: "Dom y su equipo se reúnen para ayudar al agente Hobbs a capturar a una peligrosa banda internacional de delincuentes liderada por un hombre sediento de venganza.", imagen: "image/RapidosFuriosos.jpg"},
    {id: 4, titulos: "Cómo entrenar a tu dragón", detalles: "Hipo, un joven vikingo que no encaja en su aldea guerrera, se hace amigo de un dragón herido llamado Chimuelo. Juntos desafían las tradiciones de su pueblo y demuestran que los dragones no son los enemigos que todos creen.", imagen: "image/EntrenaAtuDragon.jpg"},
    {id: 5, titulos: "Soy leyenda", detalles: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aut minima consequatur magnam repellendus laboriosam, cumque quas dolores unde possimus sint.", imagen: "image/soyLeyenda.jpg"},
    {id: 6, titulos: "Taxi driver", detalles: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore, porro magni. Quisquam, quidem.", imagen: "image/TaxiDriver.jpg"},
    {id: 7, titulos: "Alien", detalles: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, voluptates repellat harum quisquam asperiores", imagen: "image/AleinPoster.jpg"},
  ]

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.peliculaId = +params['id'];
      this.filtrarPelicula();
    });
  }

  filtrarPelicula(): void {
    if (this.peliculaId) {
      this.pelicula = this.peliculas.find(p => p.id === this.peliculaId);
    }
  }
}
