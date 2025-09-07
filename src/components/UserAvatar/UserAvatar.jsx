// src/components/UserAvatar/UserAvatar.jsx
import React from "react";
import "./UserAvatar.css";
import { generateAvatar } from "../../utils/iconGenerator"; // ✅ Use your new utility

const UserAvatar = ({ user, size = 40, className = "" }) => {
  const { avatar, first_name, last_name } = user || {};

  // ✅ Generate initials and color using iconGenerator
  const { initials, color } = generateAvatar(first_name, last_name);

  return (
    <div
      className={`user-avatar ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      {avatar ? (
        <img src={avatar} alt="Profile" className="user-avatar-img" />
      ) : (
        <div
          className="user-avatar-initials"
          style={{
            backgroundColor: color,
            fontSize: `${size * 0.4}px`,
            lineHeight: `${size}px`,
            width: `${size}px`,
            height: `${size}px`
          }}
        >
          {initials}
        </div>
      )}
    </div>
  );
};

export default UserAvatar;