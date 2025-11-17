# Emydn Tools - Template Design Generator

Platform web untuk membuat desain template dengan mudah. Tanpa backend, hanya menggunakan HTML, CSS (Tailwind), dan JavaScript vanilla + Firebase.

## 🚀 Fitur

- ✅ **50 Template Siap Pakai** - Undangan, CV, Invoice, Poster, Banner, Sertifikat, dll
- ✅ **Editor Drag & Drop** - Edit teks, resize, ubah warna, ubah font
- ✅ **Form Generator Otomatis** - Form otomatis dibuat dari template
- ✅ **Export PNG/PDF** - Dengan watermark otomatis
- ✅ **Validasi Export** - Hanya bisa export 1x per 7 hari
- ✅ **Firebase Auth** - Login dengan Google
- ✅ **UI Clean & Minimalis** - Warna merah gelap Emydn (#A3001B)

## 📦 Struktur Project

```
/
├── index.html          # Landing page
├── login.html          # Halaman login
├── dashboard.html      # Dashboard template
├── editor.html         # Editor template
├── js/
│   ├── firebase.js     # Firebase config
│   ├── auth.js         # Authentication
│   ├── templates.js    # Template management
│   ├── editor.js       # Editor functionality
│   └── export.js       # Export functionality
├── css/
│   └── tailwind.css    # Tailwind CSS
└── templates/
    ├── undangan-pernikahan.html
    ├── cv-modern.html
    ├── invoice-minimalis.html
    └── ... (50 templates)
```

## 🔧 Setup

1. **Install Tailwind CSS** (jika belum):
   ```bash
   npm install -D tailwindcss
   npx tailwindcss init
   ```

2. **Build Tailwind CSS**:
   ```bash
   npx tailwindcss -i ./css/tailwind.css -o ./css/output.css --watch
   ```

   Atau gunakan CDN Tailwind di HTML (untuk development cepat):
   ```html
   <script src="https://cdn.tailwindcss.com"></script>
   ```

3. **Deploy ke Firebase Hosting**:
   ```bash
   firebase init hosting
   firebase deploy
   ```

## 🎨 Warna Utama

- **Merah Gelap Emydn**: `#A3001B`
- **Putih**: `#FFFFFF`
- **Abu Gelap**: `#1a1a1a`

## 📝 Cara Menggunakan

1. Login dengan Google
2. Pilih template dari dashboard
3. Isi form input sesuai field template
4. Aktifkan "Edit Mode" untuk drag & drop, resize, edit teks
5. Export sebagai PNG atau PDF (maksimal 1x per 7 hari)

## 🔥 Firebase Config

Firebase config sudah terintegrasi di `js/firebase.js`:
- Auth Domain: emydntools.firebaseapp.com
- Database: Realtime Database
- Storage: Firebase Storage (optional)

## 📄 License

© 2024 Emydn Group

