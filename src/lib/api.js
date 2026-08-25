import { isSupabaseConfigured, supabase } from './supabase'
import { mockAuth, mockDb } from './mockApi'

export const DEMO_MODE = !isSupabaseConfigured

async function requireSupabase() {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase belum dikonfigurasi. Isi file .env terlebih dahulu.')
  }
  return supabase
}

export const api = {
  async getSession() {
    if (DEMO_MODE) return mockAuth.getSession()
    const sb = await requireSupabase()
    const { data } = await sb.auth.getSession()
    return data.session
      ? { userId: data.session.user.id, email: data.session.user.email }
      : null
  },

  async getUserProfile(session) {
    if (!session) return null
    if (DEMO_MODE) return mockAuth.getUserProfile(session)
    const sb = await requireSupabase()
    const { data } = await sb
      .from('profiles')
      .select('id, nama_lengkap, jabatan, desa_id, role, email')
      .eq('id', session.userId)
      .single()
    if (data && !data.email) data.email = session.email
    return data
  },

  async signIn({ email, password }) {
    if (DEMO_MODE) return mockAuth.signIn({ email, password })
    const sb = await requireSupabase()
    const { error } = await sb.auth.signInWithPassword({ email, password })
    if (error) throw new Error(error.message)
    const profile = await this.getUserProfile({ userId: (await sb.auth.getSession()).data.session.user.id, email })
    return profile
  },

  async signUp(payload) {
    if (DEMO_MODE) return mockAuth.signUp(payload)
    const sb = await requireSupabase()
    const { error } = await sb.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        data: {
          nama_lengkap: payload.nama_lengkap,
          jabatan: payload.jabatan,
          desa_id: payload.desa_id,
        },
      },
    })
    if (error) throw new Error(error.message)
    const profile = await this.getUserProfile({
      userId: (await sb.auth.getSession()).data.session?.user.id,
      email: payload.email,
    })
    return profile ?? { id: null, email: payload.email, nama_lengkap: payload.nama_lengkap }
  },

  async signOut() {
    if (DEMO_MODE) return mockAuth.signOut()
    const sb = await requireSupabase()
    await sb.auth.signOut()
  },

  async listDesa() {
    if (DEMO_MODE) return mockDb.listDesa()
    const sb = await requireSupabase()
    const { data, error } = await sb
      .from('desa')
      .select('*')
      .order('nama_desa', { ascending: true })
    if (error) throw new Error(error.message)
    return data
  },

  async createDesa(payload) {
    if (DEMO_MODE) return mockDb.createDesa(payload)
    const sb = await requireSupabase()
    const { data, error } = await sb.from('desa').insert(payload).select().single()
    if (error) throw new Error(error.message)
    return data
  },

  async updateDesa(id, patch) {
    if (DEMO_MODE) return mockDb.updateDesa(id, patch)
    const sb = await requireSupabase()
    const { data, error } = await sb
      .from('desa')
      .update(patch)
      .eq('id', id)
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  async listSurat() {
    if (DEMO_MODE) return mockDb.listSurat()
    const sb = await requireSupabase()
    const { data, error } = await sb
      .from('surat')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw new Error(error.message)
    return data
  },

  async getSurat(id) {
    if (DEMO_MODE) return mockDb.getSurat(id)
    const sb = await requireSupabase()
    const { data, error } = await sb.from('surat').select('*').eq('id', id).single()
    if (error) throw new Error(error.message)
    return data
  },

  async createSurat(payload) {
    if (DEMO_MODE) return mockDb.createSurat(payload)
    const sb = await requireSupabase()
    const user = (await sb.auth.getSession()).data.session?.user
    const { data, error } = await sb
      .from('surat')
      .insert({ ...payload, created_by: user?.id })
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  async updateSurat(id, patch) {
    if (DEMO_MODE) return mockDb.updateSurat(id, patch)
    const sb = await requireSupabase()
    const { data, error } = await sb
      .from('surat')
      .update(patch)
      .eq('id', id)
      .select()
      .single()
    if (error) throw new Error(error.message)
    return data
  },

  async deleteSurat(id) {
    if (DEMO_MODE) return mockDb.deleteSurat(id)
    const sb = await requireSupabase()
    const { error } = await sb.from('surat').delete().eq('id', id)
    if (error) throw new Error(error.message)
  },
}
