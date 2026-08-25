-- =============================================================
-- SuratMenyurat — Skema Database Supabase
-- Jalankan file ini di SQL Editor Supabase Anda.
-- =============================================================

create extension if not exists "pgcrypto";

-- ---------- ENUM ----------
create type surat_status as enum ('draft', 'dikirim', 'diterima', 'diproses', 'selesai');

-- ---------- DESA ----------
create table public.desa (
  id uuid primary key default gen_random_uuid(),
  nama_desa text not null,
  kecamatan text not null,
  kabupaten text not null,
  provinsi text not null,
  alamat_lengkap text not null,
  kode_pos text,
  telepon text,
  email text,
  ttd_image text,
  created_at timestamptz not null default now()
);

-- ---------- PROFILES ----------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nama_lengkap text not null,
  jabatan text not null default 'Sekretaris Desa',
  desa_id uuid references public.desa (id) on delete set null,
  role text not null default 'admin' check (role in ('admin', 'staff')),
  created_at timestamptz not null default now()
);

-- ---------- SURAT ----------
create table public.surat (
  id uuid primary key default gen_random_uuid(),
  nomor_surat text not null unique,
  klasifikasi text not null default 'Umum',
  jenis_surat text not null default 'Undangan',
  perihal text not null,
  isi text not null,
  penerima_nama text not null,
  penerima_desa_id uuid references public.desa (id) on delete set null,
  penerima_jabatan text,
  pengirim_desa_id uuid references public.desa (id) on delete cascade,
  penanda_tangan_nama text not null,
  penanda_tangan_jabatan text not null default 'Kepala Desa',
  penanda_tangan_nip text,
  tembusan text[],
  lampiran integer not null default 0,
  status surat_status not null default 'draft',
  arah text not null default 'keluar' check (arah in ('keluar', 'masuk')),
  tanggal_surat date not null default current_date,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_surat_arah on public.surat (arah);
create index idx_surat_status on public.surat (status);
create index idx_surat_pengirim on public.surat (pengirim_desa_id);
create index idx_surat_penerima on public.surat (penerima_desa_id);

-- ---------- UPDATED_AT TRIGGER ----------
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_surat_updated
  before update on public.surat
  for each row execute function public.handle_updated_at();

-- ---------- AUTO CREATE PROFILE ----------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, nama_lengkap, jabatan, desa_id)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'nama_lengkap', 'Pengguna Baru'),
    coalesce(new.raw_user_meta_data ->> 'jabatan', 'Sekretaris Desa'),
    (new.raw_user_meta_data ->> 'desa_id')::uuid
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- RLS ----------
alter table public.desa enable row level security;
alter table public.profiles enable row level security;
alter table public.surat enable row level security;

create policy "Desa dapat dilihat semua pengguna terautentikasi"
  on public.desa for select to authenticated using (true);

create policy "Admin desa dapat menambah desa"
  on public.desa for insert to authenticated with check (true);

create policy "Pengguna melihat profil sendiri"
  on public.profiles for select to authenticated using (auth.uid() = id);

create policy "Pengguna memperbarui profil sendiri"
  on public.profiles for update to authenticated using (auth.uid() = id);

create policy "Surat keluar milik desa pengguna"
  on public.surat for select to authenticated
  using (
    (arah = 'keluar' and pengirim_desa_id = (select desa_id from public.profiles where id = auth.uid()))
    or
    (arah = 'masuk' and penerima_desa_id = (select desa_id from public.profiles where id = auth.uid()))
    or
    (arah = 'masuk' and penerima_desa_id is null)
  );

create policy "Buat surat"
  on public.surat for insert to authenticated with check (created_by = auth.uid());

create policy "Perbarui surat milik desa"
  on public.surat for update to authenticated
  using (
    pengirim_desa_id = (select desa_id from public.profiles where id = auth.uid())
  );

create policy "Hapus surat milik desa"
  on public.surat for delete to authenticated
  using (
    pengirim_desa_id = (select desa_id from public.profiles where id = auth.uid())
  );
