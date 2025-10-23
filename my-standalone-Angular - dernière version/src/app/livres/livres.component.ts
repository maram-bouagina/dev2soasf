import { Component } from '@angular/core';
import { Livre } from '../model/livre.model';
import { LivreService } from '../livre.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-livres',
  standalone: true, 
  imports: [CommonModule, RouterLink],
  templateUrl: './livres.component.html',  
  styleUrls: ['./livres.component.css'],  
})
export class LivresComponent {
  livres!: Livre[];

  constructor(private livreService: LivreService,public authService: AuthService) {
   
  }



ngOnInit(): void { 
  this.chargerLivres(); 
} 

chargerLivres(){ 
  this.livreService.listeLivre().subscribe(livres => { 
    console.log(livres); 
    this.livres = livres; 
  });  
} 

supprimerLivre(l: Livre) { 
  let conf = confirm("Etes-vous sûr ?"); 
  if (conf) 
  this.livreService.supprimerLivre(l.idLivre!).subscribe(() => { 
    console.log("livre supprimé"); 
    this.chargerLivres(); 
  }); 
}  
}
