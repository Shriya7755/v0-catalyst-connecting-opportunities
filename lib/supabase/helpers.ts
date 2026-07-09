/**
 * Database Helper Functions
 * 
 * Common database operations for the opportunity platform.
 * These functions handle authentication and provide a clean API for CRUD operations.
 */

import { createClient as createServerClient } from './server'
import { createClient as createBrowserClient } from './client'

// ============================================
// OPPORTUNITIES
// ============================================

export async function getOpportunities(filters?: {
  status?: 'open' | 'closed' | 'filled'
  category?: string
  remote?: boolean
  limit?: number
}) {
  const client = createBrowserClient()
  
  let query = client
    .from('opportunities')
    .select(`
      *,
      profiles:user_id(first_name, last_name, email)
    `)
    .order('created_at', { ascending: false })

  if (filters?.status) {
    query = query.eq('status', filters.status)
  }
  if (filters?.category) {
    query = query.eq('category', filters.category)
  }
  if (filters?.remote !== undefined) {
    query = query.eq('remote', filters.remote)
  }
  if (filters?.limit) {
    query = query.limit(filters.limit)
  }

  const { data, error } = await query
  if (error) throw error
  return data
}

export async function getOpportunityById(id: string) {
  const client = createBrowserClient()
  
  const { data, error } = await client
    .from('opportunities')
    .select(`
      *,
      profiles:user_id(first_name, last_name, email, bio)
    `)
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function createOpportunity(opportunity: {
  title: string
  description: string
  category: string
  location?: string
  remote?: boolean
  salary_min?: number
  salary_max?: number
  required_skills?: string[]
  experience_level?: 'beginner' | 'intermediate' | 'expert'
  deadline?: string
}) {
  const client = await createServerClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) throw new Error('User not authenticated')

  const { data, error } = await client
    .from('opportunities')
    .insert({
      user_id: user.id,
      ...opportunity
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateOpportunity(
  id: string,
  updates: Partial<{
    title: string
    description: string
    status: 'open' | 'closed' | 'filled'
    location: string
    salary_min: number
    salary_max: number
  }>
) {
  const client = await createServerClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) throw new Error('User not authenticated')

  const { data, error } = await client
    .from('opportunities')
    .update(updates)
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single()

  if (error) throw error
  return data
}

// ============================================
// APPLICATIONS
// ============================================

export async function applyToOpportunity(
  opportunityId: string,
  coverLetter: string
) {
  const client = await createServerClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) throw new Error('User not authenticated')

  const { data, error } = await client
    .from('applications')
    .insert({
      opportunity_id: opportunityId,
      user_id: user.id,
      cover_letter: coverLetter
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getUserApplications() {
  const client = await createServerClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) throw new Error('User not authenticated')

  const { data, error } = await client
    .from('applications')
    .select(`
      *,
      opportunities(
        id,
        title,
        company:user_id(first_name, last_name),
        status
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function getOpportunityApplications(opportunityId: string) {
  const client = await createServerClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) throw new Error('User not authenticated')

  // Verify user owns this opportunity
  const { data: opportunity, error: oppError } = await client
    .from('opportunities')
    .select('user_id')
    .eq('id', opportunityId)
    .single()

  if (oppError || opportunity?.user_id !== user.id) {
    throw new Error('Not authorized')
  }

  const { data, error } = await client
    .from('applications')
    .select(`
      *,
      user:user_id(
        first_name,
        last_name,
        email,
        bio
      )
    `)
    .eq('opportunity_id', opportunityId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function updateApplicationStatus(
  applicationId: string,
  status: 'pending' | 'reviewed' | 'rejected' | 'accepted'
) {
  const client = await createServerClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) throw new Error('User not authenticated')

  const { data, error } = await client
    .from('applications')
    .update({ status })
    .eq('id', applicationId)
    .select()
    .single()

  if (error) throw error
  return data
}

// ============================================
// PROFILES
// ============================================

export async function getUserProfile() {
  const client = await createServerClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) throw new Error('User not authenticated')

  const { data, error } = await client
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (error) throw error
  return data
}

export async function updateProfile(updates: {
  first_name?: string
  last_name?: string
  bio?: string
  location?: string
  skills?: string[]
  experience_level?: 'beginner' | 'intermediate' | 'expert'
  avatar_url?: string
}) {
  const client = await createServerClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) throw new Error('User not authenticated')

  const { data, error } = await client
    .from('profiles')
    .update({
      ...updates,
      updated_at: new Date().toISOString()
    })
    .eq('id', user.id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getProfileById(userId: string) {
  const client = createBrowserClient()
  
  const { data, error } = await client
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) throw error
  return data
}

// ============================================
// INTERACTIONS (Saves, Views)
// ============================================

export async function saveOpportunity(opportunityId: string) {
  const client = await createServerClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) throw new Error('User not authenticated')

  const { data, error } = await client
    .from('interactions')
    .insert({
      user_id: user.id,
      opportunity_id: opportunityId,
      interaction_type: 'save'
    })
    .select()
    .single()

  if (error) {
    // If duplicate, it already exists - which is fine
    if (error.code !== '23505') throw error
    return null
  }
  
  return data
}

export async function removeSavedOpportunity(opportunityId: string) {
  const client = await createServerClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) throw new Error('User not authenticated')

  const { error } = await client
    .from('interactions')
    .delete()
    .eq('user_id', user.id)
    .eq('opportunity_id', opportunityId)
    .eq('interaction_type', 'save')

  if (error) throw error
  return true
}

export async function getSavedOpportunities() {
  const client = await createServerClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) throw new Error('User not authenticated')

  const { data, error } = await client
    .from('interactions')
    .select(`
      opportunity_id,
      opportunities(*)
    `)
    .eq('user_id', user.id)
    .eq('interaction_type', 'save')

  if (error) throw error
  return data?.map(item => item.opportunities) || []
}

export async function recordView(opportunityId: string) {
  const client = createBrowserClient()
  const { data: { user } } = await client.auth.getUser()
  
  if (!user) return // Views from anonymous users are okay

  const { error } = await client
    .from('interactions')
    .insert({
      user_id: user.id,
      opportunity_id: opportunityId,
      interaction_type: 'view'
    })
    .select()
    .single()

  // Ignore duplicate errors
  if (error && error.code !== '23505') {
    console.warn('Failed to record view:', error)
  }
}
