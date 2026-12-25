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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      ai_analyses: {
        Row: {
          completed_at: string | null
          cost: number
          created_at: string
          entries_count: number
          error: string | null
          id: string
          paid_with: string
          period: string
          period_end: string
          period_start: string
          result: Json | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          cost?: number
          created_at?: string
          entries_count?: number
          error?: string | null
          id?: string
          paid_with: string
          period: string
          period_end: string
          period_start: string
          result?: Json | null
          status?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          cost?: number
          created_at?: string
          entries_count?: number
          error?: string | null
          id?: string
          paid_with?: string
          period?: string
          period_end?: string
          period_start?: string
          result?: Json | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_usage: {
        Row: {
          count: number
          day: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          day: string
          user_id: string
        }
        Update: {
          count?: number
          day?: string
          user_id?: string
        }
        Relationships: []
      }
      app_feedback: {
        Row: {
          created_at: string
          id: string
          message: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          user_id?: string
        }
        Relationships: []
      }
      buddy_blocks: {
        Row: {
          blocked_user_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blocked_user_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          blocked_user_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      buddy_matches: {
        Row: {
          created_at: string
          ended_at: string | null
          ended_by: string | null
          id: string
          life_status: string | null
          status: string
          user_a: string
          user_b: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ended_at?: string | null
          ended_by?: string | null
          id?: string
          life_status?: string | null
          status?: string
          user_a: string
          user_b: string
        }
        Update: {
          created_at?: string
          ended_at?: string | null
          ended_by?: string | null
          id?: string
          life_status?: string | null
          status?: string
          user_a?: string
          user_b?: string
        }
        Relationships: []
      }
      buddy_messages: {
        Row: {
          body: string
          created_at: string
          duration_seconds: number
          id: string
          kind: string
          match_id: string
          media_path: string | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          duration_seconds?: number
          id?: string
          kind?: string
          match_id: string
          media_path?: string | null
          sender_id: string
        }
        Update: {
          body?: string
          created_at?: string
          duration_seconds?: number
          id?: string
          kind?: string
          match_id?: string
          media_path?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "buddy_messages_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "buddy_matches"
            referencedColumns: ["id"]
          },
        ]
      }
      buddy_queue: {
        Row: {
          created_at: string
          life_status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          life_status?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          life_status?: string | null
          user_id?: string
        }
        Relationships: []
      }
      buddy_reports: {
        Row: {
          created_at: string
          details: string
          id: string
          match_id: string | null
          reason: string
          reported_id: string
          reporter_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: string
          id?: string
          match_id?: string | null
          reason: string
          reported_id: string
          reporter_id: string
          status?: string
        }
        Update: {
          created_at?: string
          details?: string
          id?: string
          match_id?: string | null
          reason?: string
          reported_id?: string
          reporter_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "buddy_reports_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "buddy_matches"
            referencedColumns: ["id"]
          },
        ]
      }
      coin_transactions: {
        Row: {
          action: string
          amount: number
          created_at: string
          entry_id: string | null
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          amount: number
          created_at?: string
          entry_id?: string | null
          id?: string
          user_id: string
        }
        Update: {
          action?: string
          amount?: number
          created_at?: string
          entry_id?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coin_transactions_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_tags: {
        Row: {
          created_at: string
          emoji: string
          id: string
          kind: string
          label: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji?: string
          id?: string
          kind: string
          label: string
          user_id?: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          kind?: string
          label?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_questions: {
        Row: {
          active: boolean
          bank: string
          created_at: string
          id: string
          sort: number
          text: string
          topic: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          bank: string
          created_at?: string
          id?: string
          sort?: number
          text: string
          topic?: string
        }
        Update: {
          active?: boolean
          bank?: string
          created_at?: string
          id?: string
          sort?: number
          text?: string
          topic?: string
        }
        Relationships: []
      }
      journal_entries: {
        Row: {
          created_at: string
          duration_seconds: number
          entry_date: string
          file_size: number
          id: string
          level: number
          mime_type: string | null
          mood: string
          note: string
          thumbnail_path: string | null
          transcript: string | null
          transcript_status: string | null
          user_id: string
          video_path: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_seconds?: number
          entry_date?: string
          file_size?: number
          id?: string
          level?: number
          mime_type?: string | null
          mood: string
          note?: string
          thumbnail_path?: string | null
          transcript?: string | null
          transcript_status?: string | null
          user_id: string
          video_path?: string | null
        }
        Update: {
          created_at?: string
          duration_seconds?: number
          entry_date?: string
          file_size?: number
          id?: string
          level?: number
          mime_type?: string | null
          mood?: string
          note?: string
          thumbnail_path?: string | null
          transcript?: string | null
          transcript_status?: string | null
          user_id?: string
          video_path?: string | null
        }
        Relationships: []
      }
      mood_checkins: {
        Row: {
          activities: string[]
          created_at: string
          emotions: string[]
          id: string
          level: number
          note: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activities?: string[]
          created_at?: string
          emotions?: string[]
          id?: string
          level: number
          note?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          activities?: string[]
          created_at?: string
          emotions?: string[]
          id?: string
          level?: number
          note?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          kind: string
          link: string
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          id?: string
          kind?: string
          link?: string
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          kind?: string
          link?: string
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      payment_orders: {
        Row: {
          amount_kzt: number
          created_at: string
          id: string
          kind: string
          paid_at: string | null
          provider: string
          provider_payment_id: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_kzt: number
          created_at?: string
          id?: string
          kind: string
          paid_at?: string | null
          provider?: string
          provider_payment_id?: string | null
          status?: string
          user_id: string
        }
        Update: {
          amount_kzt?: number
          created_at?: string
          id?: string
          kind?: string
          paid_at?: string | null
          provider?: string
          provider_payment_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          coin_refill_at: string
          coins: number
          created_at: string
          goal: string | null
          id: string
          last_entry_date: string | null
          last_reminder_sent_on: string | null
          life_status: string | null
          name: string
          onboarded: boolean
          pin_code: string | null
          reminder_enabled: boolean
          reminder_time: string
          reminder_timezone: string
          streak: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          coin_refill_at?: string
          coins?: number
          created_at?: string
          goal?: string | null
          id: string
          last_entry_date?: string | null
          last_reminder_sent_on?: string | null
          life_status?: string | null
          name?: string
          onboarded?: boolean
          pin_code?: string | null
          reminder_enabled?: boolean
          reminder_time?: string
          reminder_timezone?: string
          streak?: number
          updated_at?: string
        }
        Update: {
          coin_refill_at?: string
          coins?: number
          created_at?: string
          goal?: string | null
          id?: string
          last_entry_date?: string | null
          last_reminder_sent_on?: string | null
          life_status?: string | null
          name?: string
          onboarded?: boolean
          pin_code?: string | null
          reminder_enabled?: boolean
          reminder_time?: string
          reminder_timezone?: string
          streak?: number
          updated_at?: string
        }
        Relationships: []
      }
      reward_redemptions: {
        Row: {
          cost: number
          created_at: string
          id: string
          reward_id: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost: number
          created_at?: string
          id?: string
          reward_id: string
          title: string
          user_id: string
        }
        Update: {
          cost?: number
          created_at?: string
          id?: string
          reward_id?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          canceled_at: string | null
          created_at: string
          current_period_end: string
          id: string
          plan: string
          price_kzt: number
          provider: string
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          canceled_at?: string | null
          created_at?: string
          current_period_end?: string
          id?: string
          plan?: string
          price_kzt?: number
          provider?: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          canceled_at?: string | null
          created_at?: string
          current_period_end?: string
          id?: string
          plan?: string
          price_kzt?: number
          provider?: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      telegram_link_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          therapist_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at: string
          therapist_id: string
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          therapist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "telegram_link_codes_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: false
            referencedRelation: "therapists"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_outbox: {
        Row: {
          attempts: number
          claimed_at: string | null
          created_at: string
          dedupe_key: string | null
          id: string
          kind: string
          last_error: string | null
          payload: NonNullable<Json>
          request_id: string | null
          sent_at: string | null
          status: string
          therapist_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claimed_at?: string | null
          created_at?: string
          dedupe_key?: string | null
          id?: string
          kind: string
          last_error?: string | null
          payload?: NonNullable<Json>
          request_id?: string | null
          sent_at?: string | null
          status?: string
          therapist_id: string
        }
        Update: {
          attempts?: number
          claimed_at?: string | null
          created_at?: string
          dedupe_key?: string | null
          id?: string
          kind?: string
          last_error?: string | null
          payload?: NonNullable<Json>
          request_id?: string | null
          sent_at?: string | null
          status?: string
          therapist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "telegram_outbox_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "therapist_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_outbox_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: false
            referencedRelation: "therapists"
            referencedColumns: ["id"]
          },
        ]
      }
      therapist_chats: {
        Row: {
          client_id: string
          created_at: string
          id: string
          request_id: string
          therapist_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          request_id: string
          therapist_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          request_id?: string
          therapist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "therapist_chats_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: true
            referencedRelation: "therapist_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "therapist_chats_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: false
            referencedRelation: "therapists"
            referencedColumns: ["id"]
          },
        ]
      }
      therapist_contacts: {
        Row: {
          created_at: string
          email: string
          instagram: string
          phone: string
          therapist_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string
          instagram?: string
          phone?: string
          therapist_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          instagram?: string
          phone?: string
          therapist_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "therapist_contacts_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: true
            referencedRelation: "therapists"
            referencedColumns: ["id"]
          },
        ]
      }
      therapist_messages: {
        Row: {
          body: string
          chat_id: string
          created_at: string
          duration_seconds: number
          id: string
          kind: string
          media_path: string | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          chat_id: string
          created_at?: string
          duration_seconds?: number
          id?: string
          kind?: string
          media_path?: string | null
          sender_id: string
        }
        Update: {
          body?: string
          chat_id?: string
          created_at?: string
          duration_seconds?: number
          id?: string
          kind?: string
          media_path?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "therapist_messages_chat_id_fkey"
            columns: ["chat_id"]
            isOneToOne: false
            referencedRelation: "therapist_chats"
            referencedColumns: ["id"]
          },
        ]
      }
      therapist_request_events: {
        Row: {
          changed_by: string | null
          created_at: string
          from_status: string | null
          id: string
          request_id: string
          to_status: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          created_at?: string
          from_status?: string | null
          id?: string
          request_id: string
          to_status: string
        }
        Update: {
          changed_by?: string | null
          created_at?: string
          from_status?: string | null
          id?: string
          request_id?: string
          to_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "therapist_request_events_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "therapist_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      therapist_requests: {
        Row: {
          admin_note: string
          client_name: string
          contact: string
          created_at: string
          duration_minutes: number
          id: string
          preferred_time: string
          scheduled_at: string | null
          slot_id: string | null
          status: string
          therapist_id: string
          topic: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string
          client_name?: string
          contact?: string
          created_at?: string
          duration_minutes?: number
          id?: string
          preferred_time?: string
          scheduled_at?: string | null
          slot_id?: string | null
          status?: string
          therapist_id: string
          topic?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_note?: string
          client_name?: string
          contact?: string
          created_at?: string
          duration_minutes?: number
          id?: string
          preferred_time?: string
          scheduled_at?: string | null
          slot_id?: string | null
          status?: string
          therapist_id?: string
          topic?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "therapist_requests_slot_id_fkey"
            columns: ["slot_id"]
            isOneToOne: false
            referencedRelation: "therapist_slots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "therapist_requests_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: false
            referencedRelation: "therapists"
            referencedColumns: ["id"]
          },
        ]
      }
      therapist_slots: {
        Row: {
          created_at: string
          duration_minutes: number
          format: string
          id: string
          is_active: boolean
          is_booked: boolean
          starts_at: string
          therapist_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_minutes?: number
          format?: string
          id?: string
          is_active?: boolean
          is_booked?: boolean
          starts_at: string
          therapist_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          duration_minutes?: number
          format?: string
          id?: string
          is_active?: boolean
          is_booked?: boolean
          starts_at?: string
          therapist_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "therapist_slots_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: false
            referencedRelation: "therapists"
            referencedColumns: ["id"]
          },
        ]
      }
      therapist_telegram: {
        Row: {
          chat_id: number
          linked_at: string
          tg_username: string | null
          therapist_id: string
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          linked_at?: string
          tg_username?: string | null
          therapist_id: string
        }
        Update: {
          chat_id?: number
          linked_at?: string
          tg_username?: string | null
          therapist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "therapist_telegram_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: true
            referencedRelation: "therapists"
            referencedColumns: ["id"]
          },
        ]
      }
      therapists: {
        Row: {
          bio: string
          contact_email: string | null
          created_at: string
          experience: string
          id: string
          initials: string
          is_active: boolean
          is_verified: boolean
          languages: string
          name: string
          photo_url: string | null
          price_label: string
          sort_order: number
          spec: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string
          contact_email?: string | null
          created_at?: string
          experience?: string
          id?: string
          initials?: string
          is_active?: boolean
          is_verified?: boolean
          languages?: string
          name: string
          photo_url?: string | null
          price_label?: string
          sort_order?: number
          spec?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          bio?: string
          contact_email?: string | null
          created_at?: string
          experience?: string
          id?: string
          initials?: string
          is_active?: boolean
          is_verified?: boolean
          languages?: string
          name?: string
          photo_url?: string | null
          price_label?: string
          sort_order?: number
          spec?: string
          updated_at?: string
          user_id?: string | null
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
      user_telegram: {
        Row: {
          chat_id: number
          linked_at: string
          tg_username: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          linked_at?: string
          tg_username?: string | null
          user_id: string
        }
        Update: {
          chat_id?: number
          linked_at?: string
          tg_username?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_telegram_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_telegram_link_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at: string
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_telegram_link_codes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _analysis_refund: {
        Args: { _error: string; _id: string }
        Returns: boolean
      }
      _economy_apply_journal: {
        Args: { _day: string; _entry_id: string; _user_id: string }
        Returns: Json
      }
      _economy_earned_today: {
        Args: { _day: string; _user_id: string }
        Returns: number
      }
      _economy_insert: {
        Args: {
          _action: string
          _amount: number
          _entry_id?: string
          _user_id: string
        }
        Returns: number
      }
      _economy_limited_award: {
        Args: {
          _action: string
          _amount: number
          _entry_id: string
          _remaining: number
          _user_id: string
        }
        Returns: number
      }
      _wallet_refill: { Args: { _user_id: string }; Returns: number }
      active_buddy_match: {
        Args: Record<PropertyKey, never>
        Returns: {
          match_id: string
          partner_id: string
          partner_name: string
          partner_status: string
          started_at: string
        }[]
      }
      admin_user_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      ai_daily_limit: { Args: { _user_id: string }; Returns: number }
      ai_usage_today: { Args: Record<PropertyKey, never>; Returns: Json }
      award_action: { Args: { _action: string }; Returns: Json }
      claim_journal_reminder: {
        Args: { _local_date: string; _user_id: string }
        Returns: boolean
      }
      claim_telegram_outbox: {
        Args: { _limit?: number }
        Returns: {
          attempts: number
          claimed_at: string | null
          created_at: string
          dedupe_key: string | null
          id: string
          kind: string
          last_error: string | null
          payload: NonNullable<Json>
          request_id: string | null
          sent_at: string | null
          status: string
          therapist_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "telegram_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      clear_journal_pin: { Args: { _current: string }; Returns: boolean }
      coin_wallet: { Args: Record<PropertyKey, never>; Returns: Json }
      complete_ai_analysis: {
        Args: { _id: string; _result: Json }
        Returns: boolean
      }
      consume_ai_message: { Args: Record<PropertyKey, never>; Returns: Json }
      consume_journal_telegram_link_code: {
        Args: { _chat_id: number; _code: string; _username: string }
        Returns: boolean
      }
      consume_telegram_link_code: {
        Args: { _chat_id: number; _code: string; _username: string }
        Returns: string
      }
      create_journal_telegram_link_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      create_telegram_link_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      demo_buy_coin_pack: { Args: Record<PropertyKey, never>; Returns: Json }
      demo_cancel_subscription: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      demo_subscribe: { Args: Record<PropertyKey, never>; Returns: Json }
      enqueue_telegram_reminders: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      fail_ai_analysis: {
        Args: { _error: string; _id: string }
        Returns: boolean
      }
      fail_payment_order: { Args: { _order_id: string }; Returns: undefined }
      find_or_queue_buddy: {
        Args: { _life_status: string }
        Returns: {
          match_id: string
          matched: boolean
        }[]
      }
      fulfill_payment_order: {
        Args: {
          _amount: number
          _order_id: string
          _provider_payment_id: string
        }
        Returns: Json
      }
      has_active_subscription: { Args: { _user_id: string }; Returns: boolean }
      has_journal_pin: { Args: Record<PropertyKey, never>; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_chat_participant: {
        Args: { _chat_id: string; _user_id: string }
        Returns: boolean
      }
      is_match_participant: {
        Args: { _match_id: string; _user_id: string }
        Returns: boolean
      }
      is_own_therapist_card: {
        Args: { _therapist_id: string; _user_id: string }
        Returns: boolean
      }
      is_request_therapist: {
        Args: { _request_id: string; _user_id: string }
        Returns: boolean
      }
      leave_buddy_match: {
        Args: { _block?: boolean; _match_id: string }
        Returns: boolean
      }
      leave_buddy_queue: { Args: Record<PropertyKey, never>; Returns: boolean }
      redeem_catalog_reward: { Args: { _reward_id: string }; Returns: Json }
      report_buddy: {
        Args: { _details?: string; _match_id: string; _reason: string }
        Returns: boolean
      }
      save_journal_entry: {
        Args: {
          _duration: number
          _entry_date: string
          _file_size: number
          _level: number
          _mime_type: string
          _mood: string
          _note: string
          _thumbnail_path: string
          _video_path: string
        }
        Returns: Json
      }
      set_journal_pin: {
        Args: { _current?: string; _pin: string }
        Returns: boolean
      }
      start_ai_analysis: { Args: { _period: string }; Returns: Json }
      sync_assigned_admins: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      unlink_my_journal_telegram: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      unlink_my_telegram: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      verify_journal_pin: { Args: { _pin: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "therapist"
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
      app_role: ["admin", "moderator", "user", "therapist"],
    },
  },
} as const
