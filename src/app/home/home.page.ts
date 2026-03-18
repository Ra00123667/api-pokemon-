import { Component, OnInit } from '@angular/core';
import { PokemonService } from '../services/pokemon.service';
import { Pokemon } from '../interfaces/pokemon.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  pokemonList: Pokemon[] = [];
  filteredPokemonList: Pokemon[] = [];
  isLoading = true;
  offset = 0;
  limit = 20;
  skeletonArray = Array(8).fill(0);

  constructor(private pokemonService: PokemonService) {}

  ngOnInit() {
    this.loadPokemon();
  }

  loadPokemon(event?: any) {
    if (!event) {
      this.isLoading = true;
    }

    this.pokemonService.getPokemonList(this.offset, this.limit).subscribe({
      next: (res) => {
        this.pokemonList = [...this.pokemonList, ...res];
        this.filteredPokemonList = [...this.pokemonList];
        this.offset += this.limit;
        this.isLoading = false;

        if (event) {
          event.target.complete();
        }
      },
      error: (err) => {
        console.error('Error fetching Pokémon:', err);
        this.isLoading = false;
        if (event) {
          event.target.complete();
        }
      }
    });
  }

  onSearch(event: any) {
    const searchTerm = event.detail.value?.toLowerCase() || '';
    
    if (!searchTerm) {
      this.filteredPokemonList = [...this.pokemonList];
      return;
    }

    this.filteredPokemonList = this.pokemonList.filter(pokemon => 
      pokemon.name.toLowerCase().includes(searchTerm)
    );
  }

  getTypeColor(type: string): string {
    const typeColors: { [key: string]: string } = {
      normal: 'medium',
      fire: 'danger',
      water: 'primary',
      electric: 'warning',
      grass: 'success',
      ice: 'tertiary',
      fighting: 'danger',
      poison: 'secondary',
      ground: 'warning',
      flying: 'medium',
      psychic: 'tertiary',
      bug: 'success',
      rock: 'medium',
      ghost: 'secondary',
      dragon: 'danger',
      dark: 'dark',
      steel: 'medium',
      fairy: 'tertiary'
    };
    return typeColors[type] || 'medium';
  }
}
