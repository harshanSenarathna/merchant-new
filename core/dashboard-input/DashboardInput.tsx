import React from "react";
import "./DashboardInput.scss";
import { InputProps } from "@/types/core.types";

const DashboardInput: React.FC<InputProps> = ({
  type = "text",
  placeholder = "",
  value,
  onChange,
  className = "",
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`input-field ${className}`}
    />
  );
};

export default DashboardInput;