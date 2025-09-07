// src/pages/Schools/AccountDisplay/AccountDisplay.jsx
import React, { useState, useEffect } from "react";
import "./AccountDisplay.css";
import { useNavigate, useParams } from "react-router-dom";
import { IoChevronBackOutline } from "react-icons/io5";
import api from "../../../api/axios";
import { slugToSchoolName } from "../../../data/slugToSchoolName";
import { generateAvatar } from "../../../utils/iconGenerator";

// 🔽 Import school logos
import BCSTHS from "../../../assets/schoolsImages/BCST-HS.png";
import BCSHSSAC from "../../../assets/schoolsImages/BCSHS-SAC.png";
import BCSHSSTC from "../../../assets/schoolsImages/BCSHS-STC.png";
import BCSHSTC from "../../../assets/schoolsImages/BCSHS-TC.png";
import BCSHSWC from "../../../assets/schoolsImages/BCSHS-WC.png";
import BES from "../../../assets/schoolsImages/BES.png";
import BINHS from "../../../assets/schoolsImages/BINHS.png";
import BSSAA from "../../../assets/schoolsImages/BSSAA.png";
import CES from "../../../assets/schoolsImages/CES.png";
import DPESM from "../../../assets/schoolsImages/DPES-Main.png";
import DPNHS from "../../../assets/schoolsImages/DPNHS.png";
import DPESW from "../../../assets/schoolsImages/DPES-West.png";
import DJTMES from "../../../assets/schoolsImages/DJTMES.png";
import DMZBMES from "../../../assets/schoolsImages/DMZBMES.png";
import GES from "../../../assets/schoolsImages/GES.png";
import JZGMNHS from "../../../assets/schoolsImages/JZGMNHS.png";
import LES from "../../../assets/schoolsImages/LES.png";
import LES2 from "../../../assets/schoolsImages/LES2.png";
import MEES from "../../../assets/schoolsImages/MEES.png";
import MES from "../../../assets/schoolsImages/MES.png";
import MES2 from "../../../assets/schoolsImages/MES2.png";
import MNHS from "../../../assets/schoolsImages/MNHS.png";
import NRJNHS from "../../../assets/schoolsImages/NRJ-NHS.png";
import OLES from "../../../assets/schoolsImages/OLES.png";
import PES from "../../../assets/schoolsImages/PES.png";
import PHEMS from "../../../assets/schoolsImages/PHEMS.png";
import PENP from "../../../assets/schoolsImages/PENP.png";
import SAIS from "../../../assets/schoolsImages/SAIS.png";
import SFNHS from "../../../assets/schoolsImages/SFNHS.png";
import SFES from "../../../assets/schoolsImages/SFES.png";
import SVES from "../../../assets/schoolsImages/SVES.png";
import SSES from "../../../assets/schoolsImages/SSES.png";
import S5ES from "../../../assets/schoolsImages/S5ES.png";
import S5AES from "../../../assets/schoolsImages/S5AES.png";
import S5AINHS from "../../../assets/schoolsImages/S5AINHS.png";
import STES from "../../../assets/schoolsImages/STES.png";
import TES from "../../../assets/schoolsImages/TES.png";
import TATMES from "../../../assets/schoolsImages/TATMES.png";
import TES2 from "../../../assets/schoolsImages/TES2.png";
import ZES from "../../../assets/schoolsImages/ZES.png";

const schoolLogos = {
  "Biñan City Science & Technology High School": BCSTHS,
  "Biñan City Senior High School-San Antonio Campus": BCSHSSAC,
  "Biñan City Senior High School-Sto.Tomas Campus": BCSHSSTC,
  "Biñan City Senior High School-Timbao Campus": BCSHSTC,
  "Biñan City Senior High School-West Campus": BCSHSWC,
  "Biñan Elementary School": BES,
  "Biñan Integrated National High School": BINHS,
  "Biñan Secondary School of Applied Academics": BSSAA,
  "Canlalay Elementary School": CES,
  "Dela Paz Main Elementary School": DPESM,
  "Dela Paz National High School": DPNHS,
  "Dela Paz West Elementary School": DPESW,
  "Dr. Jose G. Tamayo Mem. Elem. School": DJTMES,
  "Dr. Marcelino Z. Batista Memorial Elementary School": DMZBMES,
  "Ganado Elementary School": GES,
  "Jacobo Z Gonzales Memorial National High School": JZGMNHS,
  "Langkiwa Elementary School": LES,
  "Loma Elementary School": LES2,
  "Malaban East Elementary School": MEES,
  "Malaban Elementary School": MES2,
  "Mamplasan Elementary School": MES,
  "Mamplasan National High School": MNHS,
  "Nereo R. Joaquin National High School": NRJNHS,
  "Our Lady of Lourdes Elementary School": OLES,
  "Pagkakaisa Elementary School": PES,
  "Pedro H. Escueta Mem. Elem. School": PHEMS,
  "Platero Elementary School": PENP,
  "Saint Anthony Integrated School": SAIS,
  "Saint Francis Integrated National High School": SFNHS,
  "San Francisco Elementary School": SFES,
  "San Vicente Elementary School": SVES,
  "Soro-Soro Elementary School": SSES,
  "Southville 5 Elementary School (Timbao Annex)": S5ES,
  "Southville 5A ES-Langkiwa": S5AES,
  "Southville 5A National High School": S5AINHS,
  "Sto.Tomas Elementary School": STES,
  "Timbao Elementary School": TES,
  "Tomas A. Turalba Mes": TATMES,
  "Tubigan Elementary School": TES2,
  "Zapote Elementary School": ZES,
};

const AccountDisplay = () => {
  const { schoolSlug } = useParams();
  const navigate = useNavigate();
  const [accounts, setAccounts] = useState([]);
  const [schoolName, setSchoolName] = useState("");
  const [schoolAddress, setSchoolAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const decodedSlug = decodeURIComponent(schoolSlug).toLowerCase();
        const matchedKey = Object.keys(slugToSchoolName).find(key => key === decodedSlug);

        if (!matchedKey) {
          setError("School not found.");
          setLoading(false);
          return;
        }

        const name = slugToSchoolName[matchedKey];
        setSchoolName(name);

        const response = await api.get(`/focal/school-account/${encodeURIComponent(name)}`);
        const data = response.data.data || [];

        if (Array.isArray(data)) {
          setAccounts(data);
          if (data.length > 0) {
            setSchoolAddress(data[0].school_address || "Address not available");
          }
        } else {
          setAccounts([]);
        }
      } catch (err) {
        console.error("Failed to fetch school accounts:", err);
        let errorMsg = "Failed to load accounts.";
        if (err.response?.data?.message) errorMsg = err.response.data.message;
        else if (err.response?.data?.detail) errorMsg = err.response.data.detail;
        else if (!err.response) errorMsg = "Network error. Please check your connection.";
        setError(errorMsg);
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, [schoolSlug]);

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="account-section">
        <button className="account-back-button" onClick={handleBack}>
          <IoChevronBackOutline className="icon-md" /> Back
        </button>
        <div className="account-header">
          <h2>Loading school accounts...</h2>
        </div>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="account-section">
        <button className="account-back-button" onClick={handleBack}>
          <IoChevronBackOutline className="icon-md" /> Back
        </button>
        <div className="account-header">
          <h2 className="account-title" style={{ color: '#d32f2f' }}>Error</h2>
        </div>
        <p className="error-message">{error}</p>
      </div>
    );
  }

  const hasAccounts = accounts.length > 0;

  return (
    <div className="account-section">
      <button className="account-back-button" onClick={handleBack}>
        <IoChevronBackOutline className="icon-md" /> Back
      </button>

      {/* Header */}
      <div className="account-header">
        <div className="account-header-info">
          <img
            src={schoolLogos[schoolName] || "/default-school.png"}
            alt={`${schoolName} logo`}
            className="account-header-logo"
          />
          <div>
            <h2 className="account-title">{schoolName}</h2>
            <p className="account-subtitle">{schoolAddress}</p>
          </div>
        </div>
      </div>

      {/* Account List */}
      <div className="account-list">
        {hasAccounts ? (
          accounts.map((account) => {
            const { initials, color } = generateAvatar(account.first_name, account.last_name);
            return (
              <div className="account-item" key={account.user_id}>
                <div className="account-info">
                  <div className="account-avatar" style={{ backgroundColor: color }}>
                    <span className="avatar-initials">{initials}</span>
                  </div>
                  <div className="account-text">
                    <span className="accountname">
                      {account.first_name} {account.middle_name ? `${account.middle_name} ` : ""}{account.last_name}
                    </span>
                    <p className="account-address">{account.position}</p>
                  </div>
                </div>
                <div className="account-email">
                  <span>{account.email}</span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="no-accounts">
            <span>No accounts registered for this school yet.</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountDisplay;