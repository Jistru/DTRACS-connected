// src/components/ProfileInfoCard/ProfileInfoCard.jsx
import React from 'react';
import EditButton from '../EditButton/EditButton';
import './ProfileInfoCard.css';

const ProfileInfoCard = ({ userData, isEditing, toggleEditMode }) => {
  const fields = [];

  if (userData.role === "school") {
    fields.push(
      { key: 'position', label: 'Position', value: userData.position },
      { key: 'school', label: 'School', value: userData.school_name },
      { key: 'schoolAddress', label: 'School Address', value: userData.school_address }
    );
  }

  if (userData.role === "office") {
    fields.push(
      { key: 'office', label: 'Office', value: userData.office },
      { key: 'section', label: 'Section', value: userData.section_designation },
      { 
        key: 'address', 
        label: 'Address', 
        value: 'Nong Sto. Domingo, Biñan City, Laguna, 4024' 
      }
    );
  }

  fields.push(
    { key: 'email', label: 'Email', value: userData.email },
    { key: 'contactNumber', label: 'Contact Number', value: userData.contact_number }
  );

  return (
    <div className="profile-info-card">
      <EditButton isEditing={isEditing} onToggle={toggleEditMode} />

      <h2 className="profile-title">PROFILE INFORMATION</h2>

      <div className="profile-details">
        <div className="profile-row">
          <span className="label">Name:</span>
          <span className="value">
            {userData.first_name} {userData.middle_name} {userData.last_name}
          </span>
        </div>

        {fields.map((field) => (
          <div className="profile-row" key={field.key}>
            <span className="label">{field.label}:</span>
            <span className="value">{field.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfileInfoCard;