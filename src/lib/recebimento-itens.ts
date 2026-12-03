import type { Database } from '@/integrations/supabase/types';

export type TipoPosseItem = Database['public']['Enums']['tipo_posse_item'];
export function exigeRetiradaItem(tipo: TipoPosseItem | 'uso_residente') {
  return tipo === 'aluguel' || tipo === 'emprestimo' || tipo === 'consignacao';
}