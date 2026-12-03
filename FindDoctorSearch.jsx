
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const FindDoctorSearch = ({ doctors = [] }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const navigate = useNavigate();

  const specialties = [
    "Cardiology",
    "Dermatology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Psychiatry",
    "Dentistry",
    "Gynecology",
    "General Physician",
    "Ophthalmology"
  ];

  // Filter specialties based on search input
  const filteredSpecialties = specialties.filter((specialty) =>
    specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filter doctors based on search input
  const filteredDoctors = doctors.filter((doctor) => {
    const doctorName = doctor.name || doctor.fullName || "";
    const doctorSpecialty = doctor.specialty || doctor.specialization || "";

    return (
      doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctorSpecialty.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Navigate to search-results route
  const handleSpecialtySelect = (specialty) => {
    setSearchTerm(specialty);
    setShowSuggestions(false);

    navigate(
      `/search-results?specialty=${encodeURIComponent(specialty)}`
    );
  };

  // Handle search form submission
  const handleSearch = (event) => {
    event.preventDefault();

    if (searchTerm.trim() !== "") {
      navigate(
        `/search-results?specialty=${encodeURIComponent(searchTerm.trim())}`
      );
      setShowSuggestions(false);
    }
  };

  return (
    <div className="find-doctor-search">
      <h2>Find a Doctor</h2>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search doctor or specialty..."
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
        />

        <button type="submit">
          Search
        </button>
      </form>

      {showSuggestions && searchTerm.trim() !== "" && (
        <div className="specialty-suggestions">
          {filteredSpecialties.length > 0 ? (
            filteredSpecialties.map((specialty, index) => (
              <div
                key={index}
                className="specialty-option"
                onClick={() => handleSpecialtySelect(specialty)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleSpecialtySelect(specialty);
                  }
                }}
              >
                {specialty}
              </div>
            ))
          ) : (
            <p>No matching specialties found.</p>
          )}
        </div>
      )}

      {searchTerm.trim() !== "" && (
        <div className="doctor-search-results">
          <h3>Matching Doctors</h3>

          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor, index) => (
              <div key={doctor._id || doctor.id || index}>
                <p>
                  <strong>
                    {doctor.name || doctor.fullName}
                  </strong>
                </p>
                <p>
                  {doctor.specialty || doctor.specialization}
                </p>
              </div>
            ))
          ) : (
            <p>No matching doctors found.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default FindDoctorSearch;
