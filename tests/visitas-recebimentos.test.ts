import { describe, expect, it } from 'vitest';
import { selecaoProximaVisita } from '../src/lib/visitas';
import { exigeRetiradaItem } from '../src/lib/recebimento-itens';

describe('Entradas contínuas de visitantes', () => {
  it('mantém a mesma residente para o próximo visitante', () => {
    expect(selecaoProximaVisita(['residente-a'], true)).toEqual(['residente-a']);
  });
  it('mantém todas as residentes selecionadas em entradas consecutivas', () => {
    expect(selecaoProximaVisita(['residente-a', 'residente-b'], true)).toEqual(['residente-a', 'residente-b']);
  });
  it('permite limpar a seleção ao encerrar a sequência', () => {
    expect(selecaoProximaVisita(['residente-a'], false)).toEqual([]);
  });
});

describe('Posse de materiais', () => {
  it('Uso da Residente não exige devolução como aluguel', () => {
    expect(exigeRetiradaItem('uso_residente')).toBe(false);
    expect(exigeRetiradaItem('aluguel')).toBe(true);
  });
});