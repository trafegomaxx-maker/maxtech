// Types for Supabase generated from the intended schema (public)
// If you later run codegen, replace this with the generated output.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      clientes: {
        Row: {
          id: string
          nome: string | null
          whatsapp: string | null
          email: string | null
          created_at: string
        }
        Insert: {
          id?: string
          nome?: string | null
          whatsapp?: string | null
          email?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          nome?: string | null
          whatsapp?: string | null
          email?: string | null
          created_at?: string
        }
        Relationships: []
      }
      pedidos: {
        Row: {
          id: string
          cliente_id: string | null
          material: string | null
          formato: string | null
          quantidade: number | null
          frete_servico: string | null
          frete_valor: number | null
          total: number | null
          status: string | null
          tracking_code: string | null
          created_at: string
        }
        Insert: {
          id?: string
          cliente_id?: string | null
          material?: string | null
          formato?: string | null
          quantidade?: number | null
          frete_servico?: string | null
          frete_valor?: number | null
          total?: number | null
          status?: string | null
          tracking_code?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          cliente_id?: string | null
          material?: string | null
          formato?: string | null
          quantidade?: number | null
          frete_servico?: string | null
          frete_valor?: number | null
          total?: number | null
          status?: string | null
          tracking_code?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_cliente_id_fkey"
            columns: ["cliente_id"]
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          }
        ]
      }
      arquivos: {
        Row: {
          id: string
          pedido_id: string | null
          file_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          pedido_id?: string | null
          file_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          pedido_id?: string | null
          file_url?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "arquivos_pedido_id_fkey"
            columns: ["pedido_id"]
            referencedRelation: "pedidos"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
    CompositeTypes: {}
  }
}
