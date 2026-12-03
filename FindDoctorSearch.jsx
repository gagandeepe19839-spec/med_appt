import React, { useState } from "react";

const SPECIALTIES = [
  "Dentist",
  "Gynecologist/Obstetrician",
  "General Physician/Internal Medicine",
  "Dermatologist",
  "Ear-Nose-Throat (ENT) Specialist",
  "Homeopath",
  "Ayurveda",
];

function FindDoctorSearch({ doctors = [], onSelectDoctor }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const filteredSpecialties = SPECIALTIES.filter((item) =>
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDoctors = doctors.filter((doc) => {
    const query = searchQuery.toLowerCase();
    return (
      doc.name?.toLowerCase().includes(query) ||
      doc.speciality?.toLowerCase().includes(query)
    );
  });

  const handleSelectSpecialty = (specialty) => {
    setSearchQuery(specialty);
    setShowDropdown(false);
  };

  return (
    <div className="find-doctor-search">
      <input
        type="text"
        placeholder="Search doctors by specialty or name"
        value={searchQuery}
        onFocus={() => setShowDropdown(true)}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          setShowDropdown(true);
        }}
      />

      {showDropdown && (
        <ul className="specialty-dropdown">
          {filteredSpecialties.map((specialty) => (
            <li key={specialty} onClick={() => handleSelectSpecialty(specialty)}>
              {specialty}
            </li>
          ))}
        </ul>
      )}

      {filteredDoctors.length > 0 && (
        <div className="doctor-results">
          {filteredDoctors.map((doc) => (
            <div key={doc.id || doc.name} className="doctor-result-item">
              <span>
                {doc.name} — {doc.speciality}
              </span>
              {onSelectDoctor && (
                <button type="button" onClick={() => onSelectDoctor(doc)}>
                  Book Appointment
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FindDoctorSearch;
