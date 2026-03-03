import React, { useRef, useState } from "react";
import { ACCEPTED_TYPES, MAX_MB } from "../utils/fileHelpers";

function DropZone({ onFiles }) {
  const inputRef = useRef();
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    onFiles([...e.dataTransfer.files]);
  }

  function handleChange(e) {
    onFiles([...e.target.files]);
    e.target.value = ""; // reset so same file can be picked again
  }

  return (
    <div
      className={"dropzone" + (isDragging ? " dragging" : "")}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current.click()}
    >
      <div className="dropzone-icon">☁️</div>
      <p className="dropzone-title">Drag &amp; drop files here</p>
      <p className="dropzone-sub">
        or <span className="link">click to browse</span>
      </p>
      <p className="dropzone-hint">
        Images, PDF, TXT, DOC · Max {MAX_MB}MB each
      </p>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ACCEPTED_TYPES.join(",")}
        style={{ display: "none" }}
        onChange={handleChange}
      />
    </div>
  );
}

export default DropZone;