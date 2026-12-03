import React, { useState } from "react";

function ProfileCard() {
  const [profile, setProfile] = useState({
    name: sessionStorage.getItem("name") || "Test Patient",
    phone: sessionStorage.getItem("phone") || "9876543210",
    email: sessionStorage.getItem("email") || "testpatient123@example.com",
  });
  const [formData, setFormData] = useState(profile);
  const [isEditing, setIsEditing] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleEditClick = () => {
    setFormData(profile);
    setStatusMessage("");
    setIsEditing(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(formData);
    sessionStorage.setItem("name", formData.name);
    sessionStorage.setItem("phone", formData.phone);
    sessionStorage.setItem("email", formData.email);
    setIsEditing(false);
    setStatusMessage("Profile updated successfully.");
  };

  return (
    <div className="profile-card">
      <h2>User Profile</h2>

      {!isEditing ? (
        <div className="profile-details">
          <p>
            <strong>Name:</strong> {profile.name}
          </p>
          <p>
            <strong>Phone:</strong> {profile.phone}
          </p>
          <p>
            <strong>Email:</strong> {profile.email}
          </p>
          <button type="button" onClick={handleEditClick}>
            Edit Profile
          </button>
        </div>
      ) : (
        <form onSubmit={handleSave} className="profile-edit-form">
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Phone:
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit">Save</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      )}

      {statusMessage && <p>{statusMessage}</p>}
    </div>
  );
}

export default ProfileCard;
