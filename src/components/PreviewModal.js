import React from "react";
import { getFileIcon, formatSize } from "../utils/fileHelpers";

function PreviewModal({ file, onClose }) {
  const isImage = file.type.startsWith("image/");
  const fileUrl = URL.createObjectURL(file.raw);

  // Close only when clicking the dark overlay (not inside the box)
  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-box">

        <button className="modal-close" onClick={onClose}>×</button>

        <p className="modal-title">
          {getFileIcon(file.type)} {file.name}
        </p>

        {isImage ? (
          <img src={fileUrl} alt={file.name} className="modal-image" />
        ) : (
          <div className="modal-doc">
            <div className="modal-doc-icon">{getFileIcon(file.type)}</div>
            <p>{file.name}</p>
            <p className="modal-doc-size">{formatSize(file.raw.size)}</p>
            <a href={fileUrl} download={file.name} className="btn btn-download">
              ⬇ Download to Preview
            </a>
          </div>
        )}

      </div>
    </div>
  );
}

export default PreviewModal;