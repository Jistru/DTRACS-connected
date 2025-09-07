// src/pages/School/SchoolAccountsPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Schools.css";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import api from "../../api/axios";

// Slug to School Name mapping
const slugToSchoolName = {
  "biñan-integrated-national-high-school": "Biñan Integrated National High School",
  "biñan-city-science-technology-high-school": "Biñan City Science & Technology High School",
  "biñan-elementary-school": "Biñan Elementary School",
  "dr-marcelino-z-batista-memorial-elementary-school": "Dr. Marcelino Z. Batista Memorial Elementary School",
  // Add more as needed
};

const SchoolAccountsPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [accounts, setAccounts] = useState([]);
  const [schoolName, setSchoolName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAccounts = async () => {
      const decodedSlug = decodeURIComponent(slug);
      const name = slugToSchoolName[decodedSlug];

      if (!name) {
        setError("School not found.");
        setLoading(false);
        return;
      }

      setSchoolName(name);

      try {
        const response = await api.get(`/school-account/${encodeURIComponent(name)}`);
        console.log("Backend response:", response.data);

        // ✅ Assume response.data is an array of accounts
        setAccounts(response.data.data || []);
      } catch (err) {
        console.error("Failed to fetch school accounts:", err);
        setError(
          err.response?.data?.message ||
          err.response?.data?.detail ||
          "Failed to load school accounts."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, [slug]);

  const handleBack = () => {
    navigate(-1); // Go back to schools list
  };

  if (loading) {
    return (
      <div className="admin-section">
        <div className="school-header">
          <button onClick={handleBack} className="back-button">← Back</button>
          <h2>Loading school accounts...</h2>
        </div>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-section">
        <div className="school-header">
          <button onClick={handleBack} className="back-button">← Back</button>
          <h2>Error</h2>
        </div>
        <p className="error-message">{error}</p>
      </div>
    );
  }

  return (
    <div className="admin-section">
      {/* Header */}
      <div className="school-header">
        <button onClick={handleBack} className="back-button">← Back</button>
        <h2 className="school-title">{schoolName}</h2>
        <p>{accounts.length} registered account(s)</p>
      </div>

      {/* Account List */}
      <div className="account-list">
        {accounts.length === 0 ? (
          <p>No accounts registered for this school yet.</p>
        ) : (
          accounts.map((acc, index) => (
            <div className="account-card" key={acc.user_id || index}>
              <div className="account-avatar">
                {acc.first_name && acc.last_name ? (
                  <span className="avatar-initials">
                    {acc.first_name[0]}{acc.last_name[0]}
                  </span>
                ) : (
                  <FaUser />
                )}
              </div>
              <div className="account-details">
                <h3>{acc.first_name} {acc.middle_name ? acc.middle_name + " " : ""}{acc.last_name}</h3>
                <p><FaMapMarkerAlt /> <strong>School:</strong> {acc.school_name}</p>
                <p><FaUser /> <strong>Position:</strong> {acc.position}</p>
                <p><FaEnvelope /> <strong>Email:</strong> {acc.email}</p>
                <p><FaPhone /> <strong>Contact:</strong> {acc.contact_number}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SchoolAccountsPage;