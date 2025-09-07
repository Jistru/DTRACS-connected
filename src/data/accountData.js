// src/data/accountData.js
//
// 🚨 This file contains mock data for DEVELOPMENT ONLY.
//    In production, real user data comes from the backend.
//    But this ensures the structure matches the backend schema.

import avatarImg1 from "../assets/images/avatar1.png";
import avatarImg2 from "../assets/images/avatar2.png";

// 🔹 Mock School Account (e.g., Principal)
export const schoolAccountData = {
  user_id: "",
  first_name: "",
  last_name: "",
  middle_name: "",
  school_name: "",
  school_address: "",
  position: "", 
  email: "",
  contact_number: "",
  password: "",
  confirm_password: "",
  registration_date: new Date().toISOString(),
  active: true,
  avatar: avatarImg1,
};

// 🔹 Mock Focal Person (Office)
export const focalAccountData = {
  user_id: "",
  first_name: "",
  last_name: "",
  middle_name: "",
  school_name: null, 
  school_address: null,
  position: null, 
  office: "", 
  section_designation: "",
  email: "",
  contact_number: "",
  password: "", 
  confirm_password: "",
  registration_date: new Date().toISOString(),
  active: true,
  avatar: avatarImg2,
};

// 🔹 Add fullName for display (optional)
schoolAccountData.fullName = [schoolAccountData.first_name, schoolAccountData.middle_name, schoolAccountData.last_name]
  .filter(Boolean)
  .join(" ");

focalAccountData.fullName = [focalAccountData.first_name, focalAccountData.middle_name, focalAccountData.last_name]
  .filter(Boolean)
  .join(" ");

// 🖼️ Avatar Lookup Map — Useful for fallback
export const userAvatars = {
  // Full Name
  [schoolAccountData.fullName.toLowerCase()]: schoolAccountData.avatar,
  [focalAccountData.fullName.toLowerCase()]: focalAccountData.avatar,

  // Email
  [schoolAccountData.email.toLowerCase()]: schoolAccountData.avatar,
  [focalAccountData.email.toLowerCase()]: focalAccountData.avatar,

  // First + Last
  [`${schoolAccountData.first_name} ${schoolAccountData.last_name}`.toLowerCase()]: schoolAccountData.avatar,
  [`${focalAccountData.first_name} ${focalAccountData.last_name}`.toLowerCase()]: focalAccountData.avatar,
};

// 📚 Export for testing UI with mock user
export const mockUsers = {
  [schoolAccountData.email]: schoolAccountData,
  [focalAccountData.email]: focalAccountData,
};

// ✅ Convenience export
export const loginAccounts = mockUsers;