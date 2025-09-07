// src/components/EditLinks/EditLinks.jsx
import React from 'react';
import './EditLinks.css';

// ✅ Format number as user types: 0912 345 6789
const formatContactNumber = (value) => {
  const digitsOnly = value.replace(/[^0-9]/g, '');
  
  if (digitsOnly.startsWith('63') && digitsOnly.length > 2) {
    // Format as: +63 912 345 6789
    const local = digitsOnly.slice(2); // remove '63'
    let formatted = '+63 ';
    if (local.length > 0) formatted += local.slice(0, 3);
    if (local.length > 3) formatted += ' ' + local.slice(3, 6);
    if (local.length > 6) formatted += ' ' + local.slice(6, 10);
    return formatted;
  } else {
    // Format as: 0912 345 6789
    let formatted = '';
    if (digitsOnly.length > 0) formatted += digitsOnly.slice(0, 4);
    if (digitsOnly.length > 4) formatted += ' ' + digitsOnly.slice(4, 7);
    if (digitsOnly.length > 7) formatted += ' ' + digitsOnly.slice(7, 11);
    return formatted;
  }
};

// ✅ Extract digits only
const cleanContactNumber = (value) => {
  return value.replace(/[^0-9]/g, '');
};

const EditLinks = ({
  showNameForm,
  showEmailForm,
  showContactForm,
  setShowNameForm,
  setShowEmailForm,
  setShowContactForm,
  tempName,
  tempEmail,
  tempContact,
  userData,
  setTempName,
  setTempEmail,
  setTempContact,
  openNameForm,
  openEmailForm,
  openContactForm,
  confirmDiscard,
  handleSaveName,
  handleSaveEmail,
  handleSaveContact,
  hasNameChanges,
  hasEmailChanges,
  hasContactChanges,
}) => {
  // ✅ Local state for formatted display
  const [formattedContact, setFormattedContact] = React.useState('');

  React.useEffect(() => {
    if (tempContact) {
      setFormattedContact(formatContactNumber(tempContact));
    } else {
      setFormattedContact('');
    }
  }, [tempContact]);

  const handleContactChange = (e) => {
    const value = e.target.value;

    // Allow backspace even if not digit
    if (value === '' || /[\d+]/.test(value.slice(-1)) || e.nativeEvent.inputType === 'deleteContentBackward') {
      const clean = cleanContactNumber(value);
      if (clean.length <= 11) {
        setTempContact(clean); // ✅ Save clean digits
        setFormattedContact(value); // ✅ Show formatted
      }
    }
  };

  return (
    <div className="edit-links">
      {/* Change Name */}
      <div className={`edit-link ${showNameForm ? 'show-form' : ''}`}>
        <button
          className="edit-link-button"
          onClick={() => confirmDiscard(hasNameChanges(), () => {
            setShowNameForm(!showNameForm);
            if (!showNameForm) openNameForm();
            else setTempName(null);
          })}
        >
          <span>Change your name</span>
          <span className="arrow">{showNameForm ? '▼' : '▶'}</span>
        </button>
        {showNameForm && (
          <div className="edit-form">
            <div className="form-row">
              <div className="form-group">
                <label>First Name:</label>
                <input
                  type="text"
                  value={tempName?.first_name || ''}
                  onChange={(e) => setTempName(prev => ({ ...prev, first_name: e.target.value }))}
                  placeholder="First Name"
                />
              </div>
              <div className="form-group">
                <label>Middle Name:</label>
                <input
                  type="text"
                  value={tempName?.middle_name || ''}
                  onChange={(e) => setTempName(prev => ({ ...prev, middle_name: e.target.value }))}
                  placeholder="Middle Name"
                />
              </div>
              <div className="form-group">
                <label>Last Name:</label>
                <input
                  type="text"
                  value={tempName?.last_name || ''}
                  onChange={(e) => setTempName(prev => ({ ...prev, last_name: e.target.value }))}
                  placeholder="Last Name"
                />
              </div>
            </div>
            <button className="save-btn" onClick={handleSaveName}>
              Save
            </button>
          </div>
        )}
      </div>

      {/* Change Email */}
      <div className={`edit-link ${showEmailForm ? 'show-form' : ''}`}>
        <button
          className="edit-link-button"
          onClick={() => confirmDiscard(hasEmailChanges(), () => {
            setShowEmailForm(!showEmailForm);
            if (!showEmailForm) openEmailForm();
            else setTempEmail(null);
          })}
        >
          <span>Change your email</span>
          <span className="arrow">{showEmailForm ? '▼' : '▶'}</span>
        </button>
        {showEmailForm && (
          <div className="edit-form">
            <div className="form-group">
              <label>Email Address:</label>
              <input
                type="email"
                value={tempEmail || ''}
                onChange={(e) => setTempEmail(e.target.value)}
                placeholder="example@deped.edu.ph"
              />
            </div>
            <button className="save-btn" onClick={handleSaveEmail}>
              Save
            </button>
          </div>
        )}
      </div>

      {/* Change Contact */}
      <div className={`edit-link ${showContactForm ? 'show-form' : ''}`}>
        <button
          className="edit-link-button"
          onClick={() => confirmDiscard(hasContactChanges(), () => {
            setShowContactForm(!showContactForm);
            if (!showContactForm) openContactForm();
            else setTempContact(null);
          })}
        >
          <span>Change contact no.</span>
          <span className="arrow">{showContactForm ? '▼' : '▶'}</span>
        </button>
        {showContactForm && (
          <div className="edit-form">
            <div className="form-group">
              <label>Contact Number:</label>
              <input
                type="tel"
                value={formattedContact}
                onChange={handleContactChange}
                placeholder="0912 345 6789"
                inputMode="numeric"
              />
              <small>Enter 11 digits (e.g., 09123456789)</small>
            </div>
            <button className="save-btn" onClick={handleSaveContact}>
              Save
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditLinks;