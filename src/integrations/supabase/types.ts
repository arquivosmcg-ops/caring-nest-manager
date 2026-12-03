export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_config: {
        Row: {
          id: boolean
          senha_painel_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          senha_painel_hash: string
          updated_at?: string
        }
        Update: {
          id?: boolean
          senha_painel_hash?: string
          updated_at?: string
        }
        Relationships: []
      }
      administracoes: {
        Row: {
          administrado_em: string
          administrado_por: string | null
          id: string
          medicamento_id: string
          observacoes: string | null
          residente_id: string
        }
        ComputedFields: never
        Insert: {
          administrado_em?: string
          administrado_por?: string | null
          id?: string
          medicamento_id: string
          observacoes?: string | null
          residente_id: string
        }
        Update: {
          administrado_em?: string
          administrado_por?: string | null
          id?: string
          medicamento_id?: string
          observacoes?: string | null
          residente_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "administracoes_medicamento_id_fkey"
            columns: ["medicamento_id"]
            isOneToOne: false
            referencedRelation: "medicamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "administracoes_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      administracoes_medicamento: {
        Row: {
          administrado: boolean
          created_at: string
          data: string
          horario: string
          id: string
          medicamento_id: string
          motivo: string | null
          registrado_por: string | null
          registrado_por_nome: string | null
          residente_id: string
          turno: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          administrado?: boolean
          created_at?: string
          data: string
          horario?: string
          id?: string
          medicamento_id: string
          motivo?: string | null
          registrado_por?: string | null
          registrado_por_nome?: string | null
          residente_id: string
          turno?: string | null
          updated_at?: string
        }
        Update: {
          administrado?: boolean
          created_at?: string
          data?: string
          horario?: string
          id?: string
          medicamento_id?: string
          motivo?: string | null
          registrado_por?: string | null
          registrado_por_nome?: string | null
          residente_id?: string
          turno?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "administracoes_medicamento_medicamento_id_fkey"
            columns: ["medicamento_id"]
            isOneToOne: false
            referencedRelation: "medicamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "administracoes_medicamento_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      alertas_clinicos: {
        Row: {
          categoria: string
          created_at: string
          emitido_por: string
          emitido_por_nome: string
          evolucao_id: string | null
          id: string
          mensagem: string
          residente_id: string
          resolvido_em: string | null
          resolvido_por: string | null
          status: string
          visualizado_em: string | null
        }
        ComputedFields: never
        Insert: {
          categoria: string
          created_at?: string
          emitido_por: string
          emitido_por_nome?: string
          evolucao_id?: string | null
          id?: string
          mensagem: string
          residente_id: string
          resolvido_em?: string | null
          resolvido_por?: string | null
          status?: string
          visualizado_em?: string | null
        }
        Update: {
          categoria?: string
          created_at?: string
          emitido_por?: string
          emitido_por_nome?: string
          evolucao_id?: string | null
          id?: string
          mensagem?: string
          residente_id?: string
          resolvido_em?: string | null
          resolvido_por?: string | null
          status?: string
          visualizado_em?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "alertas_clinicos_evolucao_id_fkey"
            columns: ["evolucao_id"]
            isOneToOne: false
            referencedRelation: "evolucoes_multi"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_clinicos_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      alertas_equipe_dispensados: {
        Row: {
          alerta_chave: string
          dispensado_em: string
          dispensado_por: string | null
          dispensado_por_nome: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          alerta_chave: string
          dispensado_em?: string
          dispensado_por?: string | null
          dispensado_por_nome?: string | null
          id?: string
        }
        Update: {
          alerta_chave?: string
          dispensado_em?: string
          dispensado_por?: string | null
          dispensado_por_nome?: string | null
          id?: string
        }
        Relationships: []
      }
      assinaturas: {
        Row: {
          categoria_profissional: string
          certificado_ac_emissor: string | null
          certificado_info: Json | null
          certificado_tipo: string | null
          certificado_valido_ate: string | null
          conselho_uf: string | null
          created_at: string
          documento_id: string
          documento_ref: NonNullable<Json>
          documento_tipo: string
          hash_documento: string
          id: string
          metodo: string
          nome_profissional: string
          numero_conselho: string | null
          protocolo_assinatura: string | null
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          categoria_profissional: string
          certificado_ac_emissor?: string | null
          certificado_info?: Json | null
          certificado_tipo?: string | null
          certificado_valido_ate?: string | null
          conselho_uf?: string | null
          created_at?: string
          documento_id: string
          documento_ref?: NonNullable<Json>
          documento_tipo: string
          hash_documento: string
          id?: string
          metodo?: string
          nome_profissional: string
          numero_conselho?: string | null
          protocolo_assinatura?: string | null
          usuario_id: string
        }
        Update: {
          categoria_profissional?: string
          certificado_ac_emissor?: string | null
          certificado_info?: Json | null
          certificado_tipo?: string | null
          certificado_valido_ate?: string | null
          conselho_uf?: string | null
          created_at?: string
          documento_id?: string
          documento_ref?: NonNullable<Json>
          documento_tipo?: string
          hash_documento?: string
          id?: string
          metodo?: string
          nome_profissional?: string
          numero_conselho?: string | null
          protocolo_assinatura?: string | null
          usuario_id?: string
        }
        Relationships: []
      }
      auditoria_prontuario: {
        Row: {
          acao: string
          created_at: string
          detalhes: NonNullable<Json>
          entidade: string
          entidade_id: string | null
          equipamento: string | null
          id: string
          ip: string | null
          residente_id: string | null
          user_id: string | null
          user_nome: string | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          created_at?: string
          detalhes?: NonNullable<Json>
          entidade: string
          entidade_id?: string | null
          equipamento?: string | null
          id?: string
          ip?: string | null
          residente_id?: string | null
          user_id?: string | null
          user_nome?: string | null
        }
        Update: {
          acao?: string
          created_at?: string
          detalhes?: NonNullable<Json>
          entidade?: string
          entidade_id?: string | null
          equipamento?: string | null
          id?: string
          ip?: string | null
          residente_id?: string | null
          user_id?: string | null
          user_nome?: string | null
        }
        Relationships: []
      }
      categorias_profissionais: {
        Row: {
          ativo: boolean
          chave: string
          created_at: string
          icone: string
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          chave: string
          created_at?: string
          icone?: string
          id?: string
          nome: string
        }
        Update: {
          ativo?: boolean
          chave?: string
          created_at?: string
          icone?: string
          id?: string
          nome?: string
        }
        Relationships: []
      }
      certificados_digitais: {
        Row: {
          ac_emissora: string | null
          created_at: string
          id: string
          numero_serie: string | null
          provedor: string | null
          provedor_ref: string | null
          tipo: string
          titular: string | null
          updated_at: string
          usuario_id: string
          valido_ate: string | null
          valido_de: string | null
        }
        ComputedFields: never
        Insert: {
          ac_emissora?: string | null
          created_at?: string
          id?: string
          numero_serie?: string | null
          provedor?: string | null
          provedor_ref?: string | null
          tipo: string
          titular?: string | null
          updated_at?: string
          usuario_id: string
          valido_ate?: string | null
          valido_de?: string | null
        }
        Update: {
          ac_emissora?: string | null
          created_at?: string
          id?: string
          numero_serie?: string | null
          provedor?: string | null
          provedor_ref?: string | null
          tipo?: string
          titular?: string | null
          updated_at?: string
          usuario_id?: string
          valido_ate?: string | null
          valido_de?: string | null
        }
        Relationships: []
      }
      checklist_itens: {
        Row: {
          concluido: boolean
          concluido_em: string | null
          concluido_por: string | null
          data: string
          id: string
          observacoes: string | null
          residente_id: string
          tarefa: string
          turno: Database["public"]["Enums"]["shift"]
        }
        ComputedFields: never
        Insert: {
          concluido?: boolean
          concluido_em?: string | null
          concluido_por?: string | null
          data?: string
          id?: string
          observacoes?: string | null
          residente_id: string
          tarefa: string
          turno: Database["public"]["Enums"]["shift"]
        }
        Update: {
          concluido?: boolean
          concluido_em?: string | null
          concluido_por?: string | null
          data?: string
          id?: string
          observacoes?: string | null
          residente_id?: string
          tarefa?: string
          turno?: Database["public"]["Enums"]["shift"]
        }
        Relationships: [
          {
            foreignKeyName: "checklist_itens_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      config_evolucao: {
        Row: {
          id: boolean
          prazo_edicao_minutos: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          prazo_edicao_minutos?: number
          updated_at?: string
        }
        Update: {
          id?: boolean
          prazo_edicao_minutos?: number
          updated_at?: string
        }
        Relationships: []
      }
      config_fraldas: {
        Row: {
          dias_alerta: number
          id: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          dias_alerta?: number
          id?: boolean
          updated_at?: string
        }
        Update: {
          dias_alerta?: number
          id?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      config_visitas: {
        Row: {
          alerta_horas: number
          id: boolean
          normas_texto: string
          termo_ativo: boolean
          triagem_ativa: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alerta_horas?: number
          id?: boolean
          normas_texto?: string
          termo_ativo?: boolean
          triagem_ativa?: boolean
          updated_at?: string
        }
        Update: {
          alerta_horas?: number
          id?: boolean
          normas_texto?: string
          termo_ativo?: boolean
          triagem_ativa?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      diagnosticos_enfermagem: {
        Row: {
          ano: number
          assinatura_enfermeira: string | null
          created_at: string
          diagnosticos: string[]
          id: string
          mes: number
          outros_texto: string | null
          residente_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ano: number
          assinatura_enfermeira?: string | null
          created_at?: string
          diagnosticos?: string[]
          id?: string
          mes: number
          outros_texto?: string | null
          residente_id: string
          updated_at?: string
        }
        Update: {
          ano?: number
          assinatura_enfermeira?: string | null
          created_at?: string
          diagnosticos?: string[]
          id?: string
          mes?: number
          outros_texto?: string | null
          residente_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "diagnosticos_enfermagem_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      escala_afastamentos: {
        Row: {
          colaborador_id: string
          created_at: string
          criado_por: string | null
          data_fim: string
          data_inicio: string
          id: string
          observacoes: string | null
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          colaborador_id: string
          created_at?: string
          criado_por?: string | null
          data_fim: string
          data_inicio: string
          id?: string
          observacoes?: string | null
          tipo?: string
          updated_at?: string
        }
        Update: {
          colaborador_id?: string
          created_at?: string
          criado_por?: string | null
          data_fim?: string
          data_inicio?: string
          id?: string
          observacoes?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "escala_afastamentos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      escala_config: {
        Row: {
          id: boolean
          interjornada_horas: number
          limite_horas_mensal: number
          min_manha: number
          min_noite: number
          min_tarde: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          interjornada_horas?: number
          limite_horas_mensal?: number
          min_manha?: number
          min_noite?: number
          min_tarde?: number
          updated_at?: string
        }
        Update: {
          id?: boolean
          interjornada_horas?: number
          limite_horas_mensal?: number
          min_manha?: number
          min_noite?: number
          min_tarde?: number
          updated_at?: string
        }
        Relationships: []
      }
      escala_historico: {
        Row: {
          acao: string
          created_at: string
          detalhes: NonNullable<Json>
          id: string
          turno_id: string | null
          user_id: string | null
          user_nome: string | null
        }
        ComputedFields: never
        Insert: {
          acao: string
          created_at?: string
          detalhes?: NonNullable<Json>
          id?: string
          turno_id?: string | null
          user_id?: string | null
          user_nome?: string | null
        }
        Update: {
          acao?: string
          created_at?: string
          detalhes?: NonNullable<Json>
          id?: string
          turno_id?: string | null
          user_id?: string | null
          user_nome?: string | null
        }
        Relationships: []
      }
      escala_turnos: {
        Row: {
          cargo: string | null
          colaborador_id: string
          colaborador_nome: string | null
          created_at: string
          criado_por: string | null
          data: string
          hora_fim: string
          hora_inicio: string
          id: string
          observacoes: string | null
          setor: string
          status: string
          tipo_escala: string
          turno: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cargo?: string | null
          colaborador_id: string
          colaborador_nome?: string | null
          created_at?: string
          criado_por?: string | null
          data: string
          hora_fim: string
          hora_inicio: string
          id?: string
          observacoes?: string | null
          setor?: string
          status?: string
          tipo_escala?: string
          turno?: string
          updated_at?: string
        }
        Update: {
          cargo?: string | null
          colaborador_id?: string
          colaborador_nome?: string | null
          created_at?: string
          criado_por?: string | null
          data?: string
          hora_fim?: string
          hora_inicio?: string
          id?: string
          observacoes?: string | null
          setor?: string
          status?: string
          tipo_escala?: string
          turno?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "escala_turnos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      evolucoes_multi: {
        Row: {
          anexos: NonNullable<Json>
          assinatura: string | null
          autor_id: string
          autor_nome: string
          categoria: string
          conselho_numero: string | null
          created_at: string
          editado_em: string | null
          id: string
          residente_id: string
          texto: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anexos?: NonNullable<Json>
          assinatura?: string | null
          autor_id: string
          autor_nome?: string
          categoria: string
          conselho_numero?: string | null
          created_at?: string
          editado_em?: string | null
          id?: string
          residente_id: string
          texto: string
          updated_at?: string
        }
        Update: {
          anexos?: NonNullable<Json>
          assinatura?: string | null
          autor_id?: string
          autor_nome?: string
          categoria?: string
          conselho_numero?: string | null
          created_at?: string
          editado_em?: string | null
          id?: string
          residente_id?: string
          texto?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "evolucoes_multi_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      familia_residente: {
        Row: {
          id: string
          parentesco: string | null
          residente_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          parentesco?: string | null
          residente_id: string
          user_id: string
        }
        Update: {
          id?: string
          parentesco?: string | null
          residente_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "familia_residente_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_abatimentos: {
        Row: {
          cobranca_id: string
          correcao_centavos: number
          criado_em: string
          criado_por: string | null
          data: string
          id: string
          juros_centavos: number
          motivo: string
          multa_centavos: number
        }
        ComputedFields: never
        Insert: {
          cobranca_id: string
          correcao_centavos?: number
          criado_em?: string
          criado_por?: string | null
          data: string
          id?: string
          juros_centavos?: number
          motivo: string
          multa_centavos?: number
        }
        Update: {
          cobranca_id?: string
          correcao_centavos?: number
          criado_em?: string
          criado_por?: string | null
          data?: string
          id?: string
          juros_centavos?: number
          motivo?: string
          multa_centavos?: number
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_abatimentos_cobranca_id_fkey"
            columns: ["cobranca_id"]
            isOneToOne: false
            referencedRelation: "financeiro_cobrancas"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_acessos: {
        Row: {
          atualizado_em: string
          concedido_por: string | null
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          concedido_por?: string | null
          usuario_id: string
        }
        Update: {
          atualizado_em?: string
          concedido_por?: string | null
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_acessos_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_alocacoes: {
        Row: {
          cobranca_id: string
          correcao_centavos: number
          id: string
          juros_centavos: number
          multa_centavos: number
          pagamento_id: string
          principal_centavos: number
        }
        ComputedFields: never
        Insert: {
          cobranca_id: string
          correcao_centavos?: number
          id?: string
          juros_centavos?: number
          multa_centavos?: number
          pagamento_id: string
          principal_centavos?: number
        }
        Update: {
          cobranca_id?: string
          correcao_centavos?: number
          id?: string
          juros_centavos?: number
          multa_centavos?: number
          pagamento_id?: string
          principal_centavos?: number
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_alocacoes_cobranca_id_fkey"
            columns: ["cobranca_id"]
            isOneToOne: false
            referencedRelation: "financeiro_cobrancas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_alocacoes_pagamento_id_fkey"
            columns: ["pagamento_id"]
            isOneToOne: false
            referencedRelation: "financeiro_pagamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_auditoria: {
        Row: {
          acao: string
          antes: Json | null
          criado_em: string
          depois: Json | null
          entidade: string
          entidade_id: string | null
          id: string
          usuario_id: string | null
          usuario_nome: string
        }
        ComputedFields: never
        Insert: {
          acao: string
          antes?: Json | null
          criado_em?: string
          depois?: Json | null
          entidade: string
          entidade_id?: string | null
          id?: string
          usuario_id?: string | null
          usuario_nome: string
        }
        Update: {
          acao?: string
          antes?: Json | null
          criado_em?: string
          depois?: Json | null
          entidade?: string
          entidade_id?: string | null
          id?: string
          usuario_id?: string | null
          usuario_nome?: string
        }
        Relationships: []
      }
      financeiro_cadastros: {
        Row: {
          atualizado_em: string
          dia_vencimento: number
          forma_preferencial: string
          gateway_cliente_id: string | null
          mensalidade_centavos: number
          residente_id: string
          responsavel_bairro: string | null
          responsavel_cep: string | null
          responsavel_cidade: string | null
          responsavel_complemento: string | null
          responsavel_cpf_cnpj: string | null
          responsavel_email: string | null
          responsavel_logradouro: string | null
          responsavel_nome: string
          responsavel_numero: string | null
          responsavel_telefone: string
          responsavel_uf: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          dia_vencimento: number
          forma_preferencial?: string
          gateway_cliente_id?: string | null
          mensalidade_centavos: number
          residente_id: string
          responsavel_bairro?: string | null
          responsavel_cep?: string | null
          responsavel_cidade?: string | null
          responsavel_complemento?: string | null
          responsavel_cpf_cnpj?: string | null
          responsavel_email?: string | null
          responsavel_logradouro?: string | null
          responsavel_nome: string
          responsavel_numero?: string | null
          responsavel_telefone?: string
          responsavel_uf?: string | null
        }
        Update: {
          atualizado_em?: string
          dia_vencimento?: number
          forma_preferencial?: string
          gateway_cliente_id?: string | null
          mensalidade_centavos?: number
          residente_id?: string
          responsavel_bairro?: string | null
          responsavel_cep?: string | null
          responsavel_cidade?: string | null
          responsavel_complemento?: string | null
          responsavel_cpf_cnpj?: string | null
          responsavel_email?: string | null
          responsavel_logradouro?: string | null
          responsavel_nome?: string
          responsavel_numero?: string | null
          responsavel_telefone?: string
          responsavel_uf?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_cadastros_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: true
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_caixa: {
        Row: {
          atualizado_em: string
          atualizado_por: string | null
          data: string
          fechado: boolean
          motivo: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          atualizado_por?: string | null
          data: string
          fechado?: boolean
          motivo?: string
        }
        Update: {
          atualizado_em?: string
          atualizado_por?: string | null
          data?: string
          fechado?: boolean
          motivo?: string
        }
        Relationships: []
      }
      financeiro_catalogo: {
        Row: {
          ativo: boolean
          atualizado_em: string
          categoria: string
          id: string
          nome: string
          unidade: string
          valor_centavos: number
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          atualizado_em?: string
          categoria: string
          id?: string
          nome: string
          unidade?: string
          valor_centavos: number
        }
        Update: {
          ativo?: boolean
          atualizado_em?: string
          categoria?: string
          id?: string
          nome?: string
          unidade?: string
          valor_centavos?: number
        }
        Relationships: []
      }
      financeiro_cobrancas: {
        Row: {
          ajuste_centavos: number
          cancelada: boolean
          carencia: number
          competencia: string
          correcao_bp: number
          criado_em: string
          criado_por: string | null
          descricao: string
          emissao: string
          id: string
          juros_bp: number
          motivo_cancelamento: string | null
          multa_bp: number
          observacoes: string
          residente_id: string
          tipo: string
          valor_centavos: number
          vencimento: string
        }
        ComputedFields: never
        Insert: {
          ajuste_centavos?: number
          cancelada?: boolean
          carencia: number
          competencia: string
          correcao_bp?: number
          criado_em?: string
          criado_por?: string | null
          descricao: string
          emissao: string
          id?: string
          juros_bp: number
          motivo_cancelamento?: string | null
          multa_bp: number
          observacoes?: string
          residente_id: string
          tipo: string
          valor_centavos?: number
          vencimento: string
        }
        Update: {
          ajuste_centavos?: number
          cancelada?: boolean
          carencia?: number
          competencia?: string
          correcao_bp?: number
          criado_em?: string
          criado_por?: string | null
          descricao?: string
          emissao?: string
          id?: string
          juros_bp?: number
          motivo_cancelamento?: string | null
          multa_bp?: number
          observacoes?: string
          residente_id?: string
          tipo?: string
          valor_centavos?: number
          vencimento?: string
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_cobrancas_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_config: {
        Row: {
          alerta_dias: number
          atualizado_em: string
          automatico: boolean
          carencia: number
          correcao_bp: number
          extras_agrupados: boolean
          extras_dia: number | null
          gateway_ambiente: string
          gateway_ativo: boolean
          id: boolean
          inadimplencia_dias: number
          juros_bp: number
          mensagem: string
          mensagem_fatura: string
          multa_bp: number
        }
        ComputedFields: never
        Insert: {
          alerta_dias?: number
          atualizado_em?: string
          automatico?: boolean
          carencia?: number
          correcao_bp?: number
          extras_agrupados?: boolean
          extras_dia?: number | null
          gateway_ambiente?: string
          gateway_ativo?: boolean
          id?: boolean
          inadimplencia_dias?: number
          juros_bp?: number
          mensagem?: string
          mensagem_fatura?: string
          multa_bp?: number
        }
        Update: {
          alerta_dias?: number
          atualizado_em?: string
          automatico?: boolean
          carencia?: number
          correcao_bp?: number
          extras_agrupados?: boolean
          extras_dia?: number | null
          gateway_ambiente?: string
          gateway_ativo?: boolean
          id?: boolean
          inadimplencia_dias?: number
          juros_bp?: number
          mensagem?: string
          mensagem_fatura?: string
          multa_bp?: number
        }
        Relationships: []
      }
      financeiro_contatos: {
        Row: {
          cobranca_id: string
          criado_em: string
          criado_por: string | null
          forma: string
          id: string
          observacao: string
          promessa_data: string | null
        }
        ComputedFields: never
        Insert: {
          cobranca_id: string
          criado_em?: string
          criado_por?: string | null
          forma: string
          id?: string
          observacao?: string
          promessa_data?: string | null
        }
        Update: {
          cobranca_id?: string
          criado_em?: string
          criado_por?: string | null
          forma?: string
          id?: string
          observacao?: string
          promessa_data?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_contatos_cobranca_id_fkey"
            columns: ["cobranca_id"]
            isOneToOne: false
            referencedRelation: "financeiro_cobrancas"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_fatura_cobrancas: {
        Row: {
          cobranca_id: string
          fatura_id: string
        }
        ComputedFields: never
        Insert: {
          cobranca_id: string
          fatura_id: string
        }
        Update: {
          cobranca_id?: string
          fatura_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_fatura_cobrancas_cobranca_id_fkey"
            columns: ["cobranca_id"]
            isOneToOne: false
            referencedRelation: "financeiro_cobrancas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_fatura_cobrancas_fatura_id_fkey"
            columns: ["fatura_id"]
            isOneToOne: false
            referencedRelation: "financeiro_faturas"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_faturas: {
        Row: {
          atualizado_em: string
          criado_em: string
          criado_por: string | null
          data_pagamento: string | null
          forma: string
          gateway_cliente_id: string | null
          gateway_cobranca_id: string | null
          id: string
          linha_digitavel: string | null
          link: string | null
          observacoes: string
          pagador_cpf_cnpj: string
          pagador_nome: string
          pix_copia_cola: string | null
          status: string
          tarifa_centavos: number | null
          valor_centavos: number
          valor_recebido_centavos: number | null
          vencimento: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          criado_em?: string
          criado_por?: string | null
          data_pagamento?: string | null
          forma: string
          gateway_cliente_id?: string | null
          gateway_cobranca_id?: string | null
          id?: string
          linha_digitavel?: string | null
          link?: string | null
          observacoes?: string
          pagador_cpf_cnpj: string
          pagador_nome: string
          pix_copia_cola?: string | null
          status?: string
          tarifa_centavos?: number | null
          valor_centavos: number
          valor_recebido_centavos?: number | null
          vencimento: string
        }
        Update: {
          atualizado_em?: string
          criado_em?: string
          criado_por?: string | null
          data_pagamento?: string | null
          forma?: string
          gateway_cliente_id?: string | null
          gateway_cobranca_id?: string | null
          id?: string
          linha_digitavel?: string | null
          link?: string | null
          observacoes?: string
          pagador_cpf_cnpj?: string
          pagador_nome?: string
          pix_copia_cola?: string | null
          status?: string
          tarifa_centavos?: number | null
          valor_centavos?: number
          valor_recebido_centavos?: number | null
          vencimento?: string
        }
        Relationships: []
      }
      financeiro_gateway_eventos: {
        Row: {
          criado_em: string
          erro: string | null
          evento_id: string
          id: string
          payload: NonNullable<Json>
          processado: boolean
          tipo: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          erro?: string | null
          evento_id: string
          id?: string
          payload: NonNullable<Json>
          processado?: boolean
          tipo: string
        }
        Update: {
          criado_em?: string
          erro?: string | null
          evento_id?: string
          id?: string
          payload?: NonNullable<Json>
          processado?: boolean
          tipo?: string
        }
        Relationships: []
      }
      financeiro_itens: {
        Row: {
          catalogo_id: string | null
          categoria: string
          cobranca_id: string
          data_consumo: string
          descricao: string
          id: string
          quantidade: number
          total_centavos: number
          unidade: string
          valor_unitario_centavos: number
        }
        ComputedFields: never
        Insert: {
          catalogo_id?: string | null
          categoria: string
          cobranca_id: string
          data_consumo: string
          descricao: string
          id?: string
          quantidade: number
          total_centavos: number
          unidade: string
          valor_unitario_centavos: number
        }
        Update: {
          catalogo_id?: string | null
          categoria?: string
          cobranca_id?: string
          data_consumo?: string
          descricao?: string
          id?: string
          quantidade?: number
          total_centavos?: number
          unidade?: string
          valor_unitario_centavos?: number
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_itens_catalogo_id_fkey"
            columns: ["catalogo_id"]
            isOneToOne: false
            referencedRelation: "financeiro_catalogo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_itens_cobranca_id_fkey"
            columns: ["cobranca_id"]
            isOneToOne: false
            referencedRelation: "financeiro_cobrancas"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_operacoes: {
        Row: {
          acao: string
          criado_em: string
          id: string
          resposta: NonNullable<Json>
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          acao: string
          criado_em?: string
          id: string
          resposta: NonNullable<Json>
          usuario_id: string
        }
        Update: {
          acao?: string
          criado_em?: string
          id?: string
          resposta?: NonNullable<Json>
          usuario_id?: string
        }
        Relationships: []
      }
      financeiro_pagamentos: {
        Row: {
          comprovante_path: string | null
          criado_em: string
          criado_por: string | null
          data: string
          estornado: boolean
          fatura_id: string | null
          fonte_credito: string | null
          forma: string
          id: string
          motivo_estorno: string | null
          observacoes: string
          residente_id: string
          valor_centavos: number
        }
        ComputedFields: never
        Insert: {
          comprovante_path?: string | null
          criado_em?: string
          criado_por?: string | null
          data: string
          estornado?: boolean
          fatura_id?: string | null
          fonte_credito?: string | null
          forma: string
          id?: string
          motivo_estorno?: string | null
          observacoes?: string
          residente_id: string
          valor_centavos: number
        }
        Update: {
          comprovante_path?: string | null
          criado_em?: string
          criado_por?: string | null
          data?: string
          estornado?: boolean
          fatura_id?: string | null
          fonte_credito?: string | null
          forma?: string
          id?: string
          motivo_estorno?: string | null
          observacoes?: string
          residente_id?: string
          valor_centavos?: number
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_pagamentos_fatura_id_fkey"
            columns: ["fatura_id"]
            isOneToOne: false
            referencedRelation: "financeiro_faturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_pagamentos_fonte_credito_fkey"
            columns: ["fonte_credito"]
            isOneToOne: false
            referencedRelation: "financeiro_pagamentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financeiro_pagamentos_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      incidentes: {
        Row: {
          acao_tomada: string | null
          descricao: string
          id: string
          ocorrido_em: string
          registrado_por: string | null
          residente_id: string
          resolvido: boolean
          severidade: Database["public"]["Enums"]["incident_severity"]
          tipo: string
        }
        ComputedFields: never
        Insert: {
          acao_tomada?: string | null
          descricao: string
          id?: string
          ocorrido_em?: string
          registrado_por?: string | null
          residente_id: string
          resolvido?: boolean
          severidade?: Database["public"]["Enums"]["incident_severity"]
          tipo: string
        }
        Update: {
          acao_tomada?: string | null
          descricao?: string
          id?: string
          ocorrido_em?: string
          registrado_por?: string | null
          residente_id?: string
          resolvido?: boolean
          severidade?: Database["public"]["Enums"]["incident_severity"]
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "incidentes_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      medicamentos: {
        Row: {
          ativo: boolean
          created_at: string
          data_fim: string | null
          data_inicio: string | null
          dias_do_mes: NonNullable<Json>
          dias_semana: string[]
          dosagem: string
          duracao_tipo: string
          horarios: string[]
          id: string
          nome: string
          numero: number | null
          numero_dias: number | null
          observacoes: string | null
          prescricao_id: string | null
          residente_id: string
          se_necessario: boolean
          status: string
          suspenso_em: string | null
          suspenso_por: string | null
          turnos: string[]
          via: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          data_fim?: string | null
          data_inicio?: string | null
          dias_do_mes?: NonNullable<Json>
          dias_semana?: string[]
          dosagem: string
          duracao_tipo?: string
          horarios?: string[]
          id?: string
          nome: string
          numero?: number | null
          numero_dias?: number | null
          observacoes?: string | null
          prescricao_id?: string | null
          residente_id: string
          se_necessario?: boolean
          status?: string
          suspenso_em?: string | null
          suspenso_por?: string | null
          turnos?: string[]
          via?: string | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          data_fim?: string | null
          data_inicio?: string | null
          dias_do_mes?: NonNullable<Json>
          dias_semana?: string[]
          dosagem?: string
          duracao_tipo?: string
          horarios?: string[]
          id?: string
          nome?: string
          numero?: number | null
          numero_dias?: number | null
          observacoes?: string | null
          prescricao_id?: string | null
          residente_id?: string
          se_necessario?: boolean
          status?: string
          suspenso_em?: string | null
          suspenso_por?: string | null
          turnos?: string[]
          via?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "medicamentos_prescricao_id_fkey"
            columns: ["prescricao_id"]
            isOneToOne: false
            referencedRelation: "prescricoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medicamentos_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      medicamentos_base: {
        Row: {
          apresentacao: string | null
          created_at: string
          criado_por: string | null
          embalagem: string | null
          forma_farmaceutica: string | null
          id: string
          laboratorio: string | null
          nome_comercial: string
          origem: string
          principio_ativo: string | null
        }
        ComputedFields: never
        Insert: {
          apresentacao?: string | null
          created_at?: string
          criado_por?: string | null
          embalagem?: string | null
          forma_farmaceutica?: string | null
          id?: string
          laboratorio?: string | null
          nome_comercial: string
          origem?: string
          principio_ativo?: string | null
        }
        Update: {
          apresentacao?: string | null
          created_at?: string
          criado_por?: string | null
          embalagem?: string | null
          forma_farmaceutica?: string | null
          id?: string
          laboratorio?: string | null
          nome_comercial?: string
          origem?: string
          principio_ativo?: string | null
        }
        Relationships: []
      }
      plano_cuidados: {
        Row: {
          ativo: boolean
          created_at: string
          descricao: string
          id: string
          numero: number
          residente_id: string | null
          turnos_aplicaveis: Database["public"]["Enums"]["shift"][]
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          descricao: string
          id?: string
          numero: number
          residente_id?: string | null
          turnos_aplicaveis?: Database["public"]["Enums"]["shift"][]
        }
        Update: {
          ativo?: boolean
          created_at?: string
          descricao?: string
          id?: string
          numero?: number
          residente_id?: string | null
          turnos_aplicaveis?: Database["public"]["Enums"]["shift"][]
        }
        Relationships: [
          {
            foreignKeyName: "plano_cuidados_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      prescricoes: {
        Row: {
          alergias: string | null
          andar: string | null
          ano: number
          created_at: string
          crm: string | null
          hd: string | null
          id: string
          medico_nome: string | null
          mes: number
          residente_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alergias?: string | null
          andar?: string | null
          ano: number
          created_at?: string
          crm?: string | null
          hd?: string | null
          id?: string
          medico_nome?: string | null
          mes: number
          residente_id: string
          updated_at?: string
        }
        Update: {
          alergias?: string | null
          andar?: string | null
          ano?: number
          created_at?: string
          crm?: string | null
          hd?: string | null
          id?: string
          medico_nome?: string | null
          mes?: number
          residente_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "prescricoes_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      produtos_fraldas: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          marca_sugerida: string | null
          nome_produto: string
          ordem: number
          tipo_sugerido: Database["public"]["Enums"]["tipo_fralda"]
          unidades_padrao_por_pacote: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          marca_sugerida?: string | null
          nome_produto: string
          ordem?: number
          tipo_sugerido?: Database["public"]["Enums"]["tipo_fralda"]
          unidades_padrao_por_pacote: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          marca_sugerida?: string | null
          nome_produto?: string
          ordem?: number
          tipo_sugerido?: Database["public"]["Enums"]["tipo_fralda"]
          unidades_padrao_por_pacote?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          aprovado: boolean
          aprovado_em: string | null
          aprovado_por: string | null
          categoria_assinatura: string | null
          celular: string | null
          conselho_uf: string | null
          created_at: string
          email: string | null
          full_name: string
          funcao: string | null
          id: string
          na_escala: boolean
          pin_hash: string | null
          registro_profissional: string | null
          status_aprovacao: string
        }
        ComputedFields: never
        Insert: {
          aprovado?: boolean
          aprovado_em?: string | null
          aprovado_por?: string | null
          categoria_assinatura?: string | null
          celular?: string | null
          conselho_uf?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          funcao?: string | null
          id: string
          na_escala?: boolean
          pin_hash?: string | null
          registro_profissional?: string | null
          status_aprovacao?: string
        }
        Update: {
          aprovado?: boolean
          aprovado_em?: string | null
          aprovado_por?: string | null
          categoria_assinatura?: string | null
          celular?: string | null
          conselho_uf?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          funcao?: string | null
          id?: string
          na_escala?: boolean
          pin_hash?: string | null
          registro_profissional?: string | null
          status_aprovacao?: string
        }
        Relationships: []
      }
      quartos: {
        Row: {
          ala: string | null
          capacidade: number
          created_at: string
          id: string
          numero: string
          observacoes: string | null
          status: Database["public"]["Enums"]["room_status"]
        }
        ComputedFields: never
        Insert: {
          ala?: string | null
          capacidade?: number
          created_at?: string
          id?: string
          numero: string
          observacoes?: string | null
          status?: Database["public"]["Enums"]["room_status"]
        }
        Update: {
          ala?: string | null
          capacidade?: number
          created_at?: string
          id?: string
          numero?: string
          observacoes?: string | null
          status?: Database["public"]["Enums"]["room_status"]
        }
        Relationships: []
      }
      recebimentos_fraldas: {
        Row: {
          criado_em: string
          data_entrega: string
          forma_entrega: Database["public"]["Enums"]["forma_entrega_fralda"]
          id: string
          nome_familiar: string | null
          nome_fornecedor: string | null
          observacoes: string | null
          origem_correios:
            | Database["public"]["Enums"]["origem_correios_fralda"]
            | null
          recebido_por: string
          registrado_por: string | null
          residente_id: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          data_entrega?: string
          forma_entrega: Database["public"]["Enums"]["forma_entrega_fralda"]
          id?: string
          nome_familiar?: string | null
          nome_fornecedor?: string | null
          observacoes?: string | null
          origem_correios?:
            | Database["public"]["Enums"]["origem_correios_fralda"]
            | null
          recebido_por: string
          registrado_por?: string | null
          residente_id: string
        }
        Update: {
          criado_em?: string
          data_entrega?: string
          forma_entrega?: Database["public"]["Enums"]["forma_entrega_fralda"]
          id?: string
          nome_familiar?: string | null
          nome_fornecedor?: string | null
          observacoes?: string | null
          origem_correios?:
            | Database["public"]["Enums"]["origem_correios_fralda"]
            | null
          recebido_por?: string
          registrado_por?: string | null
          residente_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recebimentos_fraldas_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      recebimentos_fraldas_itens: {
        Row: {
          created_at: string
          id: string
          marca: string
          produto: string | null
          quantidade_fardos: number
          recebimento_id: string
          tipo: Database["public"]["Enums"]["tipo_fralda"]
          total_unidades: number | null
          unidades_por_fardo: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          marca: string
          produto?: string | null
          quantidade_fardos?: number
          recebimento_id: string
          tipo: Database["public"]["Enums"]["tipo_fralda"]
          total_unidades?: never
          unidades_por_fardo?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          marca?: string
          produto?: string | null
          quantidade_fardos?: number
          recebimento_id?: string
          tipo?: Database["public"]["Enums"]["tipo_fralda"]
          total_unidades?: never
          unidades_por_fardo?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recebimentos_fraldas_itens_recebimento_id_fkey"
            columns: ["recebimento_id"]
            isOneToOne: false
            referencedRelation: "recebimentos_fraldas"
            referencedColumns: ["id"]
          },
        ]
      }
      recebimentos_itens: {
        Row: {
          criado_em: string
          data_recebimento: string
          id: string
          nome_convenio: string | null
          nome_familiar: string | null
          nome_fornecedor: string | null
          observacoes: string | null
          origem: Database["public"]["Enums"]["origem_recebimento_item"]
          origem_correios:
            | Database["public"]["Enums"]["origem_correios_fralda"]
            | null
          origem_outro_texto: string | null
          recebido_por: string
          registrado_por: string | null
          residente_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          data_recebimento?: string
          id?: string
          nome_convenio?: string | null
          nome_familiar?: string | null
          nome_fornecedor?: string | null
          observacoes?: string | null
          origem: Database["public"]["Enums"]["origem_recebimento_item"]
          origem_correios?:
            | Database["public"]["Enums"]["origem_correios_fralda"]
            | null
          origem_outro_texto?: string | null
          recebido_por: string
          registrado_por?: string | null
          residente_id: string
          updated_at?: string
        }
        Update: {
          criado_em?: string
          data_recebimento?: string
          id?: string
          nome_convenio?: string | null
          nome_familiar?: string | null
          nome_fornecedor?: string | null
          observacoes?: string | null
          origem?: Database["public"]["Enums"]["origem_recebimento_item"]
          origem_correios?:
            | Database["public"]["Enums"]["origem_correios_fralda"]
            | null
          origem_outro_texto?: string | null
          recebido_por?: string
          registrado_por?: string | null
          residente_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recebimentos_itens_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      recebimentos_itens_detalhe: {
        Row: {
          categoria: Database["public"]["Enums"]["categoria_item_recebido"]
          created_at: string
          data_prevista_retirada: string | null
          data_retirada: string | null
          descricao: string
          id: string
          numero_serie: string | null
          quantidade: number
          recebimento_id: string
          retirada_id: string | null
          status_posse: Database["public"]["Enums"]["status_posse_item"]
          tipo_posse: Database["public"]["Enums"]["tipo_posse_item"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categoria?: Database["public"]["Enums"]["categoria_item_recebido"]
          created_at?: string
          data_prevista_retirada?: string | null
          data_retirada?: string | null
          descricao: string
          id?: string
          numero_serie?: string | null
          quantidade?: number
          recebimento_id: string
          retirada_id?: string | null
          status_posse?: Database["public"]["Enums"]["status_posse_item"]
          tipo_posse?: Database["public"]["Enums"]["tipo_posse_item"]
          updated_at?: string
        }
        Update: {
          categoria?: Database["public"]["Enums"]["categoria_item_recebido"]
          created_at?: string
          data_prevista_retirada?: string | null
          data_retirada?: string | null
          descricao?: string
          id?: string
          numero_serie?: string | null
          quantidade?: number
          recebimento_id?: string
          retirada_id?: string | null
          status_posse?: Database["public"]["Enums"]["status_posse_item"]
          tipo_posse?: Database["public"]["Enums"]["tipo_posse_item"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recebimentos_itens_detalhe_recebimento_id_fkey"
            columns: ["recebimento_id"]
            isOneToOne: false
            referencedRelation: "recebimentos_itens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recebimentos_itens_detalhe_retirada_id_fkey"
            columns: ["retirada_id"]
            isOneToOne: false
            referencedRelation: "retiradas_itens"
            referencedColumns: ["id"]
          },
        ]
      }
      receituario_itens: {
        Row: {
          apresentacao: string | null
          created_at: string
          data_inicio: string | null
          duracao_tipo: string
          forma_farmaceutica: string | null
          id: string
          laboratorio: string | null
          nome_medicamento: string
          numero_dias: number | null
          ordem: number
          orientacoes: string | null
          posologia: string | null
          principio_ativo: string | null
          quantidade_dispensar: string | null
          receituario_id: string
          se_necessario: boolean
          turnos: string[]
          via: string | null
        }
        ComputedFields: never
        Insert: {
          apresentacao?: string | null
          created_at?: string
          data_inicio?: string | null
          duracao_tipo?: string
          forma_farmaceutica?: string | null
          id?: string
          laboratorio?: string | null
          nome_medicamento: string
          numero_dias?: number | null
          ordem?: number
          orientacoes?: string | null
          posologia?: string | null
          principio_ativo?: string | null
          quantidade_dispensar?: string | null
          receituario_id: string
          se_necessario?: boolean
          turnos?: string[]
          via?: string | null
        }
        Update: {
          apresentacao?: string | null
          created_at?: string
          data_inicio?: string | null
          duracao_tipo?: string
          forma_farmaceutica?: string | null
          id?: string
          laboratorio?: string | null
          nome_medicamento?: string
          numero_dias?: number | null
          ordem?: number
          orientacoes?: string | null
          posologia?: string | null
          principio_ativo?: string | null
          quantidade_dispensar?: string | null
          receituario_id?: string
          se_necessario?: boolean
          turnos?: string[]
          via?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "receituario_itens_receituario_id_fkey"
            columns: ["receituario_id"]
            isOneToOne: false
            referencedRelation: "receituarios"
            referencedColumns: ["id"]
          },
        ]
      }
      receituarios: {
        Row: {
          created_at: string
          data_emissao: string
          id: string
          medico_conselho: string | null
          medico_id: string | null
          medico_nome: string
          medico_uf: string | null
          observacoes: string | null
          residente_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_emissao?: string
          id?: string
          medico_conselho?: string | null
          medico_id?: string | null
          medico_nome: string
          medico_uf?: string | null
          observacoes?: string | null
          residente_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          data_emissao?: string
          id?: string
          medico_conselho?: string | null
          medico_id?: string | null
          medico_nome?: string
          medico_uf?: string | null
          observacoes?: string | null
          residente_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "receituarios_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      registros_cuidados: {
        Row: {
          created_at: string
          cuidado_id: string
          data: string
          feito_em: string
          id: string
          observacao: string | null
          residente_id: string
          responsavel_id: string | null
          responsavel_nome: string | null
          turno: Database["public"]["Enums"]["shift"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cuidado_id: string
          data: string
          feito_em?: string
          id?: string
          observacao?: string | null
          residente_id: string
          responsavel_id?: string | null
          responsavel_nome?: string | null
          turno: Database["public"]["Enums"]["shift"]
        }
        Update: {
          created_at?: string
          cuidado_id?: string
          data?: string
          feito_em?: string
          id?: string
          observacao?: string | null
          residente_id?: string
          responsavel_id?: string | null
          responsavel_nome?: string | null
          turno?: Database["public"]["Enums"]["shift"]
        }
        Relationships: [
          {
            foreignKeyName: "registros_cuidados_cuidado_id_fkey"
            columns: ["cuidado_id"]
            isOneToOne: false
            referencedRelation: "plano_cuidados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registros_cuidados_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      residentes: {
        Row: {
          alergias: string | null
          altura_cm: number | null
          ativo: boolean
          contato_emergencia_nome: string | null
          contato_emergencia_telefone: string | null
          contatos: string | null
          convenio: string | null
          cpf: string | null
          created_at: string
          data_admissao: string | null
          data_nascimento: string | null
          data_rescisao_contrato: string | null
          dias_alerta_sem_visita: number | null
          dieta: string | null
          endereco_bairro: string | null
          endereco_cep: string | null
          endereco_cidade: string | null
          endereco_complemento: string | null
          endereco_estado: string | null
          endereco_logradouro: string | null
          endereco_numero: string | null
          estado_civil: string | null
          foto_url: string | null
          historico_medico: string | null
          id: string
          instituicao_destino: string | null
          motivo_rescisao: string | null
          nome_completo: string
          numero_filhos_vivos: number | null
          observacoes: string | null
          observacoes_rescisao: string | null
          origem_procedencia: string | null
          origem_procedencia_instituicao: string | null
          peso_kg: number | null
          quarto_id: string | null
          responsavel_principal_nome: string | null
          responsavel_principal_parentesco: string | null
          responsavel_principal_parentesco_outro: string | null
          responsavel_principal_telefone: string | null
          rg: string | null
          status: Database["public"]["Enums"]["resident_status"]
        }
        ComputedFields: never
        Insert: {
          alergias?: string | null
          altura_cm?: number | null
          ativo?: boolean
          contato_emergencia_nome?: string | null
          contato_emergencia_telefone?: string | null
          contatos?: string | null
          convenio?: string | null
          cpf?: string | null
          created_at?: string
          data_admissao?: string | null
          data_nascimento?: string | null
          data_rescisao_contrato?: string | null
          dias_alerta_sem_visita?: number | null
          dieta?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_logradouro?: string | null
          endereco_numero?: string | null
          estado_civil?: string | null
          foto_url?: string | null
          historico_medico?: string | null
          id?: string
          instituicao_destino?: string | null
          motivo_rescisao?: string | null
          nome_completo: string
          numero_filhos_vivos?: number | null
          observacoes?: string | null
          observacoes_rescisao?: string | null
          origem_procedencia?: string | null
          origem_procedencia_instituicao?: string | null
          peso_kg?: number | null
          quarto_id?: string | null
          responsavel_principal_nome?: string | null
          responsavel_principal_parentesco?: string | null
          responsavel_principal_parentesco_outro?: string | null
          responsavel_principal_telefone?: string | null
          rg?: string | null
          status?: Database["public"]["Enums"]["resident_status"]
        }
        Update: {
          alergias?: string | null
          altura_cm?: number | null
          ativo?: boolean
          contato_emergencia_nome?: string | null
          contato_emergencia_telefone?: string | null
          contatos?: string | null
          convenio?: string | null
          cpf?: string | null
          created_at?: string
          data_admissao?: string | null
          data_nascimento?: string | null
          data_rescisao_contrato?: string | null
          dias_alerta_sem_visita?: number | null
          dieta?: string | null
          endereco_bairro?: string | null
          endereco_cep?: string | null
          endereco_cidade?: string | null
          endereco_complemento?: string | null
          endereco_estado?: string | null
          endereco_logradouro?: string | null
          endereco_numero?: string | null
          estado_civil?: string | null
          foto_url?: string | null
          historico_medico?: string | null
          id?: string
          instituicao_destino?: string | null
          motivo_rescisao?: string | null
          nome_completo?: string
          numero_filhos_vivos?: number | null
          observacoes?: string | null
          observacoes_rescisao?: string | null
          origem_procedencia?: string | null
          origem_procedencia_instituicao?: string | null
          peso_kg?: number | null
          quarto_id?: string | null
          responsavel_principal_nome?: string | null
          responsavel_principal_parentesco?: string | null
          responsavel_principal_parentesco_outro?: string | null
          responsavel_principal_telefone?: string | null
          rg?: string | null
          status?: Database["public"]["Enums"]["resident_status"]
        }
        Relationships: [
          {
            foreignKeyName: "residentes_quarto_id_fkey"
            columns: ["quarto_id"]
            isOneToOne: false
            referencedRelation: "quartos"
            referencedColumns: ["id"]
          },
        ]
      }
      retiradas_itens: {
        Row: {
          criado_em: string
          data_retirada: string
          entregue_por: string | null
          entregue_por_nome: string | null
          id: string
          motivo: Database["public"]["Enums"]["motivo_retirada_item"]
          motivo_outro_texto: string | null
          observacoes: string | null
          retirado_por: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          data_retirada?: string
          entregue_por?: string | null
          entregue_por_nome?: string | null
          id?: string
          motivo: Database["public"]["Enums"]["motivo_retirada_item"]
          motivo_outro_texto?: string | null
          observacoes?: string | null
          retirado_por: string
          updated_at?: string
        }
        Update: {
          criado_em?: string
          data_retirada?: string
          entregue_por?: string | null
          entregue_por_nome?: string | null
          id?: string
          motivo?: Database["public"]["Enums"]["motivo_retirada_item"]
          motivo_outro_texto?: string | null
          observacoes?: string | null
          retirado_por?: string
          updated_at?: string
        }
        Relationships: []
      }
      sae_registros: {
        Row: {
          assinatura: string | null
          autor_id: string
          autor_nome: string
          autor_registro: string | null
          created_at: string
          data: string
          evolucao: string | null
          id: string
          motivo_retificacao: string | null
          residente_id: string
          retifica_id: string | null
          secoes: NonNullable<Json>
          turno: Database["public"]["Enums"]["shift"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assinatura?: string | null
          autor_id: string
          autor_nome: string
          autor_registro?: string | null
          created_at?: string
          data?: string
          evolucao?: string | null
          id?: string
          motivo_retificacao?: string | null
          residente_id: string
          retifica_id?: string | null
          secoes?: NonNullable<Json>
          turno: Database["public"]["Enums"]["shift"]
          updated_at?: string
        }
        Update: {
          assinatura?: string | null
          autor_id?: string
          autor_nome?: string
          autor_registro?: string | null
          created_at?: string
          data?: string
          evolucao?: string | null
          id?: string
          motivo_retificacao?: string | null
          residente_id?: string
          retifica_id?: string | null
          secoes?: NonNullable<Json>
          turno?: Database["public"]["Enums"]["shift"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sae_registros_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sae_registros_retifica_id_fkey"
            columns: ["retifica_id"]
            isOneToOne: false
            referencedRelation: "sae_registros"
            referencedColumns: ["id"]
          },
        ]
      }
      saidas_temporarias: {
        Row: {
          acompanhante: string
          created_at: string
          id: string
          motivo: string
          observacoes: string | null
          registrado_por: string | null
          registrado_por_nome: string | null
          residente_id: string
          retorno_em: string | null
          saida_em: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acompanhante: string
          created_at?: string
          id?: string
          motivo: string
          observacoes?: string | null
          registrado_por?: string | null
          registrado_por_nome?: string | null
          residente_id: string
          retorno_em?: string | null
          saida_em: string
          updated_at?: string
        }
        Update: {
          acompanhante?: string
          created_at?: string
          id?: string
          motivo?: string
          observacoes?: string | null
          registrado_por?: string | null
          registrado_por_nome?: string | null
          residente_id?: string
          retorno_em?: string | null
          saida_em?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "saidas_temporarias_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      sinais_vitais: {
        Row: {
          frequencia_cardiaca: number | null
          glicemia: number | null
          id: string
          observacoes: string | null
          peso: number | null
          pressao_diastolica: number | null
          pressao_sistolica: number | null
          registrado_em: string
          registrado_por: string | null
          residente_id: string
          saturacao: number | null
          temperatura: number | null
        }
        ComputedFields: never
        Insert: {
          frequencia_cardiaca?: number | null
          glicemia?: number | null
          id?: string
          observacoes?: string | null
          peso?: number | null
          pressao_diastolica?: number | null
          pressao_sistolica?: number | null
          registrado_em?: string
          registrado_por?: string | null
          residente_id: string
          saturacao?: number | null
          temperatura?: number | null
        }
        Update: {
          frequencia_cardiaca?: number | null
          glicemia?: number | null
          id?: string
          observacoes?: string | null
          peso?: number | null
          pressao_diastolica?: number | null
          pressao_sistolica?: number | null
          registrado_em?: string
          registrado_por?: string | null
          residente_id?: string
          saturacao?: number | null
          temperatura?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sinais_vitais_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      visitantes: {
        Row: {
          created_at: string
          documento: string | null
          grau_parentesco_padrao: string | null
          id: string
          nome: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          documento?: string | null
          grau_parentesco_padrao?: string | null
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          documento?: string | null
          grau_parentesco_padrao?: string | null
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      visitas: {
        Row: {
          assinatura_visitante: string | null
          ciente_normas: boolean
          created_at: string
          data: string
          grau_parentesco: string | null
          horario_entrada: string
          horario_saida: string | null
          id: string
          observacoes: string | null
          recebido_por: string | null
          recebido_por_nome: string | null
          sintomas_gripais: boolean | null
          temperatura: number | null
          updated_at: string
          visitante_id: string
        }
        ComputedFields: never
        Insert: {
          assinatura_visitante?: string | null
          ciente_normas?: boolean
          created_at?: string
          data?: string
          grau_parentesco?: string | null
          horario_entrada?: string
          horario_saida?: string | null
          id?: string
          observacoes?: string | null
          recebido_por?: string | null
          recebido_por_nome?: string | null
          sintomas_gripais?: boolean | null
          temperatura?: number | null
          updated_at?: string
          visitante_id: string
        }
        Update: {
          assinatura_visitante?: string | null
          ciente_normas?: boolean
          created_at?: string
          data?: string
          grau_parentesco?: string | null
          horario_entrada?: string
          horario_saida?: string | null
          id?: string
          observacoes?: string | null
          recebido_por?: string | null
          recebido_por_nome?: string | null
          sintomas_gripais?: boolean | null
          temperatura?: number | null
          updated_at?: string
          visitante_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "visitas_visitante_id_fkey"
            columns: ["visitante_id"]
            isOneToOne: false
            referencedRelation: "visitantes"
            referencedColumns: ["id"]
          },
        ]
      }
      visitas_residentes: {
        Row: {
          created_at: string
          id: string
          residente_id: string
          visita_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          residente_id: string
          visita_id: string
        }
        Update: {
          created_at?: string
          id?: string
          residente_id?: string
          visita_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "visitas_residentes_residente_id_fkey"
            columns: ["residente_id"]
            isOneToOne: false
            referencedRelation: "residentes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "visitas_residentes_visita_id_fkey"
            columns: ["visita_id"]
            isOneToOne: false
            referencedRelation: "visitas"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      alterar_senha_painel: {
        Args: { _atual: string; _nova: string }
        Returns: boolean
      }
      corrigir_recebimento_fraldas: {
        Args: { _dados: Json; _id: string; _itens: Json }
        Returns: undefined
      }
      corrigir_visita_em_andamento: {
        Args: { _dados: Json; _residentes: string[]; _visita_id: string }
        Returns: undefined
      }
      definir_admin: {
        Args: {
          _equipamento?: string
          _ip?: string
          _tornar: boolean
          _user_id: string
        }
        Returns: boolean
      }
      definir_pin_assinatura: { Args: { _pin: string }; Returns: boolean }
      financeiro_contar_alertas: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      financeiro_fatura_operar: {
        Args: { _acao: string; _dados: Json; _operacao: string }
        Returns: Json
      }
      financeiro_operar: {
        Args: { _acao: string; _dados: Json; _operacao: string }
        Returns: Json
      }
      financeiro_previa: {
        Args: { _data: string; _residente: string }
        Returns: Json
      }
      financeiro_resumo: { Args: Record<PropertyKey, never>; Returns: Json }
      financeiro_tem_acesso: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      financeiro_webhook_processar: {
        Args: { _evento_id: string; _payload: Json; _tipo: string }
        Returns: Json
      }
      listar_profissionais: {
        Args: Record<PropertyKey, never>
        Returns: {
          aprovado: boolean
          celular: string
          created_at: string
          email: string
          full_name: string
          funcao: string
          id: string
          na_escala: boolean
          registro_profissional: string
          roles: string[]
          status_aprovacao: string
        }[]
      }
      redefinir_senha_painel: { Args: { _nova: string }; Returns: boolean }
      registrar_assinatura:
        | {
            Args: {
              _documento_id: string
              _documento_ref?: Json
              _documento_tipo: string
              _hash: string
              _metodo?: string
              _pin?: string
            }
            Returns: string
          }
        | {
            Args: {
              _certificado?: Json
              _documento_id: string
              _documento_ref?: Json
              _documento_tipo: string
              _hash: string
              _metodo?: string
              _pin?: string
            }
            Returns: string
          }
      tenho_pin_assinatura: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      verificar_senha_painel: { Args: { _senha: string }; Returns: boolean }
    }
    Enums: {
      app_role:
        | "admin"
        | "gerente"
        | "enfermeiro"
        | "cuidador"
        | "familia"
        | "multiprofissional"
      categoria_item_recebido:
        | "higiene"
        | "equipamento"
        | "material_medico"
        | "outro"
        | "alimento"
      forma_entrega_fralda: "familiar" | "fornecedor" | "correios"
      incident_severity: "leve" | "moderado" | "grave"
      motivo_retirada_item:
        | "fim_contrato"
        | "convenio_solicitou"
        | "troca_equipamento"
        | "obito_saida"
        | "outro"
      origem_correios_fralda: "governo" | "outros"
      origem_recebimento_item:
        | "convenio"
        | "familiar"
        | "fornecedor"
        | "correios"
        | "outro"
      resident_status: "estavel" | "observacao" | "critico"
      room_status: "ocupado" | "vago" | "manutencao"
      shift: "manha" | "tarde" | "noite"
      status_devolucao_item: "em_uso" | "devolvido"
      status_posse_item: "em_uso" | "retirado"
      tipo_fralda: "tradicional" | "calcinha_pant" | "absorvente"
      tipo_posse_item:
        | "aluguel"
        | "emprestimo"
        | "consignacao"
        | "proprio_doacao"
        | "uso_residente"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "gerente",
        "enfermeiro",
        "cuidador",
        "familia",
        "multiprofissional",
      ],
      categoria_item_recebido: [
        "higiene",
        "equipamento",
        "material_medico",
        "outro",
        "alimento",
      ],
      forma_entrega_fralda: ["familiar", "fornecedor", "correios"],
      incident_severity: ["leve", "moderado", "grave"],
      motivo_retirada_item: [
        "fim_contrato",
        "convenio_solicitou",
        "troca_equipamento",
        "obito_saida",
        "outro",
      ],
      origem_correios_fralda: ["governo", "outros"],
      origem_recebimento_item: [
        "convenio",
        "familiar",
        "fornecedor",
        "correios",
        "outro",
      ],
      resident_status: ["estavel", "observacao", "critico"],
      room_status: ["ocupado", "vago", "manutencao"],
      shift: ["manha", "tarde", "noite"],
      status_devolucao_item: ["em_uso", "devolvido"],
      status_posse_item: ["em_uso", "retirado"],
      tipo_fralda: ["tradicional", "calcinha_pant", "absorvente"],
      tipo_posse_item: [
        "aluguel",
        "emprestimo",
        "consignacao",
        "proprio_doacao",
        "uso_residente",
      ],
    },
  },
} as const
