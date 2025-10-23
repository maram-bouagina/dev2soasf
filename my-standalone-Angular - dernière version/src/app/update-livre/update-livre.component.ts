import { Component, OnInit } from '@angular/core';
import { Livre } from '../model/livre.model';
import { ActivatedRoute } from '@angular/router';
import { LivreService } from '..//livre.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Genre } from '../model/genre.model';
@Component({
  selector: 'app-update-livre',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-livre.component.html',
  styles: ''
})
export class UpdateLivreComponent implements OnInit {
currentLivre = new Livre();
 genres! : Genre[]; 
 updatedGenId! : number; 
 
 constructor(private activatedRoute: ActivatedRoute,
            private router: Router,
            private livreService: LivreService) {}


 ngOnInit(): void { 
  this.livreService.listeGenres().subscribe(genres => {
 
    this.genres = genres._embedded.genres;
    console.log(genres); 
  }); 
  this.livreService.consulterLivre(this.activatedRoute.snapshot.params['id'])
    .subscribe( livre =>{ 
      this.currentLivre = livre;  
      this.updatedGenId = this.currentLivre.genre.idGenre!; 
    }); 
} 
  


updateLivre() { 
  this.currentLivre.genre = this.genres.find(genre => genre.idGenre == this.updatedGenId)!; 
  this.livreService.updateLivre(this.currentLivre).subscribe(livre => { 
    this.router.navigate(['livres']); 
  }); 
} 
}