import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Livre } from '../model/livre.model';
import { LivreService } from '../livre.service';
import { Genre } from '../model/genre.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-livre',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-livre.component.html'
})
export class AddLivreComponent {
genres!: Genre[];
newIdGenre!: number;
newGenre!: Genre;

  newLivre = new Livre();
  message!: String;

constructor(private livreService: LivreService, private router: Router) { }


ngOnInit(): void { 
  this.livreService.listeGenres().subscribe(genres => {
   // this.genres = genres; 
    this.genres = genres._embedded.genres;
    console.log(genres); 
  }); 
} 


  addLivre(){ 
  this.newLivre.genre = this.genres.find(genre => genre.idGenre == this.newIdGenre)!; 
  this.livreService.ajouterLivre(this.newLivre) 
    .subscribe(livre => { 
      console.log(livre); 
      this.router.navigate(['livres']); 
    });  
} 
}
