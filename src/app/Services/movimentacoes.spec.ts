import { TestBed } from '@angular/core/testing';

import { Movimentacoes } from './movimentacoes';

describe('Movimentacoes', () => {
  let service: Movimentacoes;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Movimentacoes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
