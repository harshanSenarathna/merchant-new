import React from "react";
import Image from "next/image";
import GirlThumbsUp from "../../public/assets/thumbnail.png";
import CallMe from "../../public/assets/callme.png";
import Chart from "../../public/assets/graph.png";
import { FiBarChart } from "react-icons/fi";
import "./LeftPanel.scss";

const RightPanel = () => {
  return (
    <div className="left-panel">
      <div className="left-panel-content">
        <div className="trusted-by">
          <h2 className="trusted-title">Trusted by.. </h2>
          <Image src={GirlThumbsUp} alt="Girl Thumbs Up"  className="trusted-image"/>
        </div>
        <div className="info-section">
          <div className="business-count">
            <div>More than 2400 small and</div>
            <div>medium-sized</div>
            <div>businesses.</div>
          </div>
          <div className="business-description">
            <p>Our wide range of Business Solutions and added</p>
            <p>services will help you succeed.</p>
          </div>

        </div>
        <div className="growth-section">
          <span className="growth-icon"><FiBarChart size={23}/></span>
          <p className="growth-text">Grow your business instantly</p>
        </div>
        <div className="chart-container">
          <Image src={Chart} alt="Graph" width={490} height={80} className="chart-image" />      
        </div>
        <div className="help-section">
          <div className="help-content">
              <Image src={CallMe} alt="Call Me" className="help-image" />
          <div className="help-text">
              <h2 className="help-title">Having trouble signing in?</h2>
              <div className="help-description">
                <p>You won&apos;t be lost, we will guide you every step</p>
                <p>of the way.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="support-section">
          <button className="support-button ">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightPanel;