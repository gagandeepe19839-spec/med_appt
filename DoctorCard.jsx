import React, { useState } from "react";

function DoctorCard({
  name = "Dr. Sarah Johnson",
  speciality = "General Physician/Internal Medicine",
  experience = 8,
  ratings = "4.8",
  onCancelAppointment,
}) {
  const [appointment, setAppointment] = useState({
    patientName: "Test Patient",
    phone: "9876543210",
    date: "2026-12-10",
    time: "10:30 AM",
  });

  const handleCancelAppointment = () => {
    setAppointment(null);
    sessionStorage.removeItem(`appointment_${name}`);
    if (onCancelAppointment) {
      onCancelAppointment(name);
    }
  };

  return (
    <div className="doctor-card">
      <h3>{name}</h3>
      <p>
        <strong>Speciality:</strong> {speciality}
      </p>
      <p>
        <strong>Experience:</strong> {experience} years
      </p>
      <p>
        <strong>Ratings:</strong> {ratings}
      </p>

      {appointment ? (
        <div className="booked-appointment">
          <p>
            <strong>Booked for:</strong> {appointment.patientName} ({appointment.date} at{" "}
            {appointment.time})
          </p>
          <button type="button" onClick={handleCancelAppointment}>
            Cancel Appointment
          </button>
        </div>
      ) : (
        <p>No active appointment booked with {name}.</p>
      )}
    </div>
  );
}

export default DoctorCard;
