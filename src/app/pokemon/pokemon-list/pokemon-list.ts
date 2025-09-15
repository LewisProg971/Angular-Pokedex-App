import { DatePipe } from '@angular/common';
import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { PokemonBorder } from '../../pokemon-border';
import { PokemonService } from '../../pokemon.service';
import { Pokemon, PokemonList } from '../../pokemon.model';
import { RouterLink } from '@angular/router';
import { httpResource } from '@angular/common/http';

@Component({
    selector: 'app-pokemon-list',
    imports: [DatePipe, RouterLink, PokemonBorder],
    templateUrl: './pokemon-list.html',
    styles: [
        `
      .pokemon-card {
        cursor: pointer;
      }
    `,
    ]
})
export class PokemonListComponent {
  readonly pokemonService = inject(PokemonService);

  //section 19
  readonly pokemonListResourse = this.pokemonService.getPokemonList();

  // constructor() {
  //   this.pokemonService.getPokemonList().subscribe((pokemonList) => {
  //     this.pokemonList.set(pokemonList);
  //   });
  // }

  // readonly pokemonList = signal<PokemonList>([]);
  // readonly loading = computed(() => !this.pokemonList());
  // readonly loading = computed(() => this.pokemonListResourse.isLoading());
  readonly searchTerm = signal('');
  readonly pokemonListFiltered = computed(() => {
    // return this.pokemonList()?.filter((pokemon) =>
    return this.pokemonListResourse.value().filter((pokemon) =>
      pokemon.name
        .toLowerCase()
        .includes(this.searchTerm().trim().toLowerCase())
    )
    .filter((pokemon) => {
      const typeSelected = this.typeSelected();
      if (!typeSelected) {
        return true;
      }
      return pokemon.types.includes(typeSelected);
    })
  });

  readonly typeList = computed(() => {
    // const allTypes = this.pokemonList()?.flatMap((pokemon) => pokemon.types);
    const allTypes = this.pokemonListResourse.value().flatMap((pokemon) => pokemon.types);
    return [...new Set(allTypes)];
  });

  readonly typeSelected = linkedSignal<string[], string|null>({
    source: this.typeList,
    computation: (newTypeList, previous) => {
      const isTypeListEmpty = newTypeList.length === 0;
      if (isTypeListEmpty) {
        return null;
      }

      if(!previous?.value) {
        return null;
      }

      const isPreviousTypeSelectedValid = !!newTypeList.find(type => type === previous.value);

      if(isPreviousTypeSelectedValid) {
        return previous.value;
      }

      // return newTypeList[0];
      return null;
    }
  });


  size(pokemon: Pokemon) {
    if (pokemon.life <= 15) {
      return 'Petit';
    }
    if (pokemon.life >= 25) {
      return 'Grand';
    }

    return 'Moyen';
  }


  filterByType(type: string): void {
    const newType = this.typeSelected() === type ? null : type;
    this.typeSelected.set(newType);
  }

  removePokemon(pokemon: Pokemon): void {
    this.pokemonService.deletePokemon(pokemon.id).subscribe();
    this.pokemonListResourse.update((pokemonList) => {
      return pokemonList.filter(({id}) => id !== pokemon.id);
    });
  }

}
