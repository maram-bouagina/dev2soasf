import { Component, OnInit } from '@angular/core';
import {Livre} from '../model/livre.model';
import { LivreService } from '../services/livre.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-livres',
  imports: [CommonModule],
  templateUrl: './livres.component.html',

})
export class LivresComponent implements OnInit {

     livres! : Livre[]; 
     
     constructor(private livreService: LivreService ) {
      
      }
   

      ngOnInit(): void {

        this.chargerLivres();
      }
    
      chargerLivres(){
        this.livreService.listeLivre().subscribe(livs=> {
          console.log(livs);
          this.livres = livs;
          });
      }
   

 
  

}
