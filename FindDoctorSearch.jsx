
import React, { useState } from "react";

function FindDoctorSearch({ onDoctorSelect }) {
  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchDoctors = async (e) => {
    e.preventDefault();

    if (!search.trim()) {
      setError("Please enter a doctor name or specialization.");
      setDoctors([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/doctors/search?query=${encodeURIComponent(search)}`
      );

      if (!response.ok) {
        throw new Error("Unable to search doctors");
      }

      const data = await response.json();
      setDoctors(Array.isArray(data) ? data : data.doctors || []);

      if (!data.length && !data.doctors?.length) {
        setError("No doctors found.");
      }
    } catch (err) {
      setError(err.message);
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="doctor-search">
      <h2>Find a Doctor</h2>

      <form onSubmit={searchDoctors}>
        <input
          type="text"
          placeholder="Search by doctor name or specialization"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p>{error}</p>}

      <div className="doctor-results">
        {doctors.map((doctor) => (
          <div key={doctor._id || doctor.id} className="doctor-card">
            <h3>{doctor.name}</h3>
            <p>{doctor.specialization}</p>
            <button onClick={() => onDoctorSelect?.(doctor)}>
              Select Doctor
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FindDoctorSearch;
