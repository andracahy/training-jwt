# Panduan Setup Supabase untuk JWT Training

## Step 1: Buat Akun Supabase
1. Buka https://supabase.com
2. Klik "Start your project" 
3. Sign up dengan GitHub atau email
4. Verifikasi email jika diperlukan

## Step 2: Create New Project
1. Di dashboard Supabase, klik "New Project"
2. Pilih organization (biasanya personal account)
3. Isi detail project:
   - **Name**: `jwt-training`
   - **Database Password**: Buat password yang kuat (simpan ini!)
   - **Region**: Singapore (untuk Indonesia)
4. Klik "Create new project"
5. Tunggu ~2 menit untuk setup selesai

## Step 3: Get Database Credentials
1. Di project dashboard, pilih tab "Settings"
2. Pilih "Database" dari sidebar
3. Scroll ke section "Connection parameters"
4. Copy informasi berikut:
   - **Host**: `xxx.supabase.co`
   - **Database name**: `postgres` 
   - **Port**: `5432`
   - **User**: `postgres`
   - **Password**: Password yang Anda buat tadi

## Step 4: Get API Keys
1. Di project dashboard, pilih tab "Settings"
2. Pilih "API" dari sidebar  
3. Copy kedua keys ini:
   - **anon public**: `eyJhbGciOiJIUzI1NiIs...` (untuk frontend)
   - **service_role**: `eyJhbGciOiJIUzI1NiIs...` (untuk backend, RAHASIA!)

## Step 5: Get Project URL
1. Masih di halaman API settings
2. Copy **Project URL**: `https://xxx.supabase.co`

## Informasi yang Diperlukan untuk Development:
```
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs... (RAHASIA!)
DATABASE_URL=postgresql://postgres:password@xxx.supabase.co:5432/postgres
```

## Next Step
Setelah mendapatkan credentials, kembali ke development dan saya akan help setup backend dengan koneksi database.

**PENTING**: Jangan commit credentials ke git! File .env sudah di-ignore.