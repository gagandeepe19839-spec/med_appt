
import React, { useState } from "react";

function ProfileCard() {
  const [profile, setProfile] = useState({
    name: "Gagan Kaur",
    email: "gagan@example.com",
    phone: "9876543210",
    role: "Patient"
  });

  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState(profile);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(formData);
    setEditing(false);
  };

  return (
    <div className="profile-card">
      <h2>My Profile</h2>

      {!editing ? (
        <div>
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Phone:</strong> {profile.phone}</p>
          <p><strong>Role:</strong> {profile.role}</p>

          <button onClick={() => {
            setFormData(profile);
            setEditing(true);
          }}>
            Edit Profile
          </button>
        </div>
      ) : (
        <form onSubmit={handleSave}>
          <label>Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Phone</label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>Role</label>
          <input
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          />

          <button type="submit">Save Changes</button>
          <button type="button" onClick={() => setEditing(false)}>
            Cancel
          </button>
        </form>
      )}
    </div>
  );
}

export default ProfileCard;
