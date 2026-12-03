
import React, { useState } from "react";

function DoctorCard({ doctor, appointmentId, onCancel }) {
  const [cancelled, setCancelled] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCancelAppointment = async () => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      setLoading(true);

      const response = await fetch(
        `http://localhost:5000/api/appointments/${appointmentId}/cancel`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      if (!response.ok) {
        throw new Error("Unable to cancel appointment");
      }

      setCancelled(true);

      if (onCancel) {
        onCancel(appointmentId);
      }

      alert("Appointment cancelled successfully!");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="doctor-card">
      <h3>{doctor?.name || "Dr. John Smith"}</h3>
      <p>Specialization: {doctor?.specialization || "General Physician"}</p>
      <p>Experience: {doctor?.experience || "5 years"}</p>

      {cancelled ? (
        <p>Appointment Cancelled</p>
      ) : (
        <button
          onClick={handleCancelAppointment}
          disabled={loading}
        >
          {loading ? "Cancelling..." : "Cancel Appointment"}
        </button>
      )}
    </div>
  );
}

export default DoctorCard;
