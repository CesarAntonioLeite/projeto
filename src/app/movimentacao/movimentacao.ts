import { Component, inject } from '@angular/core';
import { Movimentacoes, Mov } from '../Services/movimentacoes';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-movimentacao',
  imports: [CommonModule, FormsModule],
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
  valor: Number | null = null;
  totalReceita: number = 0;
  totalDespesa: number = 0;
  saldo: number = 0;

  ngOnInit() { this.carregar(); }

  carregar(){
    this.carregando = true;
    this.api.listar().subscribe({
      next: xs => { this.movimentacoes = xs; this.calcularTotais(); this.carregando = false; },
      error: e => { this.erro = e.message ?? 'Falha ao carregar'; this.carregando = false; }
    });
  }

  criar() {
    if (!this.categoria || !this.data || this.valor === null) return;

      const [ano, mes, dia] = this.data.split('-').map(Number);
                
      const movimentacao: Mov = {
        categoria: this.categoria,
        data: new Date(ano, mes - 1, dia),
        valor: this.valor, 
        saldo: this.saldo
      };

      this.salvando = true;
      this.api.criar(movimentacao).subscribe({
        next: _ => {
          this.categoria = ''; this.data = ''; this.valor = null; this.saldo = 0;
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

  calcularTotais() {
    
    this.totalReceita = 0;
    this.totalDespesa = 0;

    
    this.movimentacoes.forEach(m => {
      
      const valorNumerico = Number(m.valor); 

      if (m.categoria.toLowerCase().trim() === 'receita') {
        this.totalReceita += valorNumerico;
      } else {
        this.totalDespesa += valorNumerico;
      }
    });

    
    this.saldo = this.totalReceita - this.totalDespesa;
  }
}
