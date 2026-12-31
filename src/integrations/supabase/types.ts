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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      admin_alert_log: {
        Row: {
          alert_type: string
          attempts: number
          channel: string
          created_at: string
          error_reason: string | null
          id: string
          last_attempt_at: string | null
          locality: string | null
          retry_after: string | null
          service: string | null
          status: Database["public"]["Enums"]["alert_status"]
          symptom: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          attempts?: number
          channel?: string
          created_at?: string
          error_reason?: string | null
          id?: string
          last_attempt_at?: string | null
          locality?: string | null
          retry_after?: string | null
          service?: string | null
          status?: Database["public"]["Enums"]["alert_status"]
          symptom?: string | null
          updated_at?: string
        }
        Update: {
          alert_type?: string
          attempts?: number
          channel?: string
          created_at?: string
          error_reason?: string | null
          id?: string
          last_attempt_at?: string | null
          locality?: string | null
          retry_after?: string | null
          service?: string | null
          status?: Database["public"]["Enums"]["alert_status"]
          symptom?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      article_assets: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_size: number | null
          folder: string | null
          id: string
          match_method: string | null
          match_score: number | null
          matched_slug: string | null
          notes: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number | null
          folder?: string | null
          id?: string
          match_method?: string | null
          match_score?: number | null
          matched_slug?: string | null
          notes?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          folder?: string | null
          id?: string
          match_method?: string | null
          match_score?: number | null
          matched_slug?: string | null
          notes?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      b2b_events: {
        Row: {
          created_at: string
          event_name: string
          id: string
          metadata: Json | null
          page_path: string | null
          protocol: string | null
          segment: string | null
          session_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          id?: string
          metadata?: Json | null
          page_path?: string | null
          protocol?: string | null
          segment?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          event_name?: string
          id?: string
          metadata?: Json | null
          page_path?: string | null
          protocol?: string | null
          segment?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      b2b_leads: {
        Row: {
          cargo: string | null
          cidade: string | null
          contacted_at: string | null
          created_at: string
          email: string
          escopos: string[] | null
          has_preventive_contract: boolean | null
          id: string
          internal_notes: string | null
          lead_magnet: string | null
          lgpd_consent: boolean
          lgpd_consent_at: string | null
          lgpd_policy_version: string
          mensagem: string | null
          nome: string
          organizacao: string | null
          origem: string
          pmoc_full_sent_at: string | null
          pmoc_optin_confirmed_at: string | null
          pmoc_optin_token: string | null
          protocol: string | null
          segmento: string
          sla_label: string | null
          status: string
          tags: string[] | null
          telefone: string
          unidades: number | null
          updated_at: string
          urgencia: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          cargo?: string | null
          cidade?: string | null
          contacted_at?: string | null
          created_at?: string
          email: string
          escopos?: string[] | null
          has_preventive_contract?: boolean | null
          id?: string
          internal_notes?: string | null
          lead_magnet?: string | null
          lgpd_consent?: boolean
          lgpd_consent_at?: string | null
          lgpd_policy_version?: string
          mensagem?: string | null
          nome: string
          organizacao?: string | null
          origem?: string
          pmoc_full_sent_at?: string | null
          pmoc_optin_confirmed_at?: string | null
          pmoc_optin_token?: string | null
          protocol?: string | null
          segmento: string
          sla_label?: string | null
          status?: string
          tags?: string[] | null
          telefone: string
          unidades?: number | null
          updated_at?: string
          urgencia?: string | null
          user_agent?: string | null
        }
        Update: {
          cargo?: string | null
          cidade?: string | null
          contacted_at?: string | null
          created_at?: string
          email?: string
          escopos?: string[] | null
          has_preventive_contract?: boolean | null
          id?: string
          internal_notes?: string | null
          lead_magnet?: string | null
          lgpd_consent?: boolean
          lgpd_consent_at?: string | null
          lgpd_policy_version?: string
          mensagem?: string | null
          nome?: string
          organizacao?: string | null
          origem?: string
          pmoc_full_sent_at?: string | null
          pmoc_optin_confirmed_at?: string | null
          pmoc_optin_token?: string | null
          protocol?: string | null
          segmento?: string
          sla_label?: string | null
          status?: string
          tags?: string[] | null
          telefone?: string
          unidades?: number | null
          updated_at?: string
          urgencia?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      click_events: {
        Row: {
          attribution_channel: string | null
          city: string | null
          created_at: string
          cta_location: string | null
          equipment_type: string | null
          event_type: string
          funnel_stage: string | null
          id: string
          metadata: NonNullable<Json>
          neighborhood: string | null
          path: string
          service: string | null
          session_id: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          viewport_bucket: string | null
        }
        ComputedFields: never
        Insert: {
          attribution_channel?: string | null
          city?: string | null
          created_at?: string
          cta_location?: string | null
          equipment_type?: string | null
          event_type: string
          funnel_stage?: string | null
          id?: string
          metadata?: NonNullable<Json>
          neighborhood?: string | null
          path: string
          service?: string | null
          session_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          viewport_bucket?: string | null
        }
        Update: {
          attribution_channel?: string | null
          city?: string | null
          created_at?: string
          cta_location?: string | null
          equipment_type?: string | null
          event_type?: string
          funnel_stage?: string | null
          id?: string
          metadata?: NonNullable<Json>
          neighborhood?: string | null
          path?: string
          service?: string | null
          session_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          viewport_bucket?: string | null
        }
        Relationships: []
      }
      consent_preferences: {
        Row: {
          ad_personalization: boolean
          ad_storage: boolean
          ad_user_data: boolean
          analytics_storage: boolean
          created_at: string
          id: string
          page_path: string | null
          policy_version: string
          session_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          ad_personalization?: boolean
          ad_storage?: boolean
          ad_user_data?: boolean
          analytics_storage?: boolean
          created_at?: string
          id?: string
          page_path?: string | null
          policy_version?: string
          session_id: string
          user_agent?: string | null
        }
        Update: {
          ad_personalization?: boolean
          ad_storage?: boolean
          ad_user_data?: boolean
          analytics_storage?: boolean
          created_at?: string
          id?: string
          page_path?: string | null
          policy_version?: string
          session_id?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      construction_reviews: {
        Row: {
          author_name: string
          bairro_slug: string | null
          categoria_slug: string
          cidade: string | null
          created_at: string
          id: string
          is_approved: boolean
          is_blocked: boolean
          is_published: boolean
          rating: number
          report_count: number
          review_text: string
        }
        ComputedFields: never
        Insert: {
          author_name: string
          bairro_slug?: string | null
          categoria_slug: string
          cidade?: string | null
          created_at?: string
          id?: string
          is_approved?: boolean
          is_blocked?: boolean
          is_published?: boolean
          rating: number
          report_count?: number
          review_text: string
        }
        Update: {
          author_name?: string
          bairro_slug?: string | null
          categoria_slug?: string
          cidade?: string | null
          created_at?: string
          id?: string
          is_approved?: boolean
          is_blocked?: boolean
          is_published?: boolean
          rating?: number
          report_count?: number
          review_text?: string
        }
        Relationships: []
      }
      customer_profiles: {
        Row: {
          created_at: string
          nome: string | null
          notify_status: boolean
          updated_at: string
          user_id: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          nome?: string | null
          notify_status?: boolean
          updated_at?: string
          user_id: string
          whatsapp: string
        }
        Update: {
          created_at?: string
          nome?: string | null
          notify_status?: boolean
          updated_at?: string
          user_id?: string
          whatsapp?: string
        }
        Relationships: []
      }
      diagnostic_appointments: {
        Row: {
          admin_notes: string | null
          bairro: string | null
          cidade: string
          created_at: string
          diagnostic_fee: number
          endereco: string | null
          fee_charged: boolean
          id: string
          ip_address: string | null
          nome: string
          observacoes: string | null
          parking_info: string | null
          preferred_date: string
          preferred_period: string
          quote_decision: string | null
          servico: string
          source: string | null
          status: string
          telefone: string
          terms_accepted: boolean
          updated_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          bairro?: string | null
          cidade: string
          created_at?: string
          diagnostic_fee?: number
          endereco?: string | null
          fee_charged?: boolean
          id?: string
          ip_address?: string | null
          nome: string
          observacoes?: string | null
          parking_info?: string | null
          preferred_date: string
          preferred_period: string
          quote_decision?: string | null
          servico: string
          source?: string | null
          status?: string
          telefone: string
          terms_accepted?: boolean
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          admin_notes?: string | null
          bairro?: string | null
          cidade?: string
          created_at?: string
          diagnostic_fee?: number
          endereco?: string | null
          fee_charged?: boolean
          id?: string
          ip_address?: string | null
          nome?: string
          observacoes?: string | null
          parking_info?: string | null
          preferred_date?: string
          preferred_period?: string
          quote_decision?: string | null
          servico?: string
          source?: string | null
          status?: string
          telefone?: string
          terms_accepted?: boolean
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      leads: {
        Row: {
          best_time: string
          created_at: string
          id: string
          message: string | null
          name: string
          page_url: string | null
          phone: string
          source: string | null
          status: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          best_time: string
          created_at?: string
          id?: string
          message?: string | null
          name: string
          page_url?: string | null
          phone: string
          source?: string | null
          status?: string
          user_agent?: string | null
        }
        Update: {
          best_time?: string
          created_at?: string
          id?: string
          message?: string | null
          name?: string
          page_url?: string | null
          phone?: string
          source?: string | null
          status?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      lighthouse_runs: {
        Row: {
          accessibility_score: number | null
          best_practices_score: number | null
          cls: number | null
          created_at: string
          fcp_ms: number | null
          id: string
          inp_ms: number | null
          lcp_ms: number | null
          performance_score: number | null
          raw: Json | null
          seo_score: number | null
          strategy: string
          ttfb_ms: number | null
          url: string
        }
        ComputedFields: never
        Insert: {
          accessibility_score?: number | null
          best_practices_score?: number | null
          cls?: number | null
          created_at?: string
          fcp_ms?: number | null
          id?: string
          inp_ms?: number | null
          lcp_ms?: number | null
          performance_score?: number | null
          raw?: Json | null
          seo_score?: number | null
          strategy?: string
          ttfb_ms?: number | null
          url: string
        }
        Update: {
          accessibility_score?: number | null
          best_practices_score?: number | null
          cls?: number | null
          created_at?: string
          fcp_ms?: number | null
          id?: string
          inp_ms?: number | null
          lcp_ms?: number | null
          performance_score?: number | null
          raw?: Json | null
          seo_score?: number | null
          strategy?: string
          ttfb_ms?: number | null
          url?: string
        }
        Relationships: []
      }
      location_consent_log: {
        Row: {
          city: string | null
          consent: boolean
          country: string | null
          created_at: string
          id: string
          ip_address: string | null
          neighborhood: string | null
          page_path: string | null
          provider: string | null
          region: string | null
          session_id: string | null
          source: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          consent?: boolean
          country?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          neighborhood?: string | null
          page_path?: string | null
          provider?: string | null
          region?: string | null
          session_id?: string | null
          source: string
          user_agent?: string | null
        }
        Update: {
          city?: string | null
          consent?: boolean
          country?: string | null
          created_at?: string
          id?: string
          ip_address?: string | null
          neighborhood?: string | null
          page_path?: string | null
          provider?: string | null
          region?: string | null
          session_id?: string | null
          source?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      os_lookup_audit: {
        Row: {
          consent: boolean
          created_at: string
          duration_ms: number | null
          id: string
          ip_address: string | null
          outcome: string
          phone_masked: string
          protocols: string[]
          results_count: number
          user_agent: string | null
          viewed_fields: string[]
        }
        ComputedFields: never
        Insert: {
          consent?: boolean
          created_at?: string
          duration_ms?: number | null
          id?: string
          ip_address?: string | null
          outcome?: string
          phone_masked: string
          protocols?: string[]
          results_count?: number
          user_agent?: string | null
          viewed_fields?: string[]
        }
        Update: {
          consent?: boolean
          created_at?: string
          duration_ms?: number | null
          id?: string
          ip_address?: string | null
          outcome?: string
          phone_masked?: string
          protocols?: string[]
          results_count?: number
          user_agent?: string | null
          viewed_fields?: string[]
        }
        Relationships: []
      }
      partner_registrations: {
        Row: {
          cidade: string
          confirmed_location: boolean
          created_at: string
          detected_source: string | null
          especialidade: string
          experiencia: string | null
          id: string
          ip_address: string | null
          nome: string
          observacoes: string | null
          status: string
          telefone: string
          terms_version: string
          uf: string
        }
        ComputedFields: never
        Insert: {
          cidade: string
          confirmed_location?: boolean
          created_at?: string
          detected_source?: string | null
          especialidade: string
          experiencia?: string | null
          id?: string
          ip_address?: string | null
          nome: string
          observacoes?: string | null
          status?: string
          telefone: string
          terms_version?: string
          uf: string
        }
        Update: {
          cidade?: string
          confirmed_location?: boolean
          created_at?: string
          detected_source?: string | null
          especialidade?: string
          experiencia?: string | null
          id?: string
          ip_address?: string | null
          nome?: string
          observacoes?: string | null
          status?: string
          telefone?: string
          terms_version?: string
          uf?: string
        }
        Relationships: []
      }
      quiz_submissions: {
        Row: {
          bairro: string | null
          cidade: string | null
          created_at: string
          custom_city: string | null
          descricao: string | null
          detected_source: string | null
          endereco: string | null
          id: string
          ip_address: string | null
          nome: string
          notes: string | null
          photos: NonNullable<Json>
          servico: string | null
          status: string
          telefone: string
          updated_at: string
          urgencia: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          bairro?: string | null
          cidade?: string | null
          created_at?: string
          custom_city?: string | null
          descricao?: string | null
          detected_source?: string | null
          endereco?: string | null
          id?: string
          ip_address?: string | null
          nome: string
          notes?: string | null
          photos?: NonNullable<Json>
          servico?: string | null
          status?: string
          telefone: string
          updated_at?: string
          urgencia?: string | null
          user_agent?: string | null
        }
        Update: {
          bairro?: string | null
          cidade?: string | null
          created_at?: string
          custom_city?: string | null
          descricao?: string | null
          detected_source?: string | null
          endereco?: string | null
          id?: string
          ip_address?: string | null
          nome?: string
          notes?: string | null
          photos?: NonNullable<Json>
          servico?: string | null
          status?: string
          telefone?: string
          updated_at?: string
          urgencia?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      review_reports: {
        Row: {
          created_at: string
          id: string
          reason: string
          reporter_ip: string | null
          review_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reason: string
          reporter_ip?: string | null
          review_id: string
        }
        Update: {
          created_at?: string
          id?: string
          reason?: string
          reporter_ip?: string | null
          review_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "review_reports_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "construction_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      seo_health_runs: {
        Row: {
          alerts: NonNullable<Json>
          checks: NonNullable<Json>
          created_at: string
          failed_critical: number
          failed_minor: number
          id: string
          site: string
          sitemap_urls: number
          source: string
          status: string
        }
        ComputedFields: never
        Insert: {
          alerts?: NonNullable<Json>
          checks?: NonNullable<Json>
          created_at?: string
          failed_critical?: number
          failed_minor?: number
          id?: string
          site: string
          sitemap_urls?: number
          source?: string
          status: string
        }
        Update: {
          alerts?: NonNullable<Json>
          checks?: NonNullable<Json>
          created_at?: string
          failed_critical?: number
          failed_minor?: number
          id?: string
          site?: string
          sitemap_urls?: number
          source?: string
          status?: string
        }
        Relationships: []
      }
      seo_override_versions: {
        Row: {
          action: string
          changed_at: string
          description: string | null
          id: string
          keywords: string | null
          notes: string | null
          og_image: string | null
          path: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_at?: string
          description?: string | null
          id?: string
          keywords?: string | null
          notes?: string | null
          og_image?: string | null
          path: string
          title?: string | null
        }
        Update: {
          action?: string
          changed_at?: string
          description?: string | null
          id?: string
          keywords?: string | null
          notes?: string | null
          og_image?: string | null
          path?: string
          title?: string | null
        }
        Relationships: []
      }
      seo_overrides: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          description: string | null
          id: string
          keywords: string | null
          notes: string | null
          og_image: string | null
          path: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          description?: string | null
          id?: string
          keywords?: string | null
          notes?: string | null
          og_image?: string | null
          path: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          description?: string | null
          id?: string
          keywords?: string | null
          notes?: string | null
          og_image?: string | null
          path?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      seo_validation_reports: {
        Row: {
          created_at: string
          errors_count: number
          id: string
          issues: NonNullable<Json>
          source: string
          total_routes: number
          total_schemas: number
          warnings_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          errors_count?: number
          id?: string
          issues?: NonNullable<Json>
          source?: string
          total_routes?: number
          total_schemas?: number
          warnings_count?: number
        }
        Update: {
          created_at?: string
          errors_count?: number
          id?: string
          issues?: NonNullable<Json>
          source?: string
          total_routes?: number
          total_schemas?: number
          warnings_count?: number
        }
        Relationships: []
      }
      service_order_status_log: {
        Row: {
          changed_by: string | null
          changed_by_email: string | null
          created_at: string
          id: string
          new_status: string
          note: string | null
          old_status: string | null
          protocol: string
          service_order_id: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          changed_by_email?: string | null
          created_at?: string
          id?: string
          new_status: string
          note?: string | null
          old_status?: string | null
          protocol: string
          service_order_id: string
        }
        Update: {
          changed_by?: string | null
          changed_by_email?: string | null
          created_at?: string
          id?: string
          new_status?: string
          note?: string | null
          old_status?: string | null
          protocol?: string
          service_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_order_status_log_service_order_id_fkey"
            columns: ["service_order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      service_orders: {
        Row: {
          accepted_at: string
          accepted_no_refund: boolean
          accepted_terms: boolean
          address: string | null
          admin_notes: string | null
          assigned_to: string | null
          created_at: string
          customer_user_id: string | null
          description: string | null
          device: string | null
          geo: Json | null
          id: string
          ip_address: string | null
          media_refs: Json | null
          name: string
          protocol: string
          route: string | null
          status: Database["public"]["Enums"]["service_order_status"]
          status_updated_at: string
          terms_version: string
          updated_at: string
          user_agent: string | null
          viewport: string | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          accepted_no_refund?: boolean
          accepted_terms?: boolean
          address?: string | null
          admin_notes?: string | null
          assigned_to?: string | null
          created_at?: string
          customer_user_id?: string | null
          description?: string | null
          device?: string | null
          geo?: Json | null
          id?: string
          ip_address?: string | null
          media_refs?: Json | null
          name: string
          protocol: string
          route?: string | null
          status?: Database["public"]["Enums"]["service_order_status"]
          status_updated_at?: string
          terms_version: string
          updated_at?: string
          user_agent?: string | null
          viewport?: string | null
          whatsapp: string
        }
        Update: {
          accepted_at?: string
          accepted_no_refund?: boolean
          accepted_terms?: boolean
          address?: string | null
          admin_notes?: string | null
          assigned_to?: string | null
          created_at?: string
          customer_user_id?: string | null
          description?: string | null
          device?: string | null
          geo?: Json | null
          id?: string
          ip_address?: string | null
          media_refs?: Json | null
          name?: string
          protocol?: string
          route?: string | null
          status?: Database["public"]["Enums"]["service_order_status"]
          status_updated_at?: string
          terms_version?: string
          updated_at?: string
          user_agent?: string | null
          viewport?: string | null
          whatsapp?: string
        }
        Relationships: []
      }
      service_price_overrides: {
        Row: {
          category: string
          duration: string | null
          item: string | null
          key: string
          note: string | null
          price: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          duration?: string | null
          item?: string | null
          key: string
          note?: string | null
          price?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          category?: string
          duration?: string | null
          item?: string | null
          key?: string
          note?: string | null
          price?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      sitemap_refresh_runs: {
        Row: {
          details: Json | null
          google_sitemap_status: number | null
          id: string
          new_urls: number
          pinged_indexnow: number
          ran_at: string
          total_urls: number
        }
        ComputedFields: never
        Insert: {
          details?: Json | null
          google_sitemap_status?: number | null
          id?: string
          new_urls?: number
          pinged_indexnow?: number
          ran_at?: string
          total_urls?: number
        }
        Update: {
          details?: Json | null
          google_sitemap_status?: number | null
          id?: string
          new_urls?: number
          pinged_indexnow?: number
          ran_at?: string
          total_urls?: number
        }
        Relationships: []
      }
      sitemap_url_snapshots: {
        Row: {
          first_seen_at: string
          id: string
          last_pinged_at: string | null
          ping_status: string | null
          sitemap_name: string
          url: string
        }
        ComputedFields: never
        Insert: {
          first_seen_at?: string
          id?: string
          last_pinged_at?: string | null
          ping_status?: string | null
          sitemap_name: string
          url: string
        }
        Update: {
          first_seen_at?: string
          id?: string
          last_pinged_at?: string | null
          ping_status?: string | null
          sitemap_name?: string
          url?: string
        }
        Relationships: []
      }
      staff_profiles: {
        Row: {
          ativo: boolean
          created_at: string
          nome: string
          updated_at: string
          user_id: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          created_at?: string
          nome: string
          updated_at?: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          nome?: string
          updated_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      storage_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          actor_role: string
          bucket: string
          created_at: string
          id: string
          ip_address: string | null
          metadata: Json | null
          object_path: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_role?: string
          bucket: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          object_path: string
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_role?: string
          bucket?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          object_path?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      terms_acceptance: {
        Row: {
          accepted_at: string
          defeito: string | null
          email: string | null
          equipamento: string | null
          id: string
          ip_address: string | null
          media_urls: NonNullable<Json>
          nome: string
          servico: string | null
          step_reached: string | null
          telefone: string
          terms_version: string
          whatsapp_payload_hash: string | null
          whatsapp_payload_length: number | null
          whatsapp_sent_at: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          defeito?: string | null
          email?: string | null
          equipamento?: string | null
          id?: string
          ip_address?: string | null
          media_urls?: NonNullable<Json>
          nome: string
          servico?: string | null
          step_reached?: string | null
          telefone: string
          terms_version?: string
          whatsapp_payload_hash?: string | null
          whatsapp_payload_length?: number | null
          whatsapp_sent_at?: string | null
        }
        Update: {
          accepted_at?: string
          defeito?: string | null
          email?: string | null
          equipamento?: string | null
          id?: string
          ip_address?: string | null
          media_urls?: NonNullable<Json>
          nome?: string
          servico?: string | null
          step_reached?: string | null
          telefone?: string
          terms_version?: string
          whatsapp_payload_hash?: string | null
          whatsapp_payload_length?: number | null
          whatsapp_sent_at?: string | null
        }
        Relationships: []
      }
      testimonial_moderation_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          created_at: string
          id: string
          reason: string | null
          testimonial_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          id?: string
          reason?: string | null
          testimonial_id: string
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          id?: string
          reason?: string | null
          testimonial_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "testimonial_moderation_log_testimonial_id_fkey"
            columns: ["testimonial_id"]
            isOneToOne: false
            referencedRelation: "testimonials"
            referencedColumns: ["id"]
          },
        ]
      }
      testimonials: {
        Row: {
          author_name: string
          bairro: string | null
          bairro_slug: string | null
          cidade: string | null
          created_at: string
          display_order: number
          id: string
          is_approved: boolean
          is_blocked: boolean
          is_featured: boolean
          is_published: boolean
          photo_url: string | null
          protocol: string | null
          publish_authorized: boolean
          rating: number
          servico: string
          source: string | null
          testimonial_text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_name: string
          bairro?: string | null
          bairro_slug?: string | null
          cidade?: string | null
          created_at?: string
          display_order?: number
          id?: string
          is_approved?: boolean
          is_blocked?: boolean
          is_featured?: boolean
          is_published?: boolean
          photo_url?: string | null
          protocol?: string | null
          publish_authorized?: boolean
          rating: number
          servico: string
          source?: string | null
          testimonial_text: string
          updated_at?: string
        }
        Update: {
          author_name?: string
          bairro?: string | null
          bairro_slug?: string | null
          cidade?: string | null
          created_at?: string
          display_order?: number
          id?: string
          is_approved?: boolean
          is_blocked?: boolean
          is_featured?: boolean
          is_published?: boolean
          photo_url?: string | null
          protocol?: string | null
          publish_authorized?: boolean
          rating?: number
          servico?: string
          source?: string | null
          testimonial_text?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      web_vitals: {
        Row: {
          created_at: string
          id: string
          metric: string
          rating: string
          route: string
          session_id: string | null
          user_agent: string | null
          value: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metric: string
          rating: string
          route: string
          session_id?: string | null
          user_agent?: string | null
          value: number
        }
        Update: {
          created_at?: string
          id?: string
          metric?: string
          rating?: string
          route?: string
          session_id?: string | null
          user_agent?: string | null
          value?: number
        }
        Relationships: []
      }
    }
    Views: {
      quiz_submissions_current_week_summary: {
        Row: {
          categoria: string | null
          cidade: string | null
          total: number | null
          urgencia: string | null
          week_start: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      confirm_pmoc_optin: {
        Args: { _token: string }
        Returns: {
          already_confirmed: boolean
          cidade: string
          confirmed_at: string
          email: string
          id: string
          lgpd_policy_version: string
          nome: string
          organizacao: string
          unidades: number
        }[]
      }
      current_customer_phone: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      finalize_triage_whatsapp: {
        Args: { _id: string; _payload_hash?: string; _payload_length?: number }
        Returns: boolean
      }
      get_seo_overrides_public: {
        Args: Record<PropertyKey, never>
        Returns: {
          description: string
          keywords: string
          og_image: string
          path: string
          title: string
        }[]
      }
      get_service_price_overrides_public: {
        Args: Record<PropertyKey, never>
        Returns: {
          category: string
          duration: string
          item: string
          key: string
          price: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      lookup_b2b_lead_status: {
        Args: { _email: string; _protocol: string }
        Returns: {
          contacted_at: string
          created_at: string
          protocol: string
          segmento: string
          sla_label: string
          status: string
          urgencia: string
        }[]
      }
      lookup_service_order_status: {
        Args: { _protocol: string; _wpp_last4: string }
        Returns: {
          admin_notes: string
          created_at: string
          protocol: string
          status: Database["public"]["Enums"]["service_order_status"]
          status_label: string
          status_updated_at: string
        }[]
      }
      normalize_phone: { Args: { _phone: string }; Returns: string }
      partner_coverage_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          cidade: string
          especialidade: string
          total: number
          uf: string
        }[]
      }
    }
    Enums: {
      alert_status: "pending" | "sent" | "error"
      app_role: "admin" | "moderator" | "user" | "cliente" | "atendente"
      service_order_status:
        | "recebida"
        | "em_diagnostico"
        | "enviada_parceiro"
        | "concluida"
        | "cancelada"
        | "em_triagem"
        | "coleta_agendada"
        | "em_laboratorio"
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
      alert_status: ["pending", "sent", "error"],
      app_role: ["admin", "moderator", "user", "cliente", "atendente"],
      service_order_status: [
        "recebida",
        "em_diagnostico",
        "enviada_parceiro",
        "concluida",
        "cancelada",
        "em_triagem",
        "coleta_agendada",
        "em_laboratorio",
      ],
    },
  },
} as const
