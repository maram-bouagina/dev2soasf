import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Livre } from '../model/livre.model';

import { LivreService } from '../livre.service';
import { SearchFilterPipe } from '../search-filter.pipe';

@Component({
  selector: 'app-recherche-par-titre',
  standalone: true,
   imports: [CommonModule, FormsModule , SearchFilterPipe],
  templateUrl: './recherche-par-titre.component.html',
  styles: ``
})

export class RechercheParTitreComponent implements OnInit {

titre!: string;
    livres!: Livre[];
searchTerm!: string;
allLivres!: Livre[];
    constructor(private livreService: LivreService) {}

    ngOnInit(): void {
       /* this.livreService.listeLivre().subscribe(livres => {
        console.log(livres);
         this.allLivres = livres;
     });*/
   this.livreService.listeLivre().subscribe(livres => {
        console.log(livres);
        this.livres = livres;
    });
    
   // this.livres=[]
    }

 
    rechercherLivres() {
    if (this.titre) {
        this.livreService.rechercherParTitre(this.titre).subscribe(livres => {
            console.log(livres);
            this.livres = livres;
        });
    } else {
        this.livreService.listeLivre().subscribe(livres => {
            console.log(livres);
            this.livres = livres;
        });
    }
}

 onKeyUp(filterText: string) {
    this.livres = this.allLivres.filter(item =>
        item.titre?.toLowerCase().includes(filterText)
    );
}
}
