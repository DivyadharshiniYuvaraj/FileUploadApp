import React, { useRef } from "react";
import { ACCEPTED_TYPES, formatSize, getFileIcon } from "../utils/fileHelpers";

function FileCard({ file, onDelete, onReplace, onPreview }) {
  const replaceRef = useRef();
  const isImage = file.type.startsWith("image/");
  const thumbUrl = isImage ? URL.createObjectURL(file.raw) : null;

  function handleReplace(e) {
    const newFile = e.target.files[0];
    if (newFile) onReplace(newFile);
    e.target.value = "";
  }

  return (
    <div className="file-card">

      {/* Thumbnail or icon — click to preview */}
      <div className="file-thumb" onClick={onPreview}>
        {isImage
          ? <img src={thumbUrl} alt={file.name} />
          : <span>{getFileIcon(file.type)}</span>
        }
      </div>

      {/* File name + size */}
      <div className="file-info">
        <p className="file-name">{file.name}</p>
        <p className="file-meta">
          {formatSize(file.raw.size)} · {file.type.split("/")[1].toUpperCase()}
        </p>
      </div>

      {/* Action buttons */}
      <div className="file-actions">
        <button className="btn btn-preview" onClick={onPreview}>👁 Preview</button>
        <button className="btn btn-replace" onClick={() => replaceRef.current.click()}>🔄 Replace</button>
        <button className="btn btn-delete"  onClick={onDelete}>🗑 Delete</button>
      </div>

      {/* Hidden replace input */}
      <input
        ref={replaceRef}
        type="file"
        accept={ACCEPTED_TYPES.join(",")}
        style={{ display: "none" }}
        onChange={handleReplace}
      />
    </div>
  );
}

export default FileCard;