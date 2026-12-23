# Limpeza geral solicitada
- [x] Gerar e conferir o PDF de 166 páginas com 80 recebimentos, 91 itens e 573 visitas; salvo em Files antes da exclusão.
- [x] Apagar todos os cadastros, registros e contas; verificação confirmou todas as tabelas operacionais e sessões vazias, mantendo apenas parâmetros técnicos e categorias fixas.
- [ ] Excluir 87 fotos ainda no armazenamento: exige ação da proprietária em More → Storage, pois não há ferramenta de exclusão física de arquivos disponível nesta sessão.

# Financeiro

## Assinatura em lote da enfermagem
- [x] Salvar cuidados sem assinar e, com uma única confirmação, assinar os turnos salvos e pendentes de todas as residentes na data e no turno escolhidos.
- [x] Manter assinatura e auditoria individuais, com gravação atômica e prevenção de duplicação; 13 testes de regressão aprovados e operação real validada com rollback.
- [x] Conferir a interface com duas residentes e um PIN, simulando as gravações na verificação final; teste real da operação realizado separadamente, sem deixar registros fictícios. Um salvamento sem assinatura também foi verificado com conta temporária antes da limpeza.

## Visitas e recebimentos
- [x] Manter residentes selecionados entre entradas consecutivas e adicionar sobrinho, genro e nora; duas entradas verificadas na tela.
- [x] Incluir Alimento e Uso da Residente; opções persistentes adicionadas e seleção/retirada verificadas na tela, com quatro testes aprovados.

## Asaas — integração aprovada, aguardando conexão

- [x] Preparar campos e estrutura de faturas; operações desativadas enquanto não houver conexão autorizada.
- [x] Validação CPF/CNPJ com nove testes aprovados.
- [ ] Cadastro completo do pagador e emissão de teste: bloqueados pela conexão Asaas recusada.
- [ ] Geração em lote e envio: aguardam conexão e validação da primeira emissão.
- [ ] Webhook e conciliação: aguardam conexão; validar deduplicação entre confirmado/recebido, retries, saldo real, crédito excedente e caixa fechado antes de habilitar.
- [ ] Relatórios de conciliação e tarifas: aguardam a integração.

- [x] Criar função Administrador financeiro; acesso exclusivo a ela (aprovada e concedida por administrador) e aos administradores do app.
- [x] Estrutura de dados, permissões financeiras, auditoria e comprovantes privados.
- [x] Catálogo e ficha financeira vinculada aos residentes existentes.
- [x] Mensalidades automáticas, consumo em lote e cobranças avulsas ou agrupadas; agenda mensal depende da ativação em Configurações.
- [x] Pagamentos, prévia de alocação, crédito, cancelamento e estorno atômicos.
- [x] Encargos e memorial, configurações e perdão com motivo.
- [x] Alertas, contatos, mensagens preparadas e promessas de pagamento.
- [ ] Envio/abertura do WhatsApp da enfermagem: depende da conexão e confirmação dessa conta; nunca usar conta pessoal.
- [x] Caixa diário, fechamento/reabertura e visão mensal.
- [x] Extratos e relatórios PDF, Excel e CSV.
- [x] Testes de cálculos e privilégios; cobrança, pagamento parcial, PDF, estorno e cancelamento verificados na tela; computador e celular conferidos.
- [ ] Sete testes transacionais automatizados aguardam uma conexão de teste com autorização de execução; ambiente atual só permite leitura. A validação pela tela cobriu o ciclo principal, não todas as combinações de crédito, lote e concorrência.