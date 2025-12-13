# Fullstack Project (Express + React)

Dokumen ini adalah **panduan setup projek selepas clone dari GitHub**.

---

## 1. Keperluan Sistem

Pastikan perisian berikut telah dipasang:

* Node.js (LTS disyorkan)
* npm (datang bersama Node.js)
* Git
* MySQL / MariaDB (jika guna database)

Semak versi:

```bash
node -v
npm -v
git --version
```

---

## 2. Clone Repository

```bash
git clone https://github.com/4rif-fitri/fullstack.git
cd fullstack
```

---

## 3. Setup Backend (Express API)

Masuk ke folder backend:

```bash
cd express-api
npm install
```

Jika guna fail environment:

```bash
copy .env.example .env
```

Kemudian edit `.env` mengikut konfigurasi database dan port.

Jalankan server:

```bash
npm start
# atau
npm run dev
```

Secara default API akan berjalan di:

```
http://localhost:5000
```

---

## 4. Setup Frontend (React)

Buka terminal baru:

```bash
cd react-client
npm install
npm start
```

Jika guna Vite:

```bash
npm run dev
```

Frontend biasanya berjalan di:

```
http://localhost:3000
```

atau

```
http://localhost:5173
```

---

## 5. Setup Database (Jika Berkaitan)

Fail SQL disediakan:

```
backendjs.sql
```

Import ke MySQL:

```sql
SOURCE backendjs.sql;
```

Pastikan konfigurasi database dalam fail `.env` betul.

---

## 6. Struktur Folder Projek

```
fullstack/
├─ express-api/      # Backend (Express)
├─ react-client/     # Frontend (React)
├─ backendjs.sql     # Database
├─ .gitignore
└─ README.md
```

---

## 7. .gitignore (Penting)

Fail/folder berikut **tidak dimasukkan ke GitHub**:

```
node_modules/
.env
dist/
build/
```

---

## 8. Jalankan Frontend & Backend Serentak (Optional)

Install `concurrently` di root projek:

```bash
npm init -y
npm install concurrently --save-dev
```

Tambah script dalam `package.json` (root):

```json
"scripts": {
  "dev": "concurrently \"npm start --prefix express-api\" \"npm start --prefix react-client\""
}
```

Jalankan:

```bash
npm run dev
```

---

## 9. Masalah Biasa

**Folder kosong lepas clone**
→ Pastikan folder `express-api` dan `react-client` bukan submodule

**Port conflict**
→ Tukar port dalam `.env` atau konfigurasi React

**Frontend tak connect ke backend**
→ Pastikan URL API betul (`localhost:5000`)

---

## 10. Nota

* Jangan jalankan `git init` dalam folder `express-api` atau `react-client`
* Git hanya di-root folder `fullstack`

---

📌 Projek ini menggunakan konsep **monorepo (1 repo, 2 app)**.
