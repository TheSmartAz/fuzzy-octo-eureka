export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          username: string
          full_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          username: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          username?: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          name: string
          description: string | null
          owner_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          description?: string | null
          owner_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          owner_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      boards: {
        Row: {
          id: string
          name: string
          description: string | null
          project_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          description?: string | null
          project_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          project_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      columns: {
        Row: {
          id: string
          name: string
          board_id: string
          position: number
          color: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          board_id: string
          position: number
          color?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          board_id?: string
          position?: number
          color?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      cards: {
        Row: {
          id: string
          column_id: string
          title: string
          description: string | null
          priority: 'high' | 'medium' | 'low'
          due_date: string | null
          assignee_id: string | null
          position: number
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          column_id: string
          title: string
          description?: string | null
          priority: 'high' | 'medium' | 'low'
          due_date?: string | null
          assignee_id?: string | null
          position: number
          created_by: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          column_id?: string
          title?: string
          description?: string | null
          priority?: 'high' | 'medium' | 'low'
          due_date?: string | null
          assignee_id?: string | null
          position?: number
          created_by?: string
          created_at?: string
          updated_at?: string
        }
      }
      labels: {
        Row: {
          id: string
          name: string
          color: string
          project_id: string
          created_at: string
        }
        Insert: {
          id: string
          name: string
          color: string
          project_id: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          color?: string
          project_id?: string
          created_at?: string
        }
      }
      card_labels: {
        Row: {
          id: string
          card_id: string
          label_id: string
          created_at: string
        }
        Insert: {
          id: string
          card_id: string
          label_id: string
          created_at?: string
        }
        Update: {
          id?: string
          card_id?: string
          label_id?: string
          created_at?: string
        }
      }
      card_comments: {
        Row: {
          id: string
          card_id: string
          user_id: string
          content: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          card_id: string
          user_id: string
          content: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          card_id?: string
          user_id?: string
          content?: string
          created_at?: string
          updated_at?: string
        }
      }
      card_versions: {
        Row: {
          id: string
          card_id: string
          title: string
          description: string | null
          priority: 'high' | 'medium' | 'low'
          due_date: string | null
          assignee_id: string | null
          column_id: string
          changed_by: string
          created_at: string
        }
        Insert: {
          id: string
          card_id: string
          title: string
          description?: string | null
          priority: 'high' | 'medium' | 'low'
          due_date?: string | null
          assignee_id?: string | null
          column_id: string
          changed_by: string
          created_at?: string
        }
        Update: {
          id?: string
          card_id?: string
          title?: string
          description?: string | null
          priority?: 'high' | 'medium' | 'low'
          due_date?: string | null
          assignee_id?: string | null
          column_id?: string
          changed_by?: string
          created_at?: string
        }
      }
      card_dependencies: {
        Row: {
          id: string
          card_id: string
          depends_on_card_id: string
          dependency_type: 'blocks' | 'is_blocked_by' | 'related_to'
          created_at: string
        }
        Insert: {
          id: string
          card_id: string
          depends_on_card_id: string
          dependency_type: 'blocks' | 'is_blocked_by' | 'related_to'
          created_at?: string
        }
        Update: {
          id?: string
          card_id?: string
          depends_on_card_id?: string
          dependency_type?: 'blocks' | 'is_blocked_by' | 'related_to'
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}