import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Mov {
  _id?: string;
  categoria: string;
  data: Date;
  valor: Number;
  saldo: Number;
}

@Injectable({
  providedIn: 'root',
})
export class Movimentacoes {
  private http = inject(HttpClient);
  private base = "http://localhost:3000/movfin";

    listar(): Observable<Mov[]> {
      return this.http.get<Mov[]>(this.base);
    }

    buscarPorId(id: string): Observable<Mov> {
      return this.http.get<Mov>(`${this.base}/${id}`);
    }

    criar(mov: Mov): Observable<Mov> {
      console.log(mov);
      return this.http.post<Mov>(this.base, mov);
    }

    atualizar(id: string, mov: Partial<Mov>): Observable<Mov> {
      return this.http.patch<Mov>(`${this.base}/${id}`, mov);
    }

    excluir(id: string) {
      return this.http.delete(`${this.base}/${id}`);
    }

}
