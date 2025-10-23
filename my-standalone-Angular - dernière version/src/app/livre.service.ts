import { Injectable } from '@angular/core';
import { Livre } from './model/livre.model';
import { Genre } from './model/genre.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
//import { environment } from '../environments/environment';
import { GenreWrapper } from './model/genreWrapped.model';
import { AuthService } from './services/auth.service';


const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};



@Injectable({
  providedIn: 'root'
})
export class LivreService {
  livres: Livre[];
  livre!: Livre;
  genres!: Genre[];
  apiURL: string = 'http://localhost:8081/livres/api';
  apiURLGen: string = 'http://localhost:8081/livres/gen';
  constructor(private http: HttpClient, private authService: AuthService) {
    this.genres = [
      { idGenre: 1, nomGenre: 'romance', sousGenre: 'YA' },
      { idGenre: 2, nomGenre: 'Sci-fi', sousGenre: 'dystopian' }
    ];

    this.livres = [
      { idLivre: 1, titre: 'spanish love deception', prixLivre: 50, datePublication: new Date('2020-01-01'), genre: { idGenre: 1, nomGenre: 'romance', sousGenre: 'YA' } },
      { idLivre: 2, titre: 'red rising', prixLivre: 30, datePublication: new Date('2021-05-10'), genre: { idGenre: 2, nomGenre: 'Sci-fi', sousGenre: 'dystopian' } }
    ];
  }


  consulterGenre(id: number): Genre {
    return this.genres.find(g => g.idGenre == id)!;
  }

  listeLivre(): Observable<Livre[]> {

    return this.http.get<Livre[]>(this.apiURL + "/all");
  }


  ajouterLivre(prod: Livre): Observable<Livre> {
    let jwt = this.authService.getToken();
    jwt = "Bearer " + jwt;
    let httpHeaders = new HttpHeaders({ "Authorization": jwt })
    return this.http.post<Livre>(this.apiURL + "/addlivre", prod, { headers: httpHeaders });
  }

  supprimerLivre(id: number) {
    const url = `${this.apiURL}/dellivre/${id}`;
    let jwt = this.authService.getToken();
    jwt = "Bearer " + jwt;
    let httpHeaders = new HttpHeaders({ "Authorization": jwt })
    return this.http.delete(url, { headers: httpHeaders });
  }

  consulterLivre(id: number): Observable<Livre> {
    const url = `${this.apiURL}/getbyid/${id}`;
    let jwt = this.authService.getToken();
    jwt = "Bearer " + jwt;
    let httpHeaders = new HttpHeaders({ "Authorization": jwt })
    return this.http.get<Livre>(url, { headers: httpHeaders });
  }

  updateLivre(prod: Livre): Observable<Livre> {
    let jwt = this.authService.getToken();
    jwt = "Bearer " + jwt;
    let httpHeaders = new HttpHeaders({ "Authorization": jwt })
    return this.http.put<Livre>(this.apiURL + "/updatelivre", prod, { headers: httpHeaders });
  }





  listeGenres(): Observable<GenreWrapper> {
    let jwt = this.authService.getToken();
    jwt = "Bearer " + jwt;
    let httpHeaders = new HttpHeaders({ "Authorization": jwt })
    return this.http.get<GenreWrapper>(this.apiURLGen, { headers: httpHeaders }
    );
  }
  rechercherParGenre(idGen: number): Observable<Livre[]> {
    const url = `${this.apiURL}/livresgen/${idGen}`;
    return this.http.get<Livre[]>(url);
  }
  rechercherParTitre(titre: string): Observable<Livre[]> {
    const url = `${this.apiURL}/livresbytitre/${titre}`;
    return this.http.get<Livre[]>(url);
  }
  ajouterGenre(gen: Genre): Observable<Genre> {
    return this.http.post<Genre>(this.apiURLGen, gen, httpOptions);
  }
}
