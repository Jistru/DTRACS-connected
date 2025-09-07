// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Login.css";
import { FiLogIn } from "react-icons/fi";
import background from "../../assets/images/Start-Up.png";
import ParticleBackground from "../../components/ParticleBackground/Particle2.jsx";
import logo from "../../assets/images/logo-w-text.png";

// 🔽 Import account data (optional local fallback)
// eslint-disable-next-line no-unused-vars
import { loginAccounts, schoolAccountData, focalAccountData } from "../../data/accountData.js";

// 🔽 Import Axios instance
import api from "../../api/axios";

// ✅ School addresses list
const schoolAddresses = {
  "Biñan City Science & Technology High School": "Brgy. San Antonio, Biñan City, Laguna",
  "Biñan City Senior High School-San Antonio Campus": "Brgy. San Antonio, Biñan City, Laguna",
  "Biñan City Senior High School-Sto.Tomas Campus": "Brgy. Santo Tomas, Biñan City, Laguna",
  "Biñan City Senior High School-Timbao Campus": "Brgy. Timbao, Biñan City, Laguna",
  "Biñan City Senior High School-West Campus": "Brgy. Zapote, Biñan City, Laguna",
  "Biñan Elementary School": "Brgy. Biñan, Biñan City, Laguna",
  "Biñan Integrated National High School": "Nong Sto. Domingo, Biñan City, Laguna",
  "Biñan Secondary School of Applied Academics": "Brgy. San Antonio, Biñan City, Laguna",
  "Canlalay Elementary School": "Brgy. Canlalay, Biñan City, Laguna",
  "Dela Paz Main Elementary School": "Brgy. Dela Paz, Biñan City, Laguna",
  "Dela Paz National High School": "Brgy. Dela Paz, Biñan City, Laguna",
  "Dela Paz West Elementary School": "Brgy. Dela Paz, Biñan City, Laguna",
  "Dr. Jose G. Tamayo Mem. Elem. School": "Brgy. Zapote, Biñan City, Laguna",
  "Dr. M.Z.Batista Mem. Elem. School": "Brgy. San Antonio, Biñan City, Laguna",
  "Ganado Elementary School": "Brgy. Ganado, Biñan City, Laguna",
  "Jacobo Z Gonzales Memorial National High School": "Brgy. San Antonio, Biñan City, Laguna",
  "Langkiwa Elementary School": "Brgy. Langkiwa, Biñan City, Laguna",
  "Loma Elementary School": "Brgy. Loma, Biñan City, Laguna",
  "Malaban East Elementary School": "Brgy. Malaban, Biñan City, Laguna",
  "Malaban Elementary School": "Brgy. Malaban, Biñan City, Laguna",
  "Mamplasan Elementary School": "Brgy. Mamplasan, Biñan City, Laguna",
  "Mamplasan National High School": "Brgy. Mamplasan, Biñan City, Laguna",
  "Nereo R. Joaquin National High School": "Brgy. Timbao, Biñan City, Laguna",
  "Our Lady of Lourdes Elementary School": "Brgy. Timbao, Biñan City, Laguna",
  "Pagkakaisa Elementary School": "Brgy. San Antonio, Biñan City, Laguna",
  "Pedro H. Escueta Mem. Elem. School": "Brgy. Timbao, Biñan City, Laguna",
  "Platero Elementary School": "Brgy. San Antonio, Biñan City, Laguna",
  "Saint Anthony Integrated School": "Brgy. Santo Tomas, Biñan City, Laguna",
  "Saint Francis Integrated National High School": "Brgy. Santo Tomas, Biñan City, Laguna",
  "San Francisco Elementary School": "Brgy. San Francisco, Biñan City, Laguna",
  "San Vicente Elementary School": "Brgy. San Vicente, Biñan City, Laguna",
  "Soro-Soro Elementary School": "Brgy. Soro-Soro, Biñan City, Laguna",
  "Southville 5 Elementary School (Timbao Annex)": "Brgy. Timbao, Biñan City, Laguna",
  "Southville 5A ES-Langkiwa": "Brgy. Langkiwa, Biñan City, Laguna",
  "Southville 5A National High School": "Brgy. Langkiwa, Biñan City, Laguna",
  "Sto.Tomas Elementary School": "Brgy. Santo Tomas, Biñan City, Laguna",
  "Timbao Elementary School": "Brgy. Timbao, Biñan City, Laguna",
  "Tomas A. Turalba Mes": "Brgy. Santo Tomas, Biñan City, Laguna",
  "Tubigan Elementary School": "Brgy. Tubigan, Biñan City, Laguna",
  "Zapote Elementary School": "Brgy. Zapote, Biñan City, Laguna"
};

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [error, setError] = useState(""); // Must be string
  const navigate = useNavigate();
  const location = useLocation();

  const isSchoolPath = location.pathname.includes("/login/school");
  const isOfficePath = location.pathname.includes("/login/office");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous error

    const formData = new FormData(e.target);
    const email = formData.get("email").trim();
    const password = formData.get("password");

    // 🔹 DYNAMIC ENDPOINT BASED ON PATH
    const endpoint = isSchoolPath 
      ? "/school/account/login" 
      : isOfficePath 
        ? "/focal/account/login" 
        : "/school/account/login";

    try {
      const response = await api.post(endpoint, { email, password });

      console.log("Backend response:", response.data);

      // ✅ Extract role from backend response
      const role = isOfficePath ? "office" : "school";

      // ✅ Save ALL user data from backend
      const userData = {
        user_id: response.data.data.user_id || "",
        first_name: response.data.data.first_name || "",
        middle_name: response.data.data.middle_name || "",
        last_name: response.data.data.last_name || "",
        // ✅ School fields (for school users)
        school_name: response.data.data.school_name || "Not specified",
        school_address: response.data.data.school_address || "Not specified",
        position: response.data.data.position || "Not specified",
        // ✅ Office fields (for focal users)
        office: response.data.data.office || "Not specified",
        section_designation: response.data.data.section_designation || "Not specified",
        // ✅ Shared fields
        email: response.data.data.email || "",
        contact_number: response.data.data.contact_number || "",
        registration_date: response.data.data.registration_date || new Date().toISOString(),
        active: response.data.data.active || true,
        avatar: response.data.data.avatar || null, // For initials fallback
        role: role, // ✅ "school" or "office"
      };

      // ✅ OVERRIDE: If school_address is "N/A" or "Not specified", auto-fill from school name
      if (role === "school" && (userData.school_address === "N/A" || userData.school_address === "Not specified")) {
        const correctAddress = schoolAddresses[userData.school_name];
        if (correctAddress) {
          userData.school_address = correctAddress;
        }
      }

      // ✅ Save to sessionStorage
      sessionStorage.setItem("currentUser", JSON.stringify(userData));

      // ✅ Redirect based on role
      if (role === "school") {
        navigate("/home");
      } else if (role === "office") {
        navigate("/task/ongoing");
      } else {
        navigate("/home");
      }

    } catch (err) {
      console.error("Full error:", err);

      let errorMsg = "Login failed. Please try again.";

      try {
        if (err && err.response && err.response.data) {
          const data = err.response.data;

          if (typeof data.detail === 'string') {
            errorMsg = data.detail;
          } else if (Array.isArray(data.detail)) {
            errorMsg = data.detail
              .map(e => e.msg || e.message || "Invalid input")
              .filter(Boolean)
              .join(" • ");
          } else if (data.message) {
            errorMsg = data.message;
          } else {
            try {
              errorMsg = JSON.stringify(data);
            } catch (e) {
              errorMsg = "An unknown error occurred.";
            }
          }
        } else if (!err.response) {
          errorMsg = "Network error. Please check your connection.";
        }
      } catch (innerErr) {
        console.error("Error processing error:", innerErr);
        errorMsg = "An unexpected error occurred.";
      }

      if (typeof errorMsg !== 'string' || !errorMsg) {
        errorMsg = "An error occurred during login.";
      }

      setError(errorMsg);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleRegisterClick = (e) => {
    e.preventDefault();
    if (isSchoolPath) navigate("/register/school");
    else if (isOfficePath) navigate("/register/office");
    else navigate("/register");
  };

  const handleLogoClick = () => {
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-background-image">
        <img src={background} alt="DepEd Biñan City Building" />
      </div>
      <div className="login-blue-overlay">
        <ParticleBackground />
        <div className="login-form-container">
          <div className="login-header">
            <div className="login-logo-container" onClick={handleLogoClick}>
              <img src={logo} className="logo-w-text" alt="Logo" />
            </div>
            <p className="login-subtitle">
              Please login or sign up to start your session.
            </p>
          </div>

          {/* ✅ Only render if `error` is a non-empty string */}
          {error && typeof error === 'string' && error.length > 0 && (
            <div className="login-error">
              <p>{error}</p>
            </div>
          )}

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-form-group">
              <label htmlFor="email" className="login-form-label">Email</label>
              <div className="login-input-group">
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="login-form-input"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="login-form-group">
              <label htmlFor="password" className="login-form-label">Password</label>
              <div className="login-password-input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  className="login-form-input"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  className="login-toggle-password"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="login-button"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              style={{
                backgroundColor: isHovering ? '#1e4a76' : '#2563eb',
                transition: 'background-color 0.2s ease'
              }}
            >
              <FiLogIn className="login-icon" />
              Log in
            </button>
          </form>

          <div className="register-section">
            <p className="register-text">
              Need an account?{" "}
              <a
                href={isSchoolPath ? "/register/school" : "/register/office"}
                className="register-link"
                onClick={handleRegisterClick}
              >
                Register here
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;