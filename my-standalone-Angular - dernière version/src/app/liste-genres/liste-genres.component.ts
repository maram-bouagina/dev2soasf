import { Component, OnInit } from '@angular/core';
import { Genre } from '../model/genre.model';
import { LivreService } from '../livre.service';
import { CommonModule } from '@angular/common';
import { UpdateGenreComponent } from '../update-genre/update-genre.component';
@Component({
  selector: 'app-liste-genres',
  standalone: true,
imports: [CommonModule, UpdateGenreComponent],
  templateUrl: './liste-genres.component.html',
  styles: ``
})
export class ListeGenresComponent {
  genres!: Genre[];
  updatedGenre: Genre = {"idGenre":null, "nomGenre":"","sousGenre":""};
  ajout: boolean = true;
  constructor(private livreService: LivreService) {}

  ngOnInit(): void {
    this.livreService.listeGenres().subscribe(genres => {
      this.genres = genres._embedded.genres;
      console.log(genres);
    });
  }
  genreUpdated(gen: Genre) {
  console.log("Genre updated event", gen);
  this.livreService.ajouterGenre(gen).subscribe(() => this.chargerGenres());
}

chargerGenres() {
  this.livreService.listeGenres().subscribe(gens => {
    this.genres = gens._embedded.genres;
    console.log(gens);
  });
}

updateGen(gen: Genre) {
  this.updatedGenre = gen;
  this.ajout = false;
}
}
