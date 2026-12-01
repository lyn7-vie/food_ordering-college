import React from "react";
import "./component.css";
import "./responsive.css";
import { assets } from "../assets/assets";

const Download = () => {
  return (
    <div>
      <div className="download" id="download">
        <p>Download our app</p>
        <div className="download-platforms">
          <img src={assets.play_store} alt="" />
          <img src={assets.app_store} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Download;
