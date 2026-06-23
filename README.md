# E-Inventory System
### Sistem Manajemen Inventaris Barang

**Nama:** Ahmad Safaraz  
**NIM:** 312410176  
**Mata Kuliah:** Pemrograman Web 2  
**Tema:** Sistem Manajemen Inventaris Barang (E-Inventory)

---

## 📋 Deskripsi Proyek

E-Inventory adalah aplikasi web berbasis **Decoupled Architecture** untuk mengelola data inventaris barang, kategori, dan supplier. Dibangun menggunakan **CodeIgniter 4** sebagai REST API backend dan **VueJS 3** sebagai SPA frontend.

---

## 🛠️ Teknologi yang Digunakan

| Komponen | Teknologi |
|----------|-----------|
| Backend  | PHP CodeIgniter 4 (REST API) |
| Frontend | VueJS 3 (CDN, SPA) |
| UI Framework | TailwindCSS (CDN) |
| HTTP Client | Axios |
| Database | MySQL (XAMPP) |

---

## 🗄️ Skema Relasi Database

> Screenshot skema tabel dari phpMyAdmin Designer

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/61d6c69d-5bf6-4e5a-8d6c-f6760f7afa8e" />


### Struktur Tabel:
- **users** - Data admin login (id, nama, email, password, token)
- **kategori** - Kategori barang (id, nama_kategori, deskripsi)
- **supplier** - Data supplier (id, nama_supplier, alamat, telepon)
- **barang** - Data barang (id, kode_barang, nama_barang, stok, harga, id_kategori, id_supplier)

---

## 🔐 Uji Coba API (Postman)

### Akses tanpa token → Error 401
> Screenshot bukti proteksi token

![Error 401]<img width="1920" height="1080" alt="Screenshot (333)" src="https://github.com/user-attachments/assets/d43cc18c-2b9e-4c23-a161-b5069c9ec6ba" />


---

## 📱 Screenshot Aplikasi

### Halaman Login
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/987d0b42-8bb9-423f-aeaa-172e3b36f3e7" />


### Dashboard Admin
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/2dcd4683-3bfe-4f19-9f7a-641137d1a76f" />


### Form Modal Tambah Data
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/c40180e1-db4b-48dd-82c8-b82397a3c9d0" />


### Tabel Data Barang
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/57255f47-e755-444e-bde9-51787934d4e0" />


---

## 🚀 Cara Menjalankan Proyek

### Prasyarat
- XAMPP (Apache + MySQL)
- Browser modern

### Backend (CodeIgniter 4)
1. Copy folder `backend-api` ke `C:\xampp\htdocs\`
2. Buka phpMyAdmin, buat database `db_inventory`
3. Import file SQL dari `backend-api/database.sql`
4. Edit `backend-api/.env`:
