import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { PokemonListComponent } from './pokemon/pokemon-list/pokemon-list';
import { PokemonProfile } from './pokemon/pokemon-profile/pokemon-profile';
import { PageNotFound } from './page-not-found/page-not-found';
import { PokemonEdit } from './pokemon/pokemon-edit/pokemon-edit';
import { provideHttpClient } from '@angular/common/http';
import { AuthGuard } from './core/auth/auth.guard';
import { LoginComponent } from './login/login';
import { PokemonAdd } from './pokemon/pokemon-add/pokemon-add';
import { PokemonService } from './pokemon.service';
import { environment } from '../environments/environment';
// import { PokemonLocalStorageService } from './pokemon-local-storage.service';
import { PokemonJSONServerService } from './pokemon-json-server.service';

//section 18 cours 121
export function pokemonServiceFactory(): PokemonService {
  // return environment.production
  //   ? new PokemonLocalStorageService()
  //   : new PokemonJSONServerService();
  return new PokemonJSONServerService();
}

/*declaration des routes pour le fonctionnement de l'application
PAS METTRE DE / DANS LA DECLARATION DE ROUTES ANGULAR LE FAIT SEULE !!!*/
const routes: Routes= [

  //route pour la connexion
  {
    path: 'login', component: LoginComponent, title: 'Connexion',
  },

  // //route pour les edits
  // {path: 'pokemons/edit/:id', component: PokemonEdit, title: "Edition d'un Pokémon"},

  // {path: 'pokemons/:id', component: PokemonProfile, title: 'Pokémon'},
  // // {path: 'pokemons', component: PokemonList, title:'Pokédex'},

  // //Mien en place d'un guard sur notre pokemon list section 17
  // {
  //   path: 'pokemons',
  //   component: PokemonList,
  //   title:'Pokédex',
  //   canActivate: [AuthGuard],
  // },

  /*Grosse modifications des routes pour un code plus simple et toutes les sécurisés d'un coup
  section 17*/
  {
    path: 'pokemons',
    // canActivateChild: [AuthGuard],//desactiver section 19
    children: [
      {path: 'add', component: PokemonAdd, title:"Ajout d'un Pokémon"},
      {path: 'edit/:id', component: PokemonEdit, title: "Edition d'un Pokémon"},
      {path: ':id', component: PokemonProfile, title: 'Pokémon'},
      {path: '',component: PokemonListComponent,title:'Pokédex'},
    ]
  },

  //redirection automatique vers l'url pokemons
  {path: '', redirectTo: '/pokemons', pathMatch: 'full'},

  //route pour les pages non trouvés
  {path: '**', component: PageNotFound},//toujours mettre la route des erreur 404 en dernière
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),

    //fournir les routes
    provideRouter(routes),

    //mise en place du système http de angular section 16
    provideHttpClient(),

    //section 18 cours 121
    {
      provide: PokemonService,
      useFactory: pokemonServiceFactory,
    },

  ]
};
