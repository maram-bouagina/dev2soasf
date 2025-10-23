import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Livre } from '../model/livre.model';
import { Genre } from '../model/genre.model';
import { LivreService } from '../livre.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recherche-par-genre',
  standalone: true,
  imports: [CommonModule, FormsModule ],
  templateUrl: './recherche-par-genre.component.html',
  styles: ``
})
export class RechercheParGenreComponent {
  livres!: Livre[];
  IdGenre!: number;
  genres!: Genre[];
 constructor(private livreService: LivreService) {}

  ngOnInit(): void {
    this.livreService.listeGenres().subscribe(genres => {
      this.genres = genres._embedded.genres;
    });
  }

  onChange() {
    this.livreService.rechercherParGenre(this.IdGenre)
      .subscribe(livres => this.livres = livres);
  }
}