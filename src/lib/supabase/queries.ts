import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

export async function getUser() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    return null
  }
  
  return user
}

export async function requireAuth() {
  const user = await getUser()
  if (!user) {
    notFound()
  }
  return user
}

export async function getProjects(userId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .or(`owner_id.eq.${userId}`)
  
  if (error) {
    throw error
  }
  
  return data
}

export async function getProject(projectId: string, userId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', projectId)
    .eq('owner_id', userId)
    .single()
  
  if (error) {
    throw error
  }
  
  return data
}

export async function getBoards(projectId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('boards')
    .select('*')
    .eq('project_id', projectId)
    .order('created_at', { ascending: true })
  
  if (error) {
    throw error
  }
  
  return data
}

export async function getBoard(boardId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('boards')
    .select(`
      *,
      columns (
        *,
        cards (
          *,
          assignee (
            id,
            username,
            full_name,
            avatar_url
          ),
          created_by (
            id,
            username,
            full_name,
            avatar_url
          ),
          card_labels (
            label (
              id,
              name,
              color
            )
          )
        )
      )
    `)
    .eq('id', boardId)
    .order('position', { referencedTable: 'columns' })
    .order('position', { referencedTable: 'cards' })
    .single()
  
  if (error) {
    throw error
  }
  
  return data
}

export async function createProject(project: {
  name: string
  description?: string
  owner_id: string
}) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('projects')
    .insert(project)
    .select()
    .single()
  
  if (error) {
    throw error
  }
  
  return data
}

export async function updateProject(projectId: string, updates: {
  name?: string
  description?: string
}) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('projects')
    .update(updates)
    .eq('id', projectId)
    .select()
    .single()
  
  if (error) {
    throw error
  }
  
  return data
}

export async function deleteProject(projectId: string) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', projectId)
  
  if (error) {
    throw error
  }
}