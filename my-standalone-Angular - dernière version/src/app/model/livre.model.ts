import { Genre } from "./genre.model";

export  class Livre {
  idLivre?: number;
  titre?: string;
  prixLivre?: number;
  datePublication?: Date;
    genre!: Genre;
}
