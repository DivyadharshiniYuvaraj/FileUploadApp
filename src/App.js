import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Profile from "./components/profile";
import DropZone from "./components/DropZone";
import FileCard from "./components/FileCard";
import PreviewModal from "./components/PreviewModal";
import MyFiles from "./components/MyFiles";
import { validateFile } from "./utils/fileHelpers";
import "./App.css";

function App() {
  // ── Auth state ──
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login"); // login | signup | home | profile

  // ── File state ──
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState([]);
  const [previewFile, setPreviewFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedFiles, setSubmittedFiles] = useState([]); // ← NEW: persists after reset

  // ── Auth handlers ──
  function handleLogin(loggedInUser) {
    setUser(loggedInUser);
    setPage("home");
  }

  function handleLogout() {
    setUser(null);
    setFiles([]);
    setErrors([]);
    setSubmitted(false);
    setPage("login");
  }

  function handleNavigate(dest) {
    if (dest === "logout") { handleLogout(); return; }
    setPage(dest);
  }

  // ── File handlers ──
  function handleAddFiles(rawFiles) {
    var newErrors = [];
    var newFiles = [];
    rawFiles.forEach(function (raw) {
      var error = validateFile(raw);
      if (error) { newErrors.push('"' + raw.name + '": ' + error); return; }
      var isDuplicate = files.some(function (f) { return f.name === raw.name; });
      if (isDuplicate) { newErrors.push('"' + raw.name + '": Already added.'); return; }
      newFiles.push({
        id: Math.random().toString(36).slice(2, 10),
        name: raw.name,
        type: raw.type,
        raw: raw,
      });
    });
    setErrors(newErrors);
    setFiles(function (prev) { return prev.concat(newFiles); });
  }

  function handleDelete(id) {
    setFiles(function (prev) { return prev.filter(function (f) { return f.id !== id; }); });
  }

  function handleReplace(id, rawFile) {
    var error = validateFile(rawFile);
    if (error) { setErrors(['"' + rawFile.name + '": ' + error]); return; }
    setErrors([]);
    setFiles(function (prev) {
      return prev.map(function (f) {
        if (f.id !== id) return f;
        return { id: f.id, name: rawFile.name, type: rawFile.type, raw: rawFile };
      });
    });
  }

  function handleSubmit() {
    if (files.length === 0) return;
    setSubmittedFiles(function (prev) { return prev.concat(files); }); // ← save copies
    setSubmitted(true);
  }

  function handleReset() {
    setFiles([]);
    setErrors([]);
    setSubmitted(false);
    setPreviewFile(null);
  }

  // ── Render current page ──
  function renderPage() {
    if (!user) {
      if (page === "signup")
        return <Signup onLogin={handleLogin} onNavigate={handleNavigate} />;
      return <Login onLogin={handleLogin} onNavigate={handleNavigate} />;
    }

    if (page === "myfiles")
      return (
        <MyFiles
          submittedFiles={submittedFiles}
          onClearAll={function () { setSubmittedFiles([]); }}
        />
      );

    if (page === "profile")
      return (
        <Profile
          user={user}
          onUpdate={function (updated) { setUser(updated); }}
        />
      );

    // Home — file upload
    // Home — file upload
    return (
      <div className="app-body">
        <div className="container">

          <div className="header">
            <div className="header-icon">📁</div>
            <h1>File Upload &amp; Preview</h1>
            <p>Hello, <strong>{user.name.split(" ")[0]}</strong>! Upload and manage your files below.</p>
          </div>

          {/* ── Upload area — hidden after submit ── */}
          {!submitted && (
            <>
              <DropZone onFiles={handleAddFiles} />

              {errors.length > 0 && (
                <div className="error-box">
                  {errors.map(function (err, i) { return <p key={i}>⚠️ {err}</p>; })}
                </div>
              )}

              {files.length > 0 && (
                <div className="file-list">
                  <div className="file-list-header">
                    <span>📂 {files.length} file(s) ready</span>
                    <button className="btn btn-clear" onClick={handleReset}>🧹 Clear All</button>
                  </div>
                  {files.map(function (file) {
                    return (
                      <FileCard
                        key={file.id}
                        file={file}
                        onDelete={function () { handleDelete(file.id); }}
                        onReplace={function (r) { handleReplace(file.id, r); }}
                        onPreview={function () { setPreviewFile(file); }}
                      />
                    );
                  })}
                </div>
              )}

              {files.length > 0 && (
                <button className="btn btn-submit" onClick={handleSubmit}>
                  🚀 Submit {files.length} File(s)
                </button>
              )}

              {files.length === 0 && (
                <p className="empty-state">No files yet. Drop some files above!</p>
              )}
            </>
          )}

          {/* ── After submit: show success banner + uploaded file list ── */}
          {submitted && (
            <>
              <div className="success-box">
                <div>🎉</div>
                <h2>Submitted Successfully!</h2>
                <p>{files.length} file(s) uploaded.</p>
                <button className="btn btn-reset" onClick={handleReset}>
                  ↩ Upload More
                </button>
              </div>

              {/* Uploaded files remain visible here */}
              <div className="file-list" style={{ marginTop: 24 }}>
                <div className="file-list-header">
                  <span>✅ Uploaded Files ({files.length})</span>
                </div>
                {files.map(function (file) {
                  return (
                    <FileCard
                      key={file.id}
                      file={file}
                      onDelete={function () { handleDelete(file.id); }}
                      onReplace={function (r) { handleReplace(file.id, r); }}
                      onPreview={function () { setPreviewFile(file); }}
                    />
                  );
                })}
              </div>
            </>
          )}

        </div>

        {previewFile && (
          <PreviewModal
            file={previewFile}
            onClose={function () { setPreviewFile(null); }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar
        user={user}
        onNavigate={handleNavigate}
        currentPage={page}
      />
      {renderPage()}
    </div>
  );
}

export default App;