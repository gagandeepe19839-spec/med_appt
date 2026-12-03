import React, { useState } from "react";

function AppointmentFormIC({ onSubmitAppointment }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmitAppointment) {
      onSubmitAppointment({ name, phone });
    }
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />
      <button type="submit">Book Instant Consultation</button>
      {submitted && <p>Instant consultation request submitted.</p>}
    </form>
  );
}

export default AppointmentFormIC;
