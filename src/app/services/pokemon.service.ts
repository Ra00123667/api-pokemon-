import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { Pokemon } from '../interfaces/pokemon.interface';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private apiUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getPokemonList(offset: number, limit: number): Observable<Pokemon[]> {
    return this.http.get<any>(`${this.apiUrl}/pokemon?offset=${offset}&limit=${limit}`).pipe(
      switchMap(response => {
        const results: any[] = response.results;
        const detailRequests: Observable<Pokemon>[] = results.map(poke => this.getPokemonDetails(poke.url));
        return forkJoin(detailRequests);
      })
    );
  }

  private getPokemonDetails(url: string): Observable<Pokemon> {
    return this.http.get<any>(url).pipe(
      map(data => {
        return {
          id: data.id,
          name: data.name,
          image: data.sprites?.other?.['official-artwork']?.front_default || data.sprites?.front_default || '',
          types: data.types.map((t: any) => t.type.name)
        };
      })
    );
  }
}
