import { inject, Injectable, Signal } from '@angular/core';
import { Pokemon, PokemonList } from './pokemon.model';
import { POKEMON_LIST } from './pokemon-list.fake';
import { HttpClient, HttpResourceRef } from '@angular/common/http';
import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })

export abstract class PokemonService {
  // abstract getPokemonList(): Observable<PokemonList>;
  abstract getPokemonList(): HttpResourceRef<PokemonList>;
  abstract getPokemonById(id: Signal<number>): HttpResourceRef<Pokemon | undefined>;
  abstract updatePokemon(pokemon: Pokemon): Observable<Pokemon>;
  abstract deletePokemon(pokemonId: number): Observable<void>;
  abstract addPokemon(pokemon: Omit<Pokemon, 'id'>): Observable<Pokemon>;
  abstract getPokemonTypeList(): string[];
}






//La partie quand le code était en local avec le faux backend =>

// export class PokemonService {

//   //mise en place du systeme HTTP
//   readonly #POKEMON_API_URL = 'http://localhost:3000/pokemons';
//   readonly #http = inject(HttpClient);

//   //methode pour retourner la liste des pokemons depuis un serveur distant
//   getPokemonList(): Observable<PokemonList>{
//     return this.#http.get<PokemonList>(this.#POKEMON_API_URL);
//   }

//   //methode pour retourner la liste des pokemons en local
//   // getPokemonList(): PokemonList{
//   //   return POKEMON_LIST;
//   // }

//   //methode pour recuperer un pokemon par son id
//   // getPokemonById(id : number): Pokemon{
//   //   const pokemon = POKEMON_LIST.find((pokemon) => pokemon.id ==id)

//   //   if(!pokemon){
//   //     throw new Error(`No pokemon found with id ${id}`);
//   //   }
//   //   return pokemon;
//   // }

//   //Nouvelle methode pour recuperer un pokemon par son id avec le server
//   getPokemonById(id : number): Observable<Pokemon>{
//     const url = this.#POKEMON_API_URL +'/'+ id;
//     return this.#http.get<Pokemon>(url);
//   }


//   updatePokemon(pokemon: Pokemon): Observable<Pokemon>{
//     const url = this.#POKEMON_API_URL +'/'+ pokemon.id;
//     return this.#http.put<Pokemon>(url, pokemon);
//   }

//   //Methode de suppression de pokemon via le server
//   deletePokemon(id: number): Observable<void>{
//     const url = this.#POKEMON_API_URL + '/' + id;
//     return this.#http.delete<void>(url);
//   }

//   //Methode pour l'ajout d'un pokemon section 18
//   addPokemon(pokemon: Omit<Pokemon, 'id'>): Observable<Pokemon>{
//     return this.#http.post<Pokemon>(this.#POKEMON_API_URL, pokemon);
//   }

//   // this.PokemonService
//   //methode pour recuperer tous les types de pokemon
//   getPokemontypeList(): string[]{
//     return [
//       'Plante',
//       'Feu',
//       'Eau',
//       'Insecte',
//       'Normal',
//       'Electrik',
//       'Poison',
//       'Fée',
//       'Vol',
//     ]
//   }
// }
