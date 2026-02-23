import React from "react";
import "./DashboardRadioWithLabel.scss";
import { DashboardRadioWithLabelProps } from "@/types/core.types";

const DashboardRadioWithLabel: React.FC<DashboardRadioWithLabelProps> = ({
  label,
  name,
  value,
  checked,
  onChange,
  className = "",
}) => {
  return (
    <label className={`radio-with-label ${className}`}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="radio-input"
      />
      <span className="radio-label">{label}</span>
    </label>
  );
};

export default DashboardRadioWithLabel;
