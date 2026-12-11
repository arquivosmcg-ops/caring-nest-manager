# Financeiro

## Assinatura em lote da enfermagem
- [ ] Assinar, com uma única confirmação, todos os turnos salvos e pendentes das residentes na data e no turno escolhidos.
- [ ] Manter uma assinatura e um registro de auditoria por residente, com gravação atômica e testes.
- [ ] Verificar o fluxo completo pela interface com uma enfermeira de teste.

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