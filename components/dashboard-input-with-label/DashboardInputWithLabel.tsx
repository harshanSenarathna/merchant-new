import React from "react";
import "./DashboardInputWithLabel.scss";
import DashboardInput from "@/core/dashboard-input/DashboardInput";
import { DashboardInputWithLabelProps } from "@/types/core.types";

const DashboardInputWithLabel: React.FC<DashboardInputWithLabelProps> = ({
  label,
  placeholder = "",
  value,
  onChange,
  className = "",
}) => {
  return (
    <div className="input-with-label">
      <label className="input-label">{label}</label>
      <DashboardInput
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`input-box ${className}`}
        />
    </div>
  );
};

export default DashboardInputWithLabel;
