import React, { useState } from "react";

function AppointmentForm({ doctorName = "", onBookAppointment }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
  });
  const [booked, setBooked] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const appointmentDetails = {
      ...formData,
      doctorName,
    };

    if (onBookAppointment) {
      onBookAppointment(appointmentDetails);
    }

    setBooked(true);
  };

  return (
    <form onSubmit={handleSubmit} className="appointment-form">
      {doctorName && <h3>Book Appointment with {doctorName}</h3>}

      <label>
        Name:
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Phone Number:
        <input
          type="tel"
          name="phone"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Date:
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Time:
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />
      </label>

      <button type="submit">Book Appointment</button>

      {booked && (
        <p>
          Appointment booked for {formData.name} on {formData.date} at{" "}
          {formData.time}.
        </p>
      )}
    </form>
  );
}

export default AppointmentForm;
