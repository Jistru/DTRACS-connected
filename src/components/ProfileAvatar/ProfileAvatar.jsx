// src/components/ProfileAvatar/ProfileAvatar.jsx
import React from 'react';
import { FaCirclePlus } from "react-icons/fa6";
import './ProfileAvatar.css';
import UserAvatar from "../UserAvatar/UserAvatar";

const ProfileAvatar = ({ avatar, isEditing, onButtonClick, fileInputRef, onFileChange }) => {
  const user = JSON.parse(sessionStorage.getItem("currentUser"));

  return (
    <div className="profile-avatar-container">
      <div className="profile-avatar">
        <UserAvatar user={user} size={120} />
      </div>

      {isEditing && (
        <>
          <button className="change-avatar-btn" onClick={onButtonClick}>
            <FaCirclePlus size={16} color="#2196F3" /> Change
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={onFileChange}
            accept="image/*"
            style={{ display: 'none' }}
          />
        </>
      )}
    </div>
  );
};

export default ProfileAvatar;