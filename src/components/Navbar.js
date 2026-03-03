import React, { useState } from "react";

function Navbar({ user, onNavigate, currentPage }) {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    function getInitials(name) {
        if (!name) return "?";
        return name.split(" ").map(function (w) { return w[0]; })
            .join("").toUpperCase().slice(0, 2);
    }

    function close() { setDropdownOpen(false); }

    return (
        <nav className="navbar">
            {/* Logo */}
            <div className="navbar-logo" onClick={function () { close(); onNavigate("home"); }}>
                📁 <span>FileVault</span>
            </div>

            <div className="navbar-right">
                {user ? (
                    <div className="nav-profile-wrapper">

                        <button
                            className="nav-avatar"
                            onClick={function () { setDropdownOpen(!dropdownOpen); }}
                            title={user.name}
                        >
                            {user.avatar
                                ? <img src={user.avatar} alt={user.name} />
                                : <span>{getInitials(user.name)}</span>
                            }
                        </button>

                        {dropdownOpen && (
                            <div className="nav-dropdown">
                                <div className="nav-dropdown-header">
                                    <strong>{user.name}</strong>
                                    <small>{user.email}</small>
                                </div>

                                <hr />

                                <button onClick={function () { close(); onNavigate("profile"); }}>
                                    👤 My Profile
                                </button>

                                <button onClick={function () { close(); onNavigate("myfiles"); }}>
                                    📂 My Files
                                </button>

                                <hr />

                                <button className="logout-btn" onClick={function () { close(); onNavigate("logout"); }}>
                                    🚪 Log Out
                                </button>
                            </div>
                        )}

                    </div>
                ) : (
                    <div className="nav-auth-btns">
                        <button
                            className={"btn-nav" + (currentPage === "login" ? " active" : "")}
                            onClick={function () { onNavigate("login"); }}
                        >Log In</button>
                        <button
                            className="btn-nav btn-nav-primary"
                            onClick={function () { onNavigate("signup"); }}
                        >Sign Up</button>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;