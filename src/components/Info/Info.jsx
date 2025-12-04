import React from "react";
import person from "../../image/person.png";
import email from "../../image/email.png"
import linkedin from "../../image/linkedin.png"
import "./style.css";
function Info() {
  return (
    <>
      <div className="img-wrapper">
        <img className="profile-img" src={person} alt="person" />
      </div>
      <div className="card-content info">
      <h1>Laura Smith</h1>
      <h4>Frontend Developer</h4>
      <h6>laurasmith.website</h6>
      <div className="buttons">
      <button className="btn email-btn">
        <img src={email} alt="email icon" />
        Email</button>
      <button className="btn linkedin-icon">
        <img src={linkedin} alt="linkedin icon" />
        LinkedIn</button>
      </div>
      </div>
    </>
  );
}

export default Info;
