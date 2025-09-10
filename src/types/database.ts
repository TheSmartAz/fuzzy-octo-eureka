export interface User {
  id: string
  email: string
  username: string
  full_name?: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  name: string
  description?: string
  owner_id: string
  created_at: string
  updated_at: string
}

export interface Board {
  id: string
  name: string
  description?: string
  project_id: string
  created_at: string
  updated_at: string
}

export interface Column {
  id: string
  name: string
  board_id: string
  position: number
  color?: string
  created_at: string
  updated_at: string
}

export interface Card {
  id: string
  column_id: string
  title: string
  description?: string
  priority: 'high' | 'medium' | 'low'
  due_date?: string
  assignee_id?: string
  position: number
  created_by: string
  created_at: string
  updated_at: string
}

export interface CardLabel {
  id: string
  card_id: string
  label_id: string
  created_at: string
}

export interface Label {
  id: string
  name: string
  color: string
  project_id: string
  created_at: string
}

export interface CardComment {
  id: string
  card_id: string
  user_id: string
  content: string
  created_at: string
  updated_at: string
}

export interface CardVersion {
  id: string
  card_id: string
  title: string
  description?: string
  priority: 'high' | 'medium' | 'low'
  due_date?: string
  assignee_id?: string
  column_id: string
  changed_by: string
  created_at: string
}

export interface CardDependency {
  id: string
  card_id: string
  depends_on_card_id: string
  dependency_type: 'blocks' | 'is_blocked_by' | 'related_to'
  created_at: string
}