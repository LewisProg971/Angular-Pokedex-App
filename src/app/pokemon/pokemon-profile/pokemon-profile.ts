import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PokemonService } from '../../pokemon.service';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of } from 'rxjs';

@Component({
  selector: 'app-pokemon-profile',
  imports: [RouterLink, DatePipe],
  templateUrl: './pokemon-profile.html',
  styles: ``
})
export class PokemonProfile {
  readonly #route = inject(ActivatedRoute);

  //router pour la suppression
  readonly #router = inject(Router);

  private readonly pokemonService = inject(PokemonService);

  // readonly #pokemonId = Number(this.#route.snapshot.paramMap.get('id'));
  //section 19
  private readonly pokemonId = signal(Number(this.#route.snapshot.paramMap.get('id')));


  //nouveau signal pour gerer les erreurs http 404 section 16
  // readonly #pokemonResponse = toSignal(
  //   this.#pokemonService.getPokemonById(this.#pokemonId).pipe(
  //     map((pokemon) => ({value: pokemon, error: undefined})),
  //     catchError((error) => of({value: undefined, error: error}))
  //   )
  // );

  readonly pokemonResource = this.pokemonService.getPokemonById(this.pokemonId);

  // readonly loading = computed(() => this.#pokemonResponse() == undefined);
  // readonly error = computed(() => this.#pokemonResponse()?.error);
  // //nouvelle version adapté au server
  // readonly pokemon = computed(() => this.#pokemonResponse()?.value);

  deletePokemon(pokemonId: number){
    this.pokemonService.deletePokemon(pokemonId).subscribe(() => {
      this.#router.navigate(['/pokemons']);
    })
  }

}
