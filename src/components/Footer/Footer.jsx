import React from "react";
import "./style.css";
import twitter from "../../image/Twitter.png";
import facebook from "../../image/facebook.png";
import instagram from "../../image/instagram.png";
import github from "../../image/github.png";

function Footer() {
  return (
    <>
      <div className="buttons-footer">
        <button className="btn footer twitter-btn">
          <img src={twitter} alt="Twitter icon" />
        </button>
        <button className="btn footer facebook-btn">
          <img src={facebook} alt="Facebook icon" />
        </button>
        <button className="btn footer instagram icon">
          <img src={instagram} alt="Instagram icon" />
        </button>
        <button className="btn footer github icon">
          <img src={github} alt="GitHub" />
        </button>
      </div>
    </>
  );
}

export default Footer;
