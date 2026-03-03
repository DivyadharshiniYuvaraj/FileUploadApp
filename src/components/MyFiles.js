import React, { useState } from "react";
import PreviewModal from "./PreviewModal";

function MyFiles({ submittedFiles, onClearAll }) {
  const [previewFile, setPreviewFile] = useState(null);

  return (
    <div className="myfiles-page">
      <div className="container">

        {/* Header */}
        <div className="header">
          <div className="header-icon">📂</div>
          <h1>My Files</h1>
          <p>All your uploaded files in one place</p>
        </div>

        {/* Empty state */}
        {submittedFiles.length === 0 && (
          <div className="myfiles-empty">
            <div className="myfiles-empty-icon">🗂️</div>
            <h3>No files uploaded yet</h3>
            <p>Go to the Home page and upload some files first.</p>
          </div>
        )}

        {/* File list */}
        {submittedFiles.length > 0 && (
          <>
            <div className="file-list-header" style={{ marginBottom: 14 }}>
              <span>📁 {submittedFiles.length} file(s) uploaded</span>
              <button className="btn btn-clear" onClick={onClearAll}>
                🗑 Clear All
              </button>
            </div>

            <div className="myfiles-grid">
              {submittedFiles.map(function(file, i) {
                var isImage = file.type.startsWith("image/");
                var thumbUrl = isImage ? URL.createObjectURL(file.raw) : null;

                return (
                  <div
                    key={file.id + "-" + i}
                    className="myfiles-card"
                    onClick={function() { setPreviewFile(file); }}
                  >
                    {/* Thumbnail */}
                    <div className="myfiles-thumb">
                      {isImage
                        ? <img src={thumbUrl} alt={file.name} />
                        : <span className="myfiles-icon">
                            {file.type === "application/pdf"  ? "📄" :
                             file.type === "text/plain"        ? "📝" : "📎"}
                          </span>
                      }
                      <div className="myfiles-thumb-overlay">👁 Preview</div>
                    </div>

                    {/* Info */}
                    <div className="myfiles-card-info">
                      <p className="myfiles-card-name" title={file.name}>{file.name}</p>
                      <p className="myfiles-card-meta">
                        {file.type.split("/")[1].toUpperCase()} ·{" "}
                        {file.raw.size < 1024 * 1024
                          ? (file.raw.size / 1024).toFixed(1) + " KB"
                          : (file.raw.size / (1024 * 1024)).toFixed(1) + " MB"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Preview modal */}
      {previewFile && (
        <PreviewModal
          file={previewFile}
          onClose={function() { setPreviewFile(null); }}
        />
      )}
    </div>
  );
}

export default MyFiles;