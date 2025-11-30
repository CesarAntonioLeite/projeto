import { Component, inject } from '@angular/core';
import { Movimentacoes, Mov } from '../Services/movimentacoes';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-movimentacao',
  imports: [FormsModule],
  templateUrl: './movimentacao.html',
  standalone: true,
  styleUrl: './movimentacao.css',
})
export class Movimentacao {
  private api = inject(Movimentacoes);

  movimentacoes: Mov[] = [];
  carregando = false;
  salvando = false;
  erro = ' ';

  //bindings do form
  categoria = ' ';
  data = ' ';
  valor: number | null = null;

  ngOnInit() { this.carregar(); }

  carregar(){
    this.carregando = true;
    this.api.listar().subscribe({
      next: xs => { this.movimentacoes = xs; this.carregando = false; },
      error: e => { this.erro = e.message ?? 'Falha ao carregar'; this.carregando = false; }
    });
  }

  criar() {
    if (!this.categoria || !this.data || this.valor === null) return;
      
      const movimentacao: Mov = {
        categoria: this.categoria,
        data: new Date(this.data),
        valor: this.valor
      };

      this.salvando = true;
      this.api.criar(movimentacao).subscribe({
        next: _ => {
          this.categoria = ''; this.data = ''; this.valor = null;
          this.salvando = false; this.carregar();
        },
        error: e => { this.erro = e.message ?? 'falha ao criar'; this.salvando = false;}
      });
  }

  excluir(id?: string) {
    if (!id) return;
    this.api.excluir(id).subscribe({
      next: _ => this.carregar(),
      error: e => this.erro = e.message ?? 'Falha ao excluir'
    });
  }
  
}
