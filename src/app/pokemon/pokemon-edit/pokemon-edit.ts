import { Component, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PokemonService } from '../../pokemon.service';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { getPokemonColor, POKEMON_RULES } from '../../pokemon.model';
import { toSignal } from '@angular/core/rxjs-interop';

//pour du débogue de formulaire le pipe JsonPipe
// import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-pokemon-edit',
  imports: [RouterLink, ReactiveFormsModule],//pour du débogue de formulaire le pipe JsonPipe
  templateUrl: './pokemon-edit.html',
  styles: ``
})
export class PokemonEdit {
  readonly route = inject(ActivatedRoute);
  readonly router = inject(Router);
  readonly pokemonService = inject(PokemonService);
  readonly pokemonId = signal(Number(this.route.snapshot.paramMap.get('id')));
  // readonly pokemon = signal(
  //   this.pokemonService.getPokemonById(this.pokemonId)
  // ).asReadonly();

  //Modification pour l'ajout du server
  // readonly pokemon = toSignal(
  //   this.pokemonService.getPokemonById(this.pokemonId)
  // );

  //section 19
  readonly pokemonResource = this.pokemonService.getPokemonById(this.pokemonId);

  readonly POKEMON_RULES = POKEMON_RULES;

  // à revoir !! //formulaire d'édition d'un pokemon
  //Rajout des regles de validation section 15
  // readonly form = new FormGroup({
  //   name: new FormControl(this.pokemon().name, [
  //     //les 4 règles de validation placés
  //     Validators.required,
  //     Validators.minLength(POKEMON_RULES.MIN_NAME),
  //     Validators.maxLength(POKEMON_RULES.MAX_NAME),
  //     Validators.pattern(POKEMON_RULES.NAME_PATTERN),
  //   ]),
  //   life: new FormControl(this.pokemon().life),
  //   damage: new FormControl(this.pokemon().damage),
  //   types: new FormArray(
  //     this.pokemon().types.map(type => new FormControl(type)),
  //     [Validators.required,Validators.maxLength(POKEMON_RULES.MAX_TYPES)]
  //   ),
  // });

  //Nouveau formulaire avec prise en compte du server
  readonly form = new FormGroup({
    name: new FormControl('', [
      //les 4 règles de validation placés
      Validators.required,
      Validators.minLength(POKEMON_RULES.MIN_NAME),
      Validators.maxLength(POKEMON_RULES.MAX_NAME),
      Validators.pattern(POKEMON_RULES.NAME_PATTERN),
    ]),
    life: new FormControl(),
    damage: new FormControl(),
    types: new FormArray(
      [],
      [Validators.required,Validators.maxLength(POKEMON_RULES.MAX_TYPES)]
    ),
  });

  //à revoir
  constructor(){
    effect(() => {
      const pokemon = this.pokemonResource.value();

      if(pokemon){
        this.form.patchValue({
          name: pokemon.name,
          life: pokemon.life,
          damage: pokemon.damage,
        });
        pokemon.types.forEach((type) =>
          this.pokemonTypeList.push(new FormControl(type)));
      }
    })
  }

  //acceder à la liste de pokemon selectionné
  get pokemonTypeList(): FormArray{
    return this.form.get('types') as FormArray
  }

  get pokemonName(): FormControl{
    return this.form.get('name') as FormControl;
  }

  //getter pour les points de vie
  get pokemonLife(): FormControl{
    return this.form.get('life') as FormControl;
  }

  //getter pour les dommages
  get pokemonDamage(): FormControl{
    return this.form.get('damage') as FormControl;
  }

  //Methode d'ajout des points de vie dans l'édition
  incrementLife(){
    const newValue = this.pokemonLife.value + 1;
    this.pokemonLife.setValue(newValue);
  }

  //Methode de diminution des points de vie dans l'édition
  decrementLife(){
    const newValue = this.pokemonLife.value - 1;
    this.pokemonLife.setValue(newValue);
  }

  //Methode d'ajout des points de degat dans l'édition
  incrementDamage(){
    const newValue = this.pokemonDamage.value + 1;
    this.pokemonDamage.setValue(newValue);
  }

  //Methode de diminution des points de degat dans l'édition
  decrementDamage(){
    const newValue = this.pokemonDamage.value - 1;
    this.pokemonDamage.setValue(newValue);
  }


  isPokemonTypeSelected(type: string): boolean{
    return !!this.pokemonTypeList.controls.find(
      (control) => control.value == type
    );
  }

  //ecouter un evenement pour les box de type d'un pokemon
  onPokemonTypeChange(type: string, isChecked: boolean){
    if(isChecked){
      const control = new FormControl(type);
      this.pokemonTypeList.push(control);
    }
    else{
      const index = this.pokemonTypeList.controls
      .map((control) => control.value)
      .indexOf(type);

    this.pokemonTypeList.removeAt(index);
    }
  }

  getPokemonColor(type: string){
    return getPokemonColor(type);
  }

  //section 14
  getChiptextColor(type: string): 'black'|'white' {
    return type == 'Electrik' ? 'black' : 'white';
  }

  //Methode pour la validation de formulaire
  onSubmit(){
    //Vérification de la validité du formulaire
    const isFormValid = this.form.valid;
    const pokemon = this.pokemonResource.value();

    //Si le pokemon est valide on fusionne le pokemon d'origine avec les modifs du formulaire
    if(isFormValid && pokemon){
      const updatedPokemon = {
        ...pokemon,
        name: this.pokemonName.value,
        life: this.pokemonLife.value,
        damage: this.pokemonDamage.value,
        types: this.pokemonTypeList.value,
      };

      //On pousse le pokemon sur notre backend server
      this.pokemonService.updatePokemon(updatedPokemon).subscribe(() => {
        this.router.navigate(['/pokemons', pokemon.id]);
      });
    }
  }
}
