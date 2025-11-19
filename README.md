# 🧾 Sistem Verifikasi Sertifikat – PT Indo Bismar

![Next.js](https://img.shields.io/badge/Frontend-Next.js-blue?logo=nextdotjs)
![Laravel](https://img.shields.io/badge/Backend-Laravel-red?logo=laravel)
![PHP](https://img.shields.io/badge/PHP-8.2-blue?logo=php)
![MySQL](https://img.shields.io/badge/Database-MySQL-blue?logo=mysql)
![License](https://img.shields.io/badge/License-Private-red)

Aplikasi ini digunakan untuk **memverifikasi keaslian sertifikat** yang diterbitkan oleh **PT Indo Bismar**.  
Sistem membantu pengguna memeriksa keabsahan sertifikat dengan cepat melalui halaman web berbasis **Laravel** (backend) dan **Next.js** (frontend).

---

## 🧩 Struktur Project
```text
verif-sertif-niu/
├── laravelback/   # Backend API & business logic (Laravel 12, PHP 8.2, MySQL)
└── frontend/      # Tampilan web (Next.js)
```

---

## ⚙️ Teknologi yang Digunakan
| Bagian | Teknologi |
|--------|-----------|
| **Frontend** | Next.js 15, React 19 |
| **Backend** | Laravel 12.3.0, PHP 8.2 |
| **Database** | MySQL |
| **Tools** | Composer, npm, Git, REST API |

---

## 🚀 Cara Menjalankan Project (Local Development)

### 1. Clone Repository
```bash
git clone <url-repo-ini>.git
cd "verif sertif niu"
```

---

### 2. Setup Backend (Laravel)

Masuk ke folder `laravelback`:
```bash
cd laravelback
composer install
```

Salin konfigurasi environment:
```bash
cp .env.example .env   # di Windows bisa pakai copy .env.example .env
```

Atur konfigurasi database MySQL di file `.env` (sesuaikan dengan server lokal kamu):
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=verif_sertif_niu
DB_USERNAME=root
DB_PASSWORD=your_password
```

Generate application key:
```bash
php artisan key:generate
```

Jalankan migrasi (dan seeding jika diperlukan):
```bash
php artisan migrate
# php artisan db:seed    # jika kamu punya seeder
```

Jalankan server Laravel:
```bash
php artisan serve
```

Secara default backend akan berjalan di:  
`http://127.0.0.1:8000`

---

### 3. Setup Frontend (Next.js)

Buka terminal baru, lalu masuk ke folder `frontend`:
```bash
cd frontend
npm install
```

Jika frontend butuh mengakses API Laravel, sesuaikan environment (opsional, contoh):
```bash
echo NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api > .env.local
```

Jalankan Next.js (development):
```bash
npm run dev
```

Frontend akan berjalan di:  
`http://localhost:3000`

---

## 🔗 Integrasi Frontend & Backend
Frontend akan memanggil endpoint API Laravel untuk melakukan verifikasi sertifikat.  
Contoh (pseudo-code) di Next.js:
```ts
const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/verifikasi?nomor=ABC123`);
const data = await res.json();
```

Contoh struktur response:
```json
{
  "status": "valid",
  "nama": "Budi Santoso",
  "sertifikat": "Pelatihan Operator Produksi",
  "tanggal": "2024-12-01"
}
```

---

## 📁 .gitignore (Rekomendasi)
Pastikan file sensitif dan build artefacts tidak di-commit ke repository:
```gitignore
# Laravel / PHP
laravelback/vendor
laravelback/storage/*.key
laravelback/.env

# Node modules
frontend/node_modules

# Next.js build
frontend/.next

# Logs
*.log
```

---

## 🧰 Perintah Singkat

| Tujuan | Perintah |
|--------|----------|
| Install dependency backend | `cd laravelback && composer install` |
| Jalankan backend (Laravel) | `cd laravelback && php artisan serve` |
| Jalankan migrasi database | `cd laravelback && php artisan migrate` |
| Install dependency frontend | `cd frontend && npm install` |
| Jalankan frontend (Next.js) | `cd frontend && npm run dev` |
| Commit perubahan | `git add . && git commit -m "update"` |
| Push ke remote | `git push origin main` |

---

## 📸 Preview *(opsional)*
> Tambahkan tangkapan layar halaman verifikasi di sini.  
> Contoh:
> - Halaman input nomor sertifikat.  
> - Hasil verifikasi **valid** / **tidak valid**.

---

## 👨‍💻 Pengembang
- **Haikal** – Fullstack Developer  
- **PT Indo Bismar** – Pemilik sistem dan data sertifikat

---

## 📜 Lisensi
Aplikasi ini bersifat **privat** dan dikembangkan khusus untuk keperluan internal **PT Indo Bismar**.  
Dilarang menyebarluaskan atau memodifikasi tanpa izin resmi dari pihak terkait.

---

## 💡 Catatan
- Pastikan backend berjalan **terlebih dahulu** sebelum frontend dijalankan.
- Untuk deployment (opsional):
  - Frontend → [Vercel](https://vercel.com/)
  - Backend → layanan hosting Laravel / VPS (misalnya Hostinger VPS, dll.)

---

> 🧠 **Dikembangkan oleh:** Haikal  
> Sistem ini dirancang untuk meningkatkan kepercayaan publik terhadap keaslian sertifikat resmi PT Indo Bismar.
