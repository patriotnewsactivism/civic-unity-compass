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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      cases: {
        Row: {
          case_number: string | null
          category: Database["public"]["Enums"]["case_category"]
          created_at: string | null
          created_by: string | null
          decision_date: string | null
          defendants: string | null
          description: string | null
          filing_date: string | null
          id: string
          key_documents: Json | null
          legal_precedents: Json | null
          media_coverage: Json | null
          outcome: string | null
          plaintiffs: string | null
          state_id: string | null
          status: Database["public"]["Enums"]["case_status"]
          summary: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          case_number?: string | null
          category: Database["public"]["Enums"]["case_category"]
          created_at?: string | null
          created_by?: string | null
          decision_date?: string | null
          defendants?: string | null
          description?: string | null
          filing_date?: string | null
          id?: string
          key_documents?: Json | null
          legal_precedents?: Json | null
          media_coverage?: Json | null
          outcome?: string | null
          plaintiffs?: string | null
          state_id?: string | null
          status?: Database["public"]["Enums"]["case_status"]
          summary?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          case_number?: string | null
          category?: Database["public"]["Enums"]["case_category"]
          created_at?: string | null
          created_by?: string | null
          decision_date?: string | null
          defendants?: string | null
          description?: string | null
          filing_date?: string | null
          id?: string
          key_documents?: Json | null
          legal_precedents?: Json | null
          media_coverage?: Json | null
          outcome?: string | null
          plaintiffs?: string | null
          state_id?: string | null
          status?: Database["public"]["Enums"]["case_status"]
          summary?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cases_state_id_fkey"
            columns: ["state_id"]
            isOneToOne: false
            referencedRelation: "states"
            referencedColumns: ["id"]
          },
        ]
      }
      document_templates: {
        Row: {
          category: Database["public"]["Enums"]["case_category"]
          created_at: string | null
          created_by: string | null
          description: string | null
          fields: Json | null
          id: string
          instructions: string | null
          name: string
          template_content: string
          updated_at: string | null
        }
        Insert: {
          category: Database["public"]["Enums"]["case_category"]
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          fields?: Json | null
          id?: string
          instructions?: string | null
          name: string
          template_content: string
          updated_at?: string | null
        }
        Update: {
          category?: Database["public"]["Enums"]["case_category"]
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          fields?: Json | null
          id?: string
          instructions?: string | null
          name?: string
          template_content?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      news_articles: {
        Row: {
          author: string | null
          category: Database["public"]["Enums"]["case_category"] | null
          content: string | null
          created_at: string | null
          created_by: string | null
          excerpt: string | null
          id: string
          image_url: string | null
          published_at: string | null
          related_case_id: string | null
          source_name: string | null
          source_url: string | null
          state_id: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
        }
        Insert: {
          author?: string | null
          category?: Database["public"]["Enums"]["case_category"] | null
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          excerpt?: string | null
          id?: string
          image_url?: string | null
          published_at?: string | null
          related_case_id?: string | null
          source_name?: string | null
          source_url?: string | null
          state_id?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          author?: string | null
          category?: Database["public"]["Enums"]["case_category"] | null
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          excerpt?: string | null
          id?: string
          image_url?: string | null
          published_at?: string | null
          related_case_id?: string | null
          source_name?: string | null
          source_url?: string | null
          state_id?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "news_articles_related_case_id_fkey"
            columns: ["related_case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_articles_state_id_fkey"
            columns: ["state_id"]
            isOneToOne: false
            referencedRelation: "states"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          full_name: string | null
          id: string
          updated_at: string | null
          username: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          full_name?: string | null
          id: string
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string | null
          username?: string | null
        }
        Relationships: []
      }
      states: {
        Row: {
          abbreviation: string
          civil_rights_laws: Json | null
          contact_info: Json | null
          created_at: string | null
          description: string | null
          id: string
          key_organizations: Json | null
          latitude: number | null
          longitude: number | null
          name: string
          resources: Json | null
          updated_at: string | null
        }
        Insert: {
          abbreviation: string
          civil_rights_laws?: Json | null
          contact_info?: Json | null
          created_at?: string | null
          description?: string | null
          id?: string
          key_organizations?: Json | null
          latitude?: number | null
          longitude?: number | null
          name: string
          resources?: Json | null
          updated_at?: string | null
        }
        Update: {
          abbreviation?: string
          civil_rights_laws?: Json | null
          contact_info?: Json | null
          created_at?: string | null
          description?: string | null
          id?: string
          key_organizations?: Json | null
          latitude?: number | null
          longitude?: number | null
          name?: string
          resources?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      toolkits: {
        Row: {
          content: Json | null
          created_at: string | null
          created_by: string | null
          description: string | null
          downloads: Json | null
          id: string
          resources: Json | null
          title: string
          type: string
          updated_at: string | null
        }
        Insert: {
          content?: Json | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          downloads?: Json | null
          id?: string
          resources?: Json | null
          title: string
          type: string
          updated_at?: string | null
        }
        Update: {
          content?: Json | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          downloads?: Json | null
          id?: string
          resources?: Json | null
          title?: string
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          assigned_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          assigned_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          assigned_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      case_category:
        | "voting_rights"
        | "police_brutality"
        | "housing_discrimination"
        | "employment_discrimination"
        | "education"
        | "criminal_justice"
        | "immigration"
        | "lgbtq_rights"
        | "disability_rights"
        | "other"
      case_status: "active" | "closed" | "pending" | "appealed"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "moderator", "user"],
      case_category: [
        "voting_rights",
        "police_brutality",
        "housing_discrimination",
        "employment_discrimination",
        "education",
        "criminal_justice",
        "immigration",
        "lgbtq_rights",
        "disability_rights",
        "other",
      ],
      case_status: ["active", "closed", "pending", "appealed"],
    },
  },
} as const
