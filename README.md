# 📁 FileVault — File Upload & Preview App

A simple React app where users can sign up, log in, upload files, preview them, and manage their uploads.

---

## 🚀 Getting Started

```bash
# 1. Create the app (skip if already done)
npx create-react-app file-upload-app

# 2. Move into the folder
cd file-upload-app

# 3. Install dependencies
npm install

# 4. Start the app
npm start
```

App runs at **http://localhost:3000**

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Top navigation bar with profile dropdown
│   ├── Login.js           # Login page
│   ├── Signup.js          # Signup page
│   ├── Profile.js         # Profile page (edit name, change avatar)
│   ├── MyFiles.js         # Uploaded files gallery page
│   ├── DropZone.js        # Drag & drop file upload area
│   ├── FileCard.js        # Single file row with preview/replace/delete
│   └── PreviewModal.js    # Full-screen file preview popup
├── utils/
│   └── fileHelpers.js     # Validation, formatting, file icons
├── App.js                 # Main app — routing & state
├── App.css                # All styles
└── index.js               # Entry point
```

---

## ✨ Features

- **Auth** — Sign up and log in (stored in localStorage)
- **Upload** — Drag & drop or click to browse
- **Validation** — Checks file type and size (max 5MB)
- **Preview** — Images show full preview, documents get a download link
- **Replace / Delete** — Manage files before submitting
- **My Files** — View all submitted files in a grid gallery
- **Profile** — Edit your name and change your profile photo
- **Navbar** — Sticky top bar with avatar, dropdown menu

---

## 📎 Supported File Types

| Type | Formats |
|------|---------|
| Images | JPG, PNG, GIF, WEBP |
| Documents | PDF, TXT, DOC, DOCX |

**Max size:** 5 MB per file

---

## 🛠 Built With

- [React](https://reactjs.org/) — UI library
- Plain CSS — No external UI framework
- localStorage — Auth persistence (no backend)

---

## 📌 Notes

- This app uses **localStorage** for auth — for production, replace with a real backend and secure authentication.
- Files are stored in **memory only** (React state) — they are lost on page refresh. A real app would upload files to a server or cloud storage.
