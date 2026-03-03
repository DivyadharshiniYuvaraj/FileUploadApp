import React, { useState, useRef } from "react";

function Profile({ user, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [name, setName]       = useState(user.name);
  const [saved, setSaved]     = useState(false);
  const fileRef               = useRef();

  function getInitials(n) {
    return n.split(" ").map(function (w) { return w[0]; })
      .join("").toUpperCase().slice(0, 2);
  }

  function handleSave() {
    if (!name.trim()) return;
    const updated = Object.assign({}, user, { name: name.trim() });
    localStorage.setItem("fv_user", JSON.stringify(updated));
    onUpdate(updated);
    setEditing(false);
    setSaved(true);
    setTimeout(function () { setSaved(false); }, 2500);
  }

  function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      const updated = Object.assign({}, user, { avatar: ev.target.result });
      localStorage.setItem("fv_user", JSON.stringify(updated));
      onUpdate(updated);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  return (
    <div className="profile-page">
      <div className="profile-card">

        {/* Avatar */}
        <div className="profile-avatar-wrapper">
          <div
            className="profile-avatar"
            onClick={function () { fileRef.current.click(); }}
            title="Click to change photo"
          >
            {user.avatar
              ? <img src={user.avatar} alt={user.name} />
              : <span>{getInitials(user.name)}</span>
            }
            <div className="avatar-overlay">📷</div>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleAvatarChange}
          />
          <p className="avatar-hint">Click photo to change</p>
        </div>

        {/* Info */}
        <div className="profile-info">
          <h2>My Profile</h2>

          {saved && (
            <div className="profile-saved">✅ Profile updated!</div>
          )}

          <div className="profile-field">
            <label>Full Name</label>
            {editing ? (
              <input
                className="profile-input"
                value={name}
                onChange={function (e) { setName(e.target.value); }}
                autoFocus
              />
            ) : (
              <p>{user.name}</p>
            )}
          </div>

          <div className="profile-field">
            <label>Email</label>
            <p>{user.email}</p>
          </div>

          <div className="profile-field">
            <label>Member Since</label>
            <p>{user.joined || "N/A"}</p>
          </div>

          <div className="profile-actions">
            {editing ? (
              <>
                <button className="btn-save" onClick={handleSave}>
                  💾 Save Changes
                </button>
                <button
                  className="btn-cancel"
                  onClick={function () { setEditing(false); setName(user.name); }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                className="btn-edit"
                onClick={function () { setEditing(true); }}
              >
                ✏️ Edit Profile
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Profile;