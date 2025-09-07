// src/pages/ManageAccount/ManageAccount.jsx
import React, { useState, useRef, useEffect } from 'react';
import './ManageAccount.css';

// Toastify
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
import EditLinks from '../../components/EditLinks/EditLinks';
import ProfileInfoCard from '../../components/ProfileInfoCard/ProfileInfoCard';
import ProfileAvatar from '../../components/ProfileAvatar/ProfileAvatar';

// 🔽 Import both account templates (for fallback structure)
import { schoolAccountData, focalAccountData } from '../../data/accountData';

// 🔽 Import Axios
import api from '../../api/axios';

const ManageAccount = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [showNameForm, setShowNameForm] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);

  // ✅ State: user data from session or fallback
  const [userData, setUserData] = useState(null);
  const [avatar, setAvatar] = useState(null);

  const fileInputRef = useRef(null);

  // ✅ Temp states
  const [tempName, setTempName] = useState(null);
  const [tempEmail, setTempEmail] = useState(null);
  const [tempContact, setTempContact] = useState(null);

  useEffect(() => {
    const savedUser = sessionStorage.getItem("currentUser");
    if (!savedUser) {
      toast.error("Not logged in. Redirecting...");
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
      return;
    }

    const user = JSON.parse(savedUser);

    // 🔍 Use correct template based on role
    const template = user.role === "school" ? schoolAccountData : focalAccountData;

    // ✅ Merge: Real data first, fallback to template only if missing
    const mergedData = {
      // Always prioritize real data
      user_id: user.user_id || template.user_id || "",
      first_name: user.first_name || template.first_name || "",
      middle_name: user.middle_name || template.middle_name || "",
      last_name: user.last_name || template.last_name || "",
      email: user.email || template.email || "",
      contact_number: user.contact_number || template.contact_number || "",

      // Role-specific fields (fallback to template)
      school_name: user.school_name || template.school_name || "",
      school_address: user.school_address || template.school_address || "",
      position: user.position || template.position || "",

      office: user.office || template.office || "",
      section_designation: user.section_designation || template.section_designation || "",
      address: user.address || template.address || "",

      // Avatar
      avatar: user.avatar || template.avatar || "/default-avatar.png",

      // Role
      role: user.role || template.role || "school",
    };

    setUserData(mergedData);
    setAvatar(mergedData.avatar);
  }, []);

  if (!userData) {
    return <div className="manage-account-app">Loading...</div>;
  }

  // Open forms
  const openNameForm = () => {
    setTempName({ ...userData });
    setShowNameForm(true);
  };

  const openEmailForm = () => {
    setTempEmail(userData.email);
    setShowEmailForm(true);
  };

  const openContactForm = () => {
    setTempContact(userData.contact_number);
    setShowContactForm(true);
  };

  // Check changes
  const hasNameChanges = () => {
    if (!tempName) return false;
    return (
      tempName.first_name.trim() !== userData.first_name.trim() ||
      tempName.middle_name?.trim() !== userData.middle_name?.trim() ||
      tempName.last_name.trim() !== userData.last_name.trim()
    );
  };

  const hasEmailChanges = () => {
    if (!tempEmail) return false;
    return tempEmail.trim() !== userData.email.trim();
  };

  const hasContactChanges = () => {
    if (!tempContact) return false;
    return tempContact.trim() !== userData.contact_number.trim();
  };

  // Confirm discard
  const confirmDiscard = (hasChanges, onClose) => {
    if (!hasChanges) {
      onClose();
    } else {
      const confirmed = window.confirm("You have unsaved changes. Are you sure you want to discard them?");
      if (confirmed) {
        toast.info("Changes discarded.", { autoClose: 1500 });
        onClose();
      } else {
        toast.info("Edit cancelled. Your changes are safe.", { autoClose: 1500 });
      }
    }
  };

  // ✅ Save Name
  const handleSaveName = async () => {
    if (!tempName.first_name.trim() || !tempName.last_name.trim()) {
      toast.warn("First and last name are required.");
      return;
    }

    try {
      // ✅ Dynamic endpoint based on role
      const endpoint = userData.role === "school"
        ? `/school/account/update/${userData.user_id}`
        : `/focal/account/update/${userData.user_id}`;

      const payload = {
        first_name: tempName.first_name.trim(),
        middle_name: tempName.middle_name?.trim() || null,
        last_name: tempName.last_name.trim(),
      };

      await api.put(endpoint, payload);

      toast.success("Name updated successfully!");

      const updated = {
        ...userData,
        first_name: tempName.first_name.trim(),
        middle_name: tempName.middle_name?.trim() || "",
        last_name: tempName.last_name.trim(),
      };

      setUserData(updated);
      sessionStorage.setItem("currentUser", JSON.stringify(updated));

      setShowNameForm(false);
      setTempName(null);
    } catch (err) {
      console.error("Update failed:", err);

      let errorMsg = "Failed to update. Please try again.";

      if (err.response?.data?.detail) {
        const detail = err.response.data.detail;
        if (typeof detail === 'string') {
          errorMsg = detail;
        } else if (Array.isArray(detail)) {
          errorMsg = detail.map(e => e.msg || e.message).join(", ");
        }
      } else if (err.response?.status === 404) {
        errorMsg = "User not found. Invalid user ID.";
      } else if (err.response?.status === 422) {
        errorMsg = "Invalid data. Please check input.";
      }

      toast.error(errorMsg);
    }
  };

  // ✅ Save Email
  const handleSaveEmail = async () => {
    if (!tempEmail.includes("@")) {
      toast.warn("Please enter a valid email.");
      return;
    }

    try {
      const endpoint = userData.role === "school"
        ? `/school/account/update/${userData.user_id}`
        : `/focal/account/update/${userData.user_id}`;

      const payload = {
        first_name: userData.first_name,
        last_name: userData.last_name,
        middle_name: userData.middle_name?.trim() || null,
        email: tempEmail.trim(),
      };

      await api.put(endpoint, payload);

      toast.success("Email updated successfully!");

      const updated = { ...userData, email: tempEmail.trim() };
      setUserData(updated);
      sessionStorage.setItem("currentUser", JSON.stringify(updated));

      setShowEmailForm(false);
      setTempEmail(null);
    } catch (err) {
      console.error("Update email failed:", err);

      let errorMsg = "Failed to update. Please try again.";
      if (err.response?.data?.detail) {
        const d = err.response.data.detail;
        if (typeof d === 'string') errorMsg = d;
        else if (Array.isArray(d)) errorMsg = d.map(e => e.msg || e.message).join(" • ");
      }
      toast.error(errorMsg);
    }
  };

  // ✅ Save Contact
  const handleSaveContact = async () => {
    if (!tempContact.trim()) {
      toast.warn("Please enter a contact number.");
      return;
    }

    try {
      const endpoint = userData.role === "school"
        ? `/school/account/update/${userData.user_id}`
        : `/focal/account/update/${userData.user_id}`;

      const payload = {
        first_name: userData.first_name,
        last_name: userData.last_name,
        middle_name: userData.middle_name?.trim() || null,
        contact_number: tempContact.trim(),
      };

      await api.put(endpoint, payload);

      toast.success("Contact updated successfully!");

      const updated = { ...userData, contact_number: tempContact.trim() };
      setUserData(updated);
      sessionStorage.setItem("currentUser", JSON.stringify(updated));

      setShowContactForm(false);
      setTempContact(null);
    } catch (err) {
      console.error("Update contact failed:", err);

      let errorMsg = "Failed to update. Please try again.";
      if (err.response?.data?.detail) {
        const d = err.response.data.detail;
        if (typeof d === 'string') errorMsg = d;
        else if (Array.isArray(d)) errorMsg = d.map(e => e.msg || e.message).join(" • ");
      }
      toast.error(errorMsg);
    }
  };

  // Handle image upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        toast.error("Please upload a valid image (JPG, PNG, GIF)");
        e.target.value = '';
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image too large. Max 5MB allowed.");
        e.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        setAvatar(reader.result);
        // ✅ Update session
        const savedUser = JSON.parse(sessionStorage.getItem("currentUser"));
        sessionStorage.setItem(
          "currentUser",
          JSON.stringify({ ...savedUser, avatar: reader.result })
        );
        toast.info("Profile picture updated!", { autoClose: 1500 });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  // Toggle edit mode
  const toggleEditMode = () => {
    if (isEditing) {
      setIsEditing(false);
      toast.info("Exited edit mode.", { autoClose: 1500 });
    } else {
      setIsEditing(true);
      toast.info("Edit mode enabled. Make your changes!", { autoClose: 2000 });
    }
  };

  return (
    <div className="manage-account-app">
      <main className="manage-account-main">
        {/* Profile Section */}
        <div className="profile-section">
          <ProfileAvatar
            avatar={avatar}
            isEditing={isEditing}
            onButtonClick={handleButtonClick}
            fileInputRef={fileInputRef}
            onFileChange={handleFileChange}
          />

          <ProfileInfoCard
            userData={userData}
            isEditing={isEditing}
            toggleEditMode={toggleEditMode}
          />
        </div>

        {/* Edit Links */}
        {isEditing && (
          <EditLinks
            showNameForm={showNameForm}
            showEmailForm={showEmailForm}
            showContactForm={showContactForm}
            tempName={tempName}
            tempEmail={tempEmail}
            tempContact={tempContact}
            userData={userData}
            setTempName={setTempName}
            setTempEmail={setTempEmail}
            setTempContact={setTempContact}
            openNameForm={openNameForm}
            openEmailForm={openEmailForm}
            openContactForm={openContactForm}
            confirmDiscard={confirmDiscard}
            handleSaveName={handleSaveName}
            handleSaveEmail={handleSaveEmail}
            handleSaveContact={handleSaveContact}
            hasNameChanges={hasNameChanges}
            hasEmailChanges={hasEmailChanges}
            hasContactChanges={hasContactChanges}
            setShowNameForm={setShowNameForm}
            setShowEmailForm={setShowEmailForm}
            setShowContactForm={setShowContactForm}
          />
        )}
      </main>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
};

export default ManageAccount;