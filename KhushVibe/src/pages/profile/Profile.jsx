import React, { useState } from "react";
import "./profile.scss";

const Profile = () => {
  const [tab, setTab] = useState("posts");
  const [openEdit, setOpenEdit] = useState(false);

  // Profile state
  const [profileData, setProfileData] = useState({
    name: "Jane Doe",
    username: "jane_doe",
    email: "jane@example.com",
    phone: "9876543210",
    profilePic: "https://randomuser.me/api/portraits/women/44.jpg",
    coverPic: "https://picsum.photos/1000/300?random=1",
    followers: 8,
    following: 2,
    bio: "✨ Fullstack Dev | Coffee Lover | Traveler 🌍",
  });

  // Temporary state for form
  const [formData, setFormData] = useState(profileData);

  // Open edit modal and preload form
  const handleEdit = () => {
    setFormData(profileData);
    setOpenEdit(true);
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Save changes
  const handleSave = () => {
    setProfileData(formData);
    setOpenEdit(false);
  };

  return (
    <div className="profile">
      {/* Cover Photo */}
      <div className="cover">
        <img src={profileData.coverPic} alt="cover" />
      </div>

      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-left">
          <div className="profile-pic-wrapper">
            <img
              src={profileData.profilePic}
              alt="profile"
              className="profile-pic"
            />
          </div>

          <div className="profile-info">
            <h2>{profileData.name}</h2>
            <p>@{profileData.username}</p>
            <p className="bio">{profileData.bio}</p>

            <div className="stats">
              <span>{profileData.followers} Followers</span>
              <span>{profileData.following} Following</span>
            </div>
          </div>
        </div>

        <button className="edit-btn" onClick={handleEdit}>
          Edit Profile
        </button>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <span
          className={tab === "posts" ? "active" : ""}
          onClick={() => setTab("posts")}
        >
          Posts
        </span>
        <span
          className={tab === "activity" ? "active" : ""}
          onClick={() => setTab("activity")}
        >
          Activity
        </span>
        <span
          className={tab === "saved" ? "active" : ""}
          onClick={() => setTab("saved")}
        >
          Saved
        </span>
      </div>

      {/* Content */}
      <div className="content">
        {tab === "posts" && <p>📸 Here your posts will appear...</p>}
        {tab === "activity" && <p>⚡ Your activity history will be shown here...</p>}
        {tab === "saved" && <p>💾 Saved items will be listed here...</p>}
      </div>

      {/* Edit Profile Modal */}
      {openEdit && (
        <div className="edit-modal">
          <div className="modal-content">
            <h3>Edit Profile</h3>
            <div className="modal-fields">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />

              <label>Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
              />

              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />

              <label>Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />

              <label>Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="modal-actions">
              <button className="save" onClick={handleSave}>
                Save
              </button>
              <button className="cancel" onClick={() => setOpenEdit(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
