# 🚀 Quick Start Guide - JWT Training Project

Panduan cepat untuk menjalankan project JWT training untuk pembelajaran tim.

## 📋 Prerequisites

- Node.js (v18 atau lebih tinggi)
- npm atau yarn
- Git
- Akun Supabase (gratis)

## ⚡ Setup Cepat (5 Menit)

### 1. Clone & Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies  
cd ../frontend
npm install
```

### 2. Setup Supabase Database

1. Buka [supabase.com](https://supabase.com) dan sign up/login
2. Klik "New Project" dan isi:
   - Project Name: `jwt-training`
   - Database Password: (catat password ini!)
   - Region: Southeast Asia (Singapore)
3. Tunggu project setup selesai (2-3 menit)
4. Pergi ke Settings > API untuk mendapatkan:
   - Project URL
   - anon/public key
   - service_role key

### 3. Setup Environment Variables

```bash
# Copy file backend/.env.example ke backend/.env
cd backend
copy .env.example .env

# Edit backend/.env dan isi dengan credentials Supabase:
SUPABASE_URL=your_project_url
SUPABASE_ANON_KEY=your_anon_key  
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

```bash
# Setup frontend environment
cd ../frontend
copy .env.local.example .env.local
# File ini sudah siap pakai untuk development
```

### 4. Setup Database Table

Pergi ke Supabase Dashboard > SQL Editor dan jalankan:

```sql
-- Buat table users untuk authentication
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Buat index untuk performa
CREATE INDEX idx_users_email ON users(email);

-- Enable RLS (Row Level Security)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
```

### 5. Jalankan Development Servers

Terminal 1 - Backend:
```bash
cd backend
npm run dev
# Backend akan running di http://localhost:5000
```

Terminal 2 - Frontend:
```bash
cd frontend  
npm run dev
# Frontend akan running di http://localhost:3000
```

## 🧪 Test Setup

1. Buka http://localhost:3000
2. Klik tombol "Test Backend Connection" - harus menampilkan ✅
3. Klik tombol "Test Database Connection" - harus menampilkan ✅
4. Jika semua test passed, setup berhasil!

## 📚 Learning Path

### Day 1: Foundation
- ✅ Project setup dan environment
- 📖 Konsep dasar JWT authentication
- 🏗️ Architecture overview (frontend ↔ backend ↔ database)

### Day 2: Implementation
- 🔑 Implementasi authentication endpoints
- 🔐 Password hashing dengan bcrypt
- 🎫 JWT token generation dan validation

### Day 3: Security & Testing  
- 🛡️ Security best practices
- 🧪 Testing authentication flows
- 🚀 Deployment considerations

## 🆘 Troubleshooting

**Backend tidak bisa start:**
- Check apakah semua dependencies ter-install
- Pastikan file .env sudah diisi dengan benar
- Check apakah port 5000 tidak digunakan aplikasi lain

**Database connection failed:**  
- Pastikan Supabase credentials benar di .env
- Check apakah table users sudah dibuat
- Pastikan internet connection stabil

**Frontend tidak bisa connect ke backend:**
- Pastikan backend running di port 5000
- Check CORS configuration
- Pastikan .env.local sudah dibuat

## 📞 Support

Jika ada masalah saat setup, check:
1. README.md - untuk penjelasan lengkap
2. SUPABASE_SETUP.md - untuk panduan detail Supabase
3. File .env.example - untuk template environment variables

Happy learning! 🎉