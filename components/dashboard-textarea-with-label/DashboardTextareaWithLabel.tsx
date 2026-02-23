import React from "react";
import "./DashboardTextareaWithLabel.scss";
import DashboardTextarea from "@/core/dashboard-textarea/DashboardTextarea";
import { DashboardTextareaWithLabelProps } from "@/types/core.types";

const DashboardTextareaWithLabel: React.FC<DashboardTextareaWithLabelProps> = ({
  label,
  placeholder = "",
  value,
  onChange,
  className = "",
}) => {
  return (
    <div className="textarea-with-label">
      <label className="textarea-label">{label}</label>
      <DashboardTextarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`textarea-box ${className}`}
      />
    </div>
  );
};

export default DashboardTextareaWithLabel;
