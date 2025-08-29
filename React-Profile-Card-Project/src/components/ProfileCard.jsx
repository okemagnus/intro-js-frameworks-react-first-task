import React from "react";
import "./ProfileCard.css";

function ProfileCard({ name, image, description }) {
  return (
    <div className="card">
      <img
        src={image}
        alt={name}
        className="image"
      />
      <div className="text-box">
        <h2 className="name-text">{name}</h2>
        <p className="description">{description}</p>
      </div>
    </div>
  );
}

export default ProfileCard;
