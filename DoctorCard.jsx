
import React, { useState } from "react";

const DoctorCard = ({ doctor }) => {
  const [appointment, setAppointment] = useState(() => {
    const savedAppointments = JSON.parse(
      localStorage.getItem("appointments") || "[]"
    );

    return savedAppointments.find(
      (item) =>
        item.doctorId === (doctor._id || doctor.id)
    ) || null;
  });

  const [cancelled, setCancelled] = useState(false);

  // Cancel appointment and update localStorage
  const handleCancelAppointment = () => {
    const savedAppointments = JSON.parse(
      localStorage.getItem("appointments") || "[]"
    );

    const updatedAppointments = savedAppointments.filter(
      (item) =>
        item.doctorId !== (doctor._id || doctor.id)
    );

    // Save updated appointments in localStorage
    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedAppointments)
    );

    setAppointment(null);
    setCancelled(true);

    alert("Appointment cancelled successfully.");
  };

  return (
    <div className="doctor-card">
      <div className="doctor-details">
        <h3>{doctor.name || doctor.fullName}</h3>

        <p>
          <strong>Specialty:</strong>{" "}
          {doctor.specialty || doctor.specialization}
        </p>

        <p>
          <strong>Experience:</strong>{" "}
          {doctor.experience || "Not specified"}
        </p>

        <p>
          <strong>Hospital:</strong>{" "}
          {doctor.hospital || "Not specified"}
        </p>
      </div>

      {appointment && !cancelled ? (
        <div className="appointment-details">
          <h4>Appointment Details</h4>

          <p>
            Date: {appointment.date || "Not specified"}
          </p>

          <p>
            Time: {appointment.time || "Not specified"}
          </p>

          <button
            type="button"
            onClick={handleCancelAppointment}
          >
            Cancel Appointment
          </button>
        </div>
      ) : (
        <p>
          {cancelled
            ? "Appointment Cancelled"
            : "No Appointment Booked"}
        </p>
      )}
    </div>
  );
};

export default DoctorCard;
